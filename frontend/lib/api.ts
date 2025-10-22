import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export interface DeploymentLog {
  id: string
  contractAddress: string
  transactionHash: string
  status: 'pending' | 'success' | 'failed'
  timestamp: string
  contractName: string
  gasUsed?: string
  blockNumber?: number
}

export interface DeployContractRequest {
  contractCode: string
  contractName: string
  constructorArgs?: any[]
  smartAccountAddress: string
}

export interface DeployContractResponse {
  success: boolean
  transactionHash?: string
  contractAddress?: string
  error?: string
}

export const api = {
  // Compile a contract (server-side using solc)
  async compileContract(data: { contractCode: string; contractName?: string }): Promise<{
    success: boolean
    abi?: any[]
    bytecode?: string
    contractName?: string
    error?: string
  }> {
    const response = await axios.post(`${API_BASE_URL}/api/deploy/compile`, data)
    return response.data
  },
  // Deploy a contract gaslessly
  async deployContract(data: DeployContractRequest): Promise<DeployContractResponse> {
    const response = await axios.post(`${API_BASE_URL}/api/deploy`, data)
    return response.data
  },

  // Get deployment logs
  async getDeploymentLogs(smartAccountAddress: string): Promise<{ success: boolean; data: DeploymentLog[]; pagination: any }> {
    const response = await axios.get(`${API_BASE_URL}/api/deployments`, {
      params: { smartAccountAddress }
    })
    return response.data
  },

  // Get deployment by ID
  async getDeployment(id: string): Promise<DeploymentLog> {
    const response = await axios.get(`${API_BASE_URL}/api/deployments/${id}`)
    return response.data
  },

  // Sponsor a transaction
  async sponsorTransaction(transactionData: any): Promise<{ success: boolean; error?: string }> {
    const response = await axios.post(`${API_BASE_URL}/api/sponsor`, transactionData)
    return response.data
  },

  // Get transaction status
  async getTransactionStatus(txHash: string): Promise<{ status: string; receipt?: any }> {
    const response = await axios.get(`${API_BASE_URL}/api/transaction/${txHash}`)
    return response.data
  }
}
