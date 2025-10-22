import { Router, Request, Response } from 'express'
import Joi from 'joi'
import { ContractCompiler } from '../services/ContractCompiler'
import { GaslessDeployer } from '../services/GaslessDeployer'
import { Deployment } from '../models/Deployment'
import { validateRequest } from '../middleware/validateRequest'
import { asyncHandler } from '../middleware/errorHandler'
import { logger } from '../utils/logger'

const router = Router()
const deployer = new GaslessDeployer()

// Validation schemas
const deploySchema = Joi.object({
  contractCode: Joi.string().required().min(1),
  contractName: Joi.string().required().min(1),
  constructorArgs: Joi.array().optional(),
  smartAccountAddress: Joi.string().required().pattern(/^0x[a-fA-F0-9]{40}$/),
})

// Deploy contract endpoint
router.post('/', validateRequest(deploySchema), asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { contractCode, contractName, constructorArgs, smartAccountAddress } = req.body

  logger.info('Deploy request received', {
    contractName,
    smartAccountAddress,
    hasConstructorArgs: !!constructorArgs?.length
  })

  // Compile the contract
  const compilationResult = ContractCompiler.compile(contractCode, contractName)
  
  if (!compilationResult.success) {
    res.status(400).json({
      success: false,
      error: compilationResult.error,
    })
    return
  }

  // Deploy the contract
  const deploymentResult = await deployer.deployContract({
    contractCode,
    contractName,
    constructorArgs,
    smartAccountAddress,
  })

  if (!deploymentResult.success) {
    res.status(500).json({
      success: false,
      error: deploymentResult.error,
    })
    return
  }

  // Save deployment to database
  const deployment = new Deployment({
    smartAccountAddress,
    contractAddress: deploymentResult.contractAddress!,
    transactionHash: deploymentResult.transactionHash!,
    status: 'pending',
    contractName,
    contractCode,
    abi: compilationResult.abi!,
    bytecode: compilationResult.bytecode!,
    timestamp: new Date(),
  })

  await deployment.save()

  logger.info('Deployment saved to database', {
    deploymentId: deployment._id,
    contractAddress: deploymentResult.contractAddress
  })

  res.json({
    success: true,
    transactionHash: deploymentResult.transactionHash,
    contractAddress: deploymentResult.contractAddress,
  })
  return
}))

// Compile contract endpoint (for testing)
const compileSchema = Joi.object({
  contractCode: Joi.string().required().min(1),
  contractName: Joi.string().optional(),
})

router.post('/compile', validateRequest(compileSchema), asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { contractCode, contractName } = req.body

  const result = ContractCompiler.compile(contractCode, contractName)
  
  res.json(result)
  return
}))

export { router as deployRoutes }
