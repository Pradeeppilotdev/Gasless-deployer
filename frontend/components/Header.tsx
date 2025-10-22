'use client'

import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Wallet, Zap, Github } from 'lucide-react'

export function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Zap className="h-8 w-8 text-primary-600" />
              <h1 className="text-xl font-bold text-gray-900">
                Gasless Deployment Portal
              </h1>
            </div>
            <div className="hidden sm:flex items-center space-x-1 text-sm text-gray-500">
              <Wallet className="h-4 w-4" />
              <span>MetaMask Smart Accounts</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/metamask/smart-accounts"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <Github className="h-5 w-5" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  )
}
