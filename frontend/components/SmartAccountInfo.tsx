'use client'

import { useSmartAccount } from '@/lib/smart-account'
import { useBalance } from 'wagmi'
import { Copy, ExternalLink, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

export function SmartAccountInfo() {
  const { smartAccount, smartAccountAddress, isLoading, error, createSmartAccount } = useSmartAccount()
  const { data: balance } = useBalance({
    address: smartAccountAddress as `0x${string}`,
  })

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard!')
  }

  if (isLoading) {
    return (
      <div className="glass-card p-6">
        <div className="flex items-center space-x-3">
          <RefreshCw className="h-5 w-5 animate-spin text-indigo-400" />
          <span className="text-gray-300">Creating Smart Account...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="glass-card p-6 border-red-500/30 bg-red-500/20">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-red-400 font-medium">Smart Account Error</h3>
            <p className="text-red-300 text-sm mt-1">{error}</p>
          </div>
          <button
            onClick={createSmartAccount}
            className="btn-primary text-sm"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  if (!smartAccountAddress) {
    return null
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">Smart Account</h2>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-300">Connected</span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-white mb-1">
            Smart Account Address
          </label>
          <div className="flex items-center space-x-2">
            <code className="flex-1 bg-slate-900/50 px-3 py-2 rounded-lg text-sm font-mono text-gray-100">
              {smartAccountAddress}
            </code>
            <button
              onClick={() => copyToClipboard(smartAccountAddress)}
              className="btn-outline p-2"
            >
              <Copy className="h-4 w-4" />
            </button>
            <a
              href={`${process.env.NEXT_PUBLIC_MONAD_EXPLORER_URL}/address/${smartAccountAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline p-2"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-1">
            Balance
          </label>
          <div className="bg-slate-900/50 px-3 py-2 rounded-lg">
            <span className="text-sm font-mono text-gray-100">
              {balance ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}` : 'Loading...'}
            </span>
          </div>
        </div>

        <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-4">
          <h4 className="text-blue-400 font-medium text-sm mb-2">💡 How it works</h4>
          <p className="text-blue-300 text-sm">
            Your Smart Account enables gasless transactions. The backend sponsors gas fees for deployments,
            so you can deploy contracts without holding MON tokens.
          </p>
        </div>
      </div>
    </div>
  )
}
