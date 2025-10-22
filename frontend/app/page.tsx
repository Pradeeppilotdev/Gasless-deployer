'use client'

import { useAccount } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useState, useEffect } from 'react'
import { useSmartAccount } from '@/lib/smart-account'
import { api } from '@/lib/api'
import toast from 'react-hot-toast'

export default function Home() {
  const { isConnected, address } = useAccount()
  const { smartAccount, smartAccountAddress, isLoading: smartAccountLoading, error: smartAccountError } = useSmartAccount()
  const [mounted, setMounted] = useState(false)
  const [contractCode, setContractCode] = useState('')
  const [isCompiling, setIsCompiling] = useState(false)
  const [isDeploying, setIsDeploying] = useState(false)
  const [compilationResult, setCompilationResult] = useState<any>(null)
  const [deployments, setDeployments] = useState<any[]>([])
  const [isLoadingDeployments, setIsLoadingDeployments] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (isConnected && address) {
      loadDeployments()
    }
  }, [isConnected, address])

  const loadDeployments = async () => {
    if (!address) return
    
    setIsLoadingDeployments(true)
    try {
      const result = await api.getDeploymentLogs(address)
      // The API returns { success: true, data: deployments, pagination: {...} }
      const deployments = result.data || []
      setDeployments(Array.isArray(deployments) ? deployments : [])
    } catch (error) {
      console.error('Failed to load deployments:', error)
      setDeployments([]) // Set empty array on error
    } finally {
      setIsLoadingDeployments(false)
    }
  }

  const handleCompileContract = async () => {
    if (!contractCode.trim()) {
      toast.error('Please enter contract code')
      return
    }

    setIsCompiling(true)
    try {
      const result = await api.compileContract({ contractCode })
      setCompilationResult(result)
      toast.success('Contract compiled successfully!')
    } catch (error) {
      console.error('Compilation error:', error)
      toast.error('Failed to compile contract')
    } finally {
      setIsCompiling(false)
    }
  }

  const handleDeployContract = async () => {
    if (!compilationResult) {
      toast.error('Please compile the contract first')
      return
    }

    if (!smartAccount) {
      toast.error('Smart account not ready')
      return
    }

    setIsDeploying(true)
    try {
      const result = await api.deployContract({
        contractCode,
        contractName: compilationResult.contractName || 'Contract',
        constructorArgs: [],
        smartAccountAddress: address!, // Use the real wallet address instead of smart account address
      })
      toast.success('Contract deployed successfully!')
      console.log('Deployment result:', result)
      // Reload deployments after successful deployment
      await loadDeployments()
    } catch (error) {
      console.error('Deployment error:', error)
      toast.error('Failed to deploy contract')
    } finally {
      setIsDeploying(false)
    }
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-white text-2xl font-bold animate-pulse">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="glass-card mx-4 mt-4 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg font-bold">⚡</span>
            </div>
            <h1 className="text-xl font-bold text-gradient">Gasless Deployer</h1>
          </div>
          <div className="flex items-center space-x-2">
            <ConnectButton />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {!isConnected ? (
          /* Wallet Connection Prompt */
          <div className="text-center">
            <div className="glass-card-hover max-w-2xl mx-auto p-12">
              <div className="w-20 h-20 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl mx-auto mb-8 flex items-center justify-center">
                <span className="text-white text-4xl">🔗</span>
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Connect Your Wallet
              </h2>
              <p className="text-gray-300 mb-8 text-lg">
                Connect your MetaMask wallet to start deploying smart contracts gaslessly on Monad Testnet.
              </p>
              <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl p-6 mb-8">
                <h3 className="text-blue-400 font-semibold mb-2">🚀 What you can do:</h3>
                <ul className="text-blue-300 text-left space-y-2">
                  <li>• Deploy smart contracts without gas fees</li>
                  <li>• Track all your deployments in real-time</li>
                  <li>• Use MetaMask Smart Accounts (ERC-4337)</li>
                  <li>• Access Monad Testnet explorer</li>
                </ul>
              </div>
              <p className="text-gray-400 text-sm">
                Make sure you have MetaMask installed and connected to Monad Testnet
              </p>
            </div>
          </div>
        ) : (
          /* Connected State */
          <div className="space-y-8">
            {/* Smart Account Info */}
            <div className="glass-card p-6">
              <h2 className="text-2xl font-bold text-white mb-4">Smart Account Status</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Wallet Address:</span>
                  <code className="bg-slate-900/50 px-2 py-1 rounded text-gray-100">{address}</code>
                </div>
                {smartAccountLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-500"></div>
                    <span className="text-gray-300">Creating smart account...</span>
                  </div>
                ) : smartAccountError ? (
                  <div className="bg-red-500/20 border border-red-500/30 rounded-xl p-4">
                    <p className="text-red-400 font-medium">❌ Smart Account Error: {smartAccountError}</p>
                  </div>
                ) : smartAccountAddress ? (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Smart Account:</span>
                    <code className="bg-slate-900/50 px-2 py-1 rounded text-gray-100">{smartAccountAddress}</code>
                  </div>
                ) : null}
                <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-xl p-4">
                  <p className="text-emerald-400 font-medium">
                    ✅ Ready to deploy! Your transactions will be sponsored automatically.
                  </p>
                </div>
              </div>
            </div>

            {/* Contract Deployment */}
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold text-white mb-4">Contract Deployment</h3>
              <p className="text-gray-300 mb-6">
                Paste your Solidity contract code below and deploy it gaslessly:
              </p>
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
                className="w-full h-64 p-4 bg-slate-900/50 text-gray-100 rounded-xl border border-white/20 font-mono text-sm"
              />
              
              {compilationResult && (
                <div className="mt-4 bg-green-500/20 border border-green-500/30 rounded-xl p-4">
                  <h4 className="text-green-400 font-semibold mb-2">✅ Compilation Successful</h4>
                  <p className="text-green-300 text-sm">
                    Contract: {compilationResult.contractName || 'Contract'}
                  </p>
                </div>
              )}
              
              <div className="mt-4 flex space-x-4">
                <button 
                  onClick={handleCompileContract}
                  disabled={isCompiling || !contractCode.trim()}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCompiling ? 'Compiling...' : 'Compile Contract'}
                </button>
                <button 
                  onClick={handleDeployContract}
                  disabled={isDeploying || !compilationResult || !smartAccount}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDeploying ? 'Deploying...' : 'Deploy Gaslessly'}
                </button>
              </div>
            </div>

            {/* Deployment History */}
            <div className="glass-card p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Deployment History</h3>
                <button 
                  onClick={loadDeployments}
                  disabled={isLoadingDeployments}
                  className="btn-secondary text-sm"
                >
                  {isLoadingDeployments ? 'Loading...' : 'Refresh'}
                </button>
              </div>
              
              {isLoadingDeployments ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mx-auto mb-4"></div>
                  <p className="text-gray-300">Loading deployments...</p>
                </div>
              ) : deployments.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gray-700/50 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                    <span className="text-gray-400 text-2xl">📦</span>
                  </div>
                  <p className="text-gray-400">No deployments yet</p>
                  <p className="text-gray-500 text-sm">Deploy your first contract to see it here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {(deployments || []).map((deployment, index) => (
                    <div key={index} className="bg-slate-900/50 border border-white/10 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-white font-semibold">{deployment.contractName || 'Contract'}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          deployment.status === 'completed' 
                            ? 'bg-green-500/20 text-green-400' 
                            : deployment.status === 'pending'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {deployment.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">Address:</span>
                          <code className="block bg-slate-800/50 px-2 py-1 rounded text-gray-200 mt-1">
                            {deployment.contractAddress || 'Pending...'}
                          </code>
                        </div>
                        <div>
                          <span className="text-gray-400">Transaction:</span>
                          <code className="block bg-slate-800/50 px-2 py-1 rounded text-gray-200 mt-1">
                            {deployment.transactionHash ? 
                              `${deployment.transactionHash.slice(0, 10)}...${deployment.transactionHash.slice(-8)}` : 
                              'Pending...'
                            }
                          </code>
                        </div>
                      </div>
                      <div className="mt-3 text-xs text-gray-400">
                        Deployed: {new Date(deployment.createdAt).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-center mb-8 text-gradient">
            Why Choose Gasless Deployer?
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card-hover p-8 text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl">⚡</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Zero Gas Fees</h3>
              <p className="text-gray-300 mb-4">Deploy smart contracts without holding MON tokens. Our sponsored transaction system covers all gas costs.</p>
              <div className="text-indigo-400 font-semibold">Free Forever</div>
            </div>

            <div className="glass-card-hover p-8 text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl">🛡️</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Smart Accounts</h3>
              <p className="text-gray-300 mb-4">Built on ERC-4337 standard with advanced security features and account abstraction capabilities.</p>
              <div className="text-emerald-400 font-semibold">Enterprise Grade</div>
            </div>

            <div className="glass-card-hover p-8 text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl">🚀</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Instant Deploy</h3>
              <p className="text-gray-300 mb-4">Real-time deployment tracking with instant feedback and comprehensive transaction monitoring.</p>
              <div className="text-orange-400 font-semibold">Lightning Fast</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="glass-card mx-4 mb-4 mt-16 px-6 py-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center space-x-8 mb-6">
            <a href="#" className="nav-link">Documentation</a>
            <a href="#" className="nav-link">GitHub</a>
            <a href="#" className="nav-link">Support</a>
            <a href="https://testnet.monadexplorer.com/" target="_blank" rel="noopener noreferrer" className="nav-link">Monad Explorer</a>
          </div>
          <p className="text-gray-400">
            © 2024 Gasless Deployer Portal. Built for the Monad ecosystem.
          </p>
        </div>
      </footer>
    </div>
  )
}