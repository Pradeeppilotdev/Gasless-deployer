import { Router, Request, Response } from 'express'
import Joi from 'joi'
import { GaslessDeployer } from '../services/GaslessDeployer'
import { validateRequest } from '../middleware/validateRequest'
import { asyncHandler } from '../middleware/errorHandler'
import { logger } from '../utils/logger'

const router = Router()
const deployer = new GaslessDeployer()

// Validation schemas
const sponsorSchema = Joi.object({
  userOperation: Joi.object().required(),
  smartAccountAddress: Joi.string().required().pattern(/^0x[a-fA-F0-9]{40}$/),
})

// Sponsor transaction endpoint
router.post('/', validateRequest(sponsorSchema), asyncHandler(async (req: Request, res: Response) => {
  const { userOperation, smartAccountAddress } = req.body

  logger.info('Sponsor request received', {
    smartAccountAddress,
    userOperationHash: userOperation.hash
  })

  const result = await deployer.sponsorTransaction(userOperation)
  
  if (!result.success) {
    return res.status(400).json({
      success: false,
      error: result.error,
    })
  }

  return res.json({
    success: true,
    message: 'Transaction sponsored successfully',
  })
}))

export { router as sponsorRoutes }
