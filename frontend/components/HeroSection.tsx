'use client'

import { ArrowRight, Zap, Shield, Rocket } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative pt-24 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            <span className="text-gradient">Gasless Deployer</span>
            <br />
            <span className="text-white">Portal</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Deploy smart contracts on Monad Testnet without holding gas tokens. 
            Experience the future of Web3 development with MetaMask Smart Accounts.
          </p>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="glass-card-hover p-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl mb-4 mx-auto">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Zero Gas Fees</h3>
              <p className="text-white/70 text-sm">
                Deploy contracts without holding MON tokens. Our paymaster sponsors all transactions.
              </p>
            </div>

            <div className="glass-card-hover p-6 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl mb-4 mx-auto">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Smart Accounts</h3>
              <p className="text-white/70 text-sm">
                Auto-create MetaMask Smart Accounts with ERC-4337 standard for enhanced security.
              </p>
            </div>

            <div className="glass-card-hover p-6 animate-fade-in" style={{ animationDelay: '0.8s' }}>
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl mb-4 mx-auto">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Instant Deploy</h3>
              <p className="text-white/70 text-sm">
                Upload Solidity code and deploy instantly with real-time status tracking.
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '1s' }}>
            <a href="#deploy" className="btn-primary group">
              Start Deploying
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#dashboard" className="btn-outline">
              View Dashboard
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '1.2s' }}>
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient">0</div>
              <div className="text-sm text-white/60">Gas Required</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient">ERC-4337</div>
              <div className="text-sm text-white/60">Smart Accounts</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient">Monad</div>
              <div className="text-sm text-white/60">Testnet</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient">∞</div>
              <div className="text-sm text-white/60">Possibilities</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

