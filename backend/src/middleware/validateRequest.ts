import { Request, Response, NextFunction } from 'express'
import Joi from 'joi'

export const validateRequest = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error } = schema.validate(req.body)
    
    if (error) {
      res.status(400).json({
        success: false,
        error: error.details[0].message,
      })
      return
    }
    
    next()
  }
}

export const validateQuery = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error } = schema.validate(req.query)
    
    if (error) {
      res.status(400).json({
        success: false,
        error: error.details[0].message,
      })
      return
    }
    
    next()
  }
}

export const validateParams = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error } = schema.validate(req.params)
    
    if (error) {
      res.status(400).json({
        success: false,
        error: error.details[0].message,
      })
      return
    }
    
    next()
  }
}
