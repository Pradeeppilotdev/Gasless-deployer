import { ethers } from 'ethers'
import solc from 'solc'
import { logger } from '../utils/logger'

export interface CompilationResult {
  success: boolean
  abi?: any[]
  bytecode?: string
  contractName?: string
  error?: string
}

export class ContractCompiler {
  static compile(sourceCode: string, contractName?: string): CompilationResult {
    try {
      logger.info('Starting contract compilation', { contractName })

      // Prepare input for Solidity compiler
      const input = {
        language: 'Solidity',
        sources: {
          'contract.sol': {
            content: sourceCode,
          },
        },
        settings: {
          outputSelection: {
            '*': {
              '*': ['*'],
            },
          },
          optimizer: {
            enabled: true,
            runs: 200,
          },
          evmVersion: 'london',
        },
      }

      // Compile the contract
      const output = JSON.parse(solc.compile(JSON.stringify(input)))

      if (output.errors) {
        const errors = output.errors.filter((error: any) => error.severity === 'error')
        if (errors.length > 0) {
          logger.error('Compilation errors', { errors })
          return {
            success: false,
            error: errors.map((error: any) => error.formattedMessage).join('\n'),
          }
        }
      }

      // Find the contract
      const contracts = output.contracts['contract.sol']
      const contractNames = Object.keys(contracts)
      
      if (contractNames.length === 0) {
        return {
          success: false,
          error: 'No contracts found in the source code',
        }
      }

      // Use specified contract name or the first one
      const targetContractName = contractName || contractNames[0]
      const contract = contracts[targetContractName]

      if (!contract) {
        return {
          success: false,
          error: `Contract "${targetContractName}" not found. Available contracts: ${contractNames.join(', ')}`,
        }
      }

      logger.info('Contract compiled successfully', { 
        contractName: targetContractName,
        bytecodeLength: contract.evm.bytecode.object.length 
      })

      return {
        success: true,
        abi: contract.abi,
        bytecode: contract.evm.bytecode.object,
        contractName: targetContractName,
      }
    } catch (error) {
      logger.error('Compilation failed', { error })
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Compilation failed',
      }
    }
  }

  static estimateGas(bytecode: string, constructorArgs: any[] = []): number {
    // Simple gas estimation - in production, you'd want more sophisticated estimation
    const baseGas = 200000 // Base deployment gas
    const constructorGas = constructorArgs.length * 10000 // Additional gas for constructor args
    return baseGas + constructorGas
  }
}
