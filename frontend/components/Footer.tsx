'use client'

import { ExternalLink, Github, Twitter, Zap, Shield, Rocket } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative mt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-800 to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gradient">Gasless Deployer</h3>
                <p className="text-sm text-white/60">Monad Testnet Portal</p>
              </div>
            </div>
            <p className="text-white/70 mb-6 max-w-md">
              Deploy smart contracts on Monad Testnet without gas fees. Experience the future of Web3 development 
              with MetaMask Smart Accounts and sponsored transactions.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-card p-3 rounded-lg hover:bg-white/20 transition-colors group"
              >
                <Github className="w-5 h-5 text-white group-hover:text-indigo-400 transition-colors" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-card p-3 rounded-lg hover:bg-white/20 transition-colors group"
              >
                <Twitter className="w-5 h-5 text-white group-hover:text-indigo-400 transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#deploy" className="text-white/70 hover:text-white transition-colors flex items-center group">
                  <Rocket className="w-4 h-4 mr-2 group-hover:text-indigo-400 transition-colors" />
                  Deploy Contract
                </a>
              </li>
              <li>
                <a href="#dashboard" className="text-white/70 hover:text-white transition-colors flex items-center group">
                  <Shield className="w-4 h-4 mr-2 group-hover:text-indigo-400 transition-colors" />
                  Dashboard
                </a>
              </li>
              <li>
                <a href="#docs" className="text-white/70 hover:text-white transition-colors flex items-center group">
                  <ExternalLink className="w-4 h-4 mr-2 group-hover:text-indigo-400 transition-colors" />
                  Documentation
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="https://testnet.monadexplorer.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors flex items-center group"
                >
                  <ExternalLink className="w-4 h-4 mr-2 group-hover:text-indigo-400 transition-colors" />
                  Monad Explorer
                </a>
              </li>
              <li>
                <a 
                  href="https://docs.monad.xyz/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors flex items-center group"
                >
                  <ExternalLink className="w-4 h-4 mr-2 group-hover:text-indigo-400 transition-colors" />
                  Monad Docs
                </a>
              </li>
              <li>
                <a 
                  href="https://metamask.io/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors flex items-center group"
                >
                  <ExternalLink className="w-4 h-4 mr-2 group-hover:text-indigo-400 transition-colors" />
                  MetaMask
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-white/60 text-sm mb-4 md:mb-0">
              © {currentYear} Gasless Deployer Portal. Built for MetaMask Smart Accounts x Monad Dev Cook-Off.
            </div>
            
            {/* Network Status */}
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-white/60">Monad Testnet Connected</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

