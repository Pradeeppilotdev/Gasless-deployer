'use client'

import { useState, useRef } from 'react'
import { Upload, FileText, Play, AlertCircle, CheckCircle } from 'lucide-react'
import { compileSolidity, estimateGas } from '@/lib/contract-utils'
import { api, DeployContractRequest } from '@/lib/api'
import { useSmartAccount } from '@/lib/smart-account'
import toast from 'react-hot-toast'

interface CompilationResult {
  success: boolean
  abi?: any[]
  bytecode?: string
  contractName?: string
  error?: string
}

export function ContractDeployer() {
  const { smartAccountAddress } = useSmartAccount()
  const [contractCode, setContractCode] = useState('')
  const [contractName, setContractName] = useState('')
  const [compilationResult, setCompilationResult] = useState<CompilationResult | null>(null)
  const [isDeploying, setIsDeploying] = useState(false)
  const [isCompiling, setIsCompiling] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const content = e.target?.result as string
        setContractCode(content)
        
        // Try to extract contract name from the code
        const contractMatch = content.match(/contract\s+(\w+)/)
        if (contractMatch) {
          setContractName(contractMatch[1])
        }
      }
      reader.readAsText(file)
    }
  }

  const compileContract = async () => {
    if (!contractCode.trim()) {
      toast.error('Please enter contract code')
      return
    }

    setIsCompiling(true)
    try {
      // Prefer server-side compile to avoid client bundle weight
      const serverResult = await api.compileContract({ contractCode, contractName: contractName || undefined })
      const result = serverResult.success ? {
        success: true,
        abi: serverResult.abi,
        bytecode: serverResult.bytecode,
        contractName: serverResult.contractName,
      } : compileSolidity(contractCode, contractName || undefined)
      setCompilationResult(result)
      
      if (result.success) {
        toast.success('Contract compiled successfully!')
      } else {
        toast.error('Compilation failed')
      }
    } catch (error) {
      toast.error('Compilation error')
      console.error('Compilation error:', error)
    } finally {
      setIsCompiling(false)
    }
  }

  const deployContract = async () => {
    if (!compilationResult?.success || !smartAccountAddress) {
      toast.error('Please compile the contract first')
      return
    }

    setIsDeploying(true)
    try {
      const deployRequest: DeployContractRequest = {
        contractCode,
        contractName: compilationResult.contractName!,
        smartAccountAddress,
      }

      const response = await api.deployContract(deployRequest)
      
      if (response.success) {
        toast.success('Contract deployed successfully!')
        // Reset form
        setContractCode('')
        setContractName('')
        setCompilationResult(null)
      } else {
        toast.error(response.error || 'Deployment failed')
      }
    } catch (error) {
      toast.error('Deployment error')
      console.error('Deployment error:', error)
    } finally {
      setIsDeploying(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-8">
        <h3 className="text-2xl font-bold text-white mb-6">Deploy Smart Contract</h3>
        
        <div className="space-y-4">
          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Upload Solidity File
            </label>
            <div className="flex items-center space-x-4">
              <input
                ref={fileInputRef}
                type="file"
                accept=".sol"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="btn-outline flex items-center space-x-2"
              >
                <Upload className="h-4 w-4" />
                <span>Choose File</span>
              </button>
              <span className="text-sm text-gray-300">or paste code below</span>
            </div>
          </div>

          {/* Contract Name */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Contract Name (optional)
            </label>
            <input
              type="text"
              value={contractName}
              onChange={(e) => setContractName(e.target.value)}
              placeholder="e.g., SimpleStorage"
              className="input"
            />
          </div>

          {/* Code Editor */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Solidity Code
            </label>
            <textarea
              value={contractCode}
              onChange={(e) => setContractCode(e.target.value)}
              placeholder="// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract SimpleStorage {
    uint256 public storedData;
    
    function set(uint256 x) public {
        storedData = x;
    }
    
    function get() public view returns (uint256) {
        return storedData;
    }
}"
              className="textarea h-64 font-mono text-sm bg-slate-900/50 text-gray-100"
            />
          </div>

          {/* Compilation Result */}
          {compilationResult && (
            <div className={`p-4 rounded-lg border ${
              compilationResult.success 
                ? 'bg-emerald-500/20 border-emerald-500/30' 
                : 'bg-red-500/20 border-red-500/30'
            }`}>
              <div className="flex items-center space-x-2 mb-2">
                {compilationResult.success ? (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-red-600" />
                )}
                <span className={`font-medium ${
                  compilationResult.success ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  {compilationResult.success ? 'Compilation Successful' : 'Compilation Failed'}
                </span>
              </div>
              
              {compilationResult.success ? (
                <div className="text-sm text-emerald-300">
                  <p>Contract: <code className="font-mono">{compilationResult.contractName}</code></p>
                  <p>Estimated Gas: {estimateGas(compilationResult.bytecode!)}</p>
                </div>
              ) : (
                <pre className="text-sm text-red-300 whitespace-pre-wrap">
                  {compilationResult.error}
                </pre>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button
              onClick={compileContract}
              disabled={!contractCode.trim() || isCompiling}
              className="btn-secondary flex items-center space-x-2"
            >
              <FileText className="h-4 w-4" />
              <span>{isCompiling ? 'Compiling...' : 'Compile'}</span>
            </button>
            
            <button
              onClick={deployContract}
              disabled={!compilationResult?.success || isDeploying}
              className="btn-primary flex items-center space-x-2"
            >
              <Play className="h-4 w-4" />
              <span>{isDeploying ? 'Deploying...' : 'Deploy Gaslessly'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Example Contract */}
      <div className="glass-card p-6">
        <h4 className="text-sm font-medium text-white mb-2">💡 Example Contract</h4>
        <p className="text-sm text-gray-300 mb-3">
          Try deploying this simple storage contract:
        </p>
        <pre className="code-editor text-xs bg-slate-900/50 text-gray-100">
{`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract SimpleStorage {
    uint256 public storedData;
    
    event DataStored(uint256 indexed value);
    
    function set(uint256 x) public {
        storedData = x;
        emit DataStored(x);
    }
    
    function get() public view returns (uint256) {
        return storedData;
    }
}`}
        </pre>
      </div>
    </div>
  )
}
