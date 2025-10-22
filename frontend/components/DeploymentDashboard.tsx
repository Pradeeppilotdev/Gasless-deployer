'use client'

import { useState, useEffect } from 'react'
import { ExternalLink, RefreshCw, Clock, CheckCircle, XCircle } from 'lucide-react'
import { api, DeploymentLog } from '@/lib/api'
import { useSmartAccount } from '@/lib/smart-account'
import toast from 'react-hot-toast'

export function DeploymentDashboard() {
  const { smartAccountAddress } = useSmartAccount()
  const [deployments, setDeployments] = useState<DeploymentLog[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const fetchDeployments = async () => {
    if (!smartAccountAddress) return

    try {
      const logs = await api.getDeploymentLogs(smartAccountAddress)
      setDeployments(logs)
    } catch (error) {
      console.error('Failed to fetch deployments:', error)
      toast.error('Failed to fetch deployments')
    } finally {
      setIsLoading(false)
      setIsRefreshing(false)
    }
  }

  useEffect(() => {
    fetchDeployments()
  }, [smartAccountAddress])

  const refreshDeployments = async () => {
    setIsRefreshing(true)
    await fetchDeployments()
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-600" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString()
  }

  if (isLoading) {
    return (
      <div className="glass-card p-6">
        <div className="flex items-center justify-center py-8">
          <RefreshCw className="h-6 w-6 animate-spin text-indigo-400" />
          <span className="ml-2 text-gray-300">Loading deployments...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-white">Deployment History</h3>
        <button
          onClick={refreshDeployments}
          disabled={isRefreshing}
          className="btn-outline flex items-center space-x-2"
        >
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {deployments.length === 0 ? (
        <div className="glass-card p-8 text-center">
          <div className="text-gray-400 mb-4">
            <ExternalLink className="h-12 w-12 mx-auto" />
          </div>
          <h4 className="text-lg font-medium text-white mb-2">No deployments yet</h4>
          <p className="text-gray-300">
            Deploy your first smart contract to see it appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {deployments.map((deployment) => (
            <div key={deployment.id} className="glass-card p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="font-medium text-white">{deployment.contractName}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        deployment.status === 'success' ? 'bg-emerald-500/20 text-emerald-400' :
                        deployment.status === 'failed' ? 'bg-red-500/20 text-red-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                      {deployment.status}
                    </span>
                    {getStatusIcon(deployment.status)}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-300">Contract Address:</span>
                      <div className="flex items-center space-x-2 mt-1">
                        <code className="font-mono text-xs bg-slate-900/50 px-2 py-1 rounded text-gray-100">
                          {deployment.contractAddress}
                        </code>
                        <a
                          href={`${process.env.NEXT_PUBLIC_MONAD_EXPLORER_URL}/address/${deployment.contractAddress}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-400 hover:text-indigo-300"
                        >
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                    
                    <div>
                      <span className="text-gray-300">Transaction Hash:</span>
                      <div className="flex items-center space-x-2 mt-1">
                        <code className="font-mono text-xs bg-slate-900/50 px-2 py-1 rounded text-gray-100">
                          {deployment.transactionHash.slice(0, 10)}...
                        </code>
                        <a
                          href={`${process.env.NEXT_PUBLIC_MONAD_EXPLORER_URL}/tx/${deployment.transactionHash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-400 hover:text-indigo-300"
                        >
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                    
                    <div>
                      <span className="text-gray-300">Deployed:</span>
                      <p className="mt-1">{formatTimestamp(deployment.timestamp)}</p>
                    </div>
                    
                    {deployment.gasUsed && (
                      <div>
                        <span className="text-gray-300">Gas Used:</span>
                        <p className="mt-1 font-mono text-sm">{deployment.gasUsed}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-6 text-center">
          <div className="text-2xl font-bold text-indigo-400">
            {deployments.length}
          </div>
          <div className="text-sm text-gray-300">Total Deployments</div>
        </div>
        
        <div className="glass-card p-6 text-center">
          <div className="text-2xl font-bold text-emerald-400">
            {deployments.filter(d => d.status === 'success').length}
          </div>
          <div className="text-sm text-gray-300">Successful</div>
        </div>
        
        <div className="glass-card p-6 text-center">
          <div className="text-2xl font-bold text-yellow-400">
            {deployments.filter(d => d.status === 'pending').length}
          </div>
          <div className="text-sm text-gray-300">Pending</div>
        </div>
      </div>
    </div>
  )
}
