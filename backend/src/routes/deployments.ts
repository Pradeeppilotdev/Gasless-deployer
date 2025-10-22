import { Router, Request, Response } from 'express'
import Joi from 'joi'
import { Deployment } from '../models/Deployment'
import { validateQuery, validateParams } from '../middleware/validateRequest'
import { asyncHandler } from '../middleware/errorHandler'
import { logger } from '../utils/logger'

const router = Router()

// Validation schemas
const getDeploymentsSchema = Joi.object({
  smartAccountAddress: Joi.string().required().pattern(/^0x[a-fA-F0-9]{40}$/),
  status: Joi.string().valid('pending', 'success', 'failed').optional(),
  limit: Joi.number().integer().min(1).max(100).default(20),
  offset: Joi.number().integer().min(0).default(0),
})

const getDeploymentSchema = Joi.object({
  id: Joi.string().required(),
})

// Get deployments for a smart account
router.get('/', validateQuery(getDeploymentsSchema), asyncHandler(async (req: Request, res: Response) => {
  const { smartAccountAddress, status, limit, offset } = req.query

  logger.info('Get deployments request', {
    smartAccountAddress,
    status,
    limit,
    offset
  })

  const query: any = { smartAccountAddress }
  if (status) {
    query.status = status
  }

  const deployments = await Deployment.find(query)
    .sort({ timestamp: -1 })
    .limit(Number(limit))
    .skip(Number(offset))
    .select('-contractCode -bytecode') // Exclude large fields for list view

  const total = await Deployment.countDocuments(query)

  return res.json({
    success: true,
    data: deployments,
    pagination: {
      total,
      limit: Number(limit),
      offset: Number(offset),
      hasMore: Number(offset) + deployments.length < total,
    },
  })
}))

// Get specific deployment by ID
router.get('/:id', validateParams(getDeploymentSchema), asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params

  logger.info('Get deployment request', { deploymentId: id })

  const deployment = await Deployment.findById(id)
  
  if (!deployment) {
    return res.status(404).json({
      success: false,
      error: 'Deployment not found',
    })
  }

  return res.json({
    success: true,
    data: deployment,
  })
}))

// Update deployment status (internal use)
router.patch('/:id/status', validateParams(getDeploymentSchema), validateQuery(Joi.object({
  status: Joi.string().valid('pending', 'success', 'failed').required(),
  gasUsed: Joi.string().optional(),
  blockNumber: Joi.number().optional(),
})), asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params
  const { status, gasUsed, blockNumber } = req.body

  logger.info('Update deployment status', {
    deploymentId: id,
    status,
    gasUsed,
    blockNumber
  })

  const deployment = await Deployment.findByIdAndUpdate(
    id,
    { 
      status,
      ...(gasUsed && { gasUsed }),
      ...(blockNumber && { blockNumber }),
    },
    { new: true }
  )

  if (!deployment) {
    return res.status(404).json({
      success: false,
      error: 'Deployment not found',
    })
  }

  return res.json({
    success: true,
    data: deployment,
  })
}))

export { router as deploymentRoutes }
