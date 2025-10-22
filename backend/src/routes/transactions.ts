import { Router, Request, Response } from 'express'
import Joi from 'joi'
import { GaslessDeployer } from '../services/GaslessDeployer'
import { validateParams } from '../middleware/validateRequest'
import { asyncHandler } from '../middleware/errorHandler'
import { logger } from '../utils/logger'

const router = Router()
const deployer = new GaslessDeployer()

// Validation schemas
const getTransactionSchema = Joi.object({
  txHash: Joi.string().required().pattern(/^0x[a-fA-F0-9]{64}$/),
})

// Get transaction status
router.get('/:txHash', validateParams(getTransactionSchema), asyncHandler(async (req: Request, res: Response) => {
  const { txHash } = req.params

  logger.info('Get transaction status request', { txHash })

  const result = await deployer.getTransactionStatus(txHash)
  
  res.json({
    success: true,
    ...result,
  })
}))

export { router as transactionRoutes }
