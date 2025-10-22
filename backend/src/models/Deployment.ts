import { Schema, model, Document } from 'mongoose'

export interface IDeployment extends Document {
  id: string
  smartAccountAddress: string
  contractAddress: string
  transactionHash: string
  status: 'pending' | 'success' | 'failed'
  contractName: string
  contractCode: string
  abi: any[]
  bytecode: string
  gasUsed?: string
  blockNumber?: number
  timestamp: Date
  createdAt: Date
  updatedAt: Date
}

const deploymentSchema = new Schema<IDeployment>({
  smartAccountAddress: {
    type: String,
    required: true,
    index: true,
  },
  contractAddress: {
    type: String,
    required: true,
    unique: true,
  },
  transactionHash: {
    type: String,
    required: true,
    unique: true,
  },
  status: {
    type: String,
    enum: ['pending', 'success', 'failed'],
    default: 'pending',
    index: true,
  },
  contractName: {
    type: String,
    required: true,
  },
  contractCode: {
    type: String,
    required: true,
  },
  abi: {
    type: Schema.Types.Mixed,
    required: true,
  },
  bytecode: {
    type: String,
    required: true,
  },
  gasUsed: {
    type: String,
  },
  blockNumber: {
    type: Number,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
})

// Indexes for better query performance
deploymentSchema.index({ smartAccountAddress: 1, timestamp: -1 })
deploymentSchema.index({ status: 1 })
deploymentSchema.index({ transactionHash: 1 })

export const Deployment = model<IDeployment>('Deployment', deploymentSchema)
