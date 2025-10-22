'use client'

import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useState } from 'react'
import { Menu, X, Zap } from 'lucide-react'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl animate-glow">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">Gasless Deployer</h1>
              <p className="text-xs text-white/60">Monad Testnet</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#deploy" className="nav-link">
              Deploy Contract
            </a>
            <a href="#dashboard" className="nav-link">
              Dashboard
            </a>
            <a href="#docs" className="nav-link">
              Documentation
            </a>
            <ConnectButton 
              chainStatus="icon"
              accountStatus="avatar"
              showBalance={false}
            />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="glass-card p-2 rounded-lg hover:bg-white/20 transition-colors"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden animate-slide-up">
            <div className="px-2 pt-2 pb-3 space-y-1 glass-card rounded-xl mt-2">
              <a
                href="#deploy"
                className="block px-3 py-2 nav-link rounded-lg hover:bg-white/10"
                onClick={() => setIsMenuOpen(false)}
              >
                Deploy Contract
              </a>
              <a
                href="#dashboard"
                className="block px-3 py-2 nav-link rounded-lg hover:bg-white/10"
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </a>
              <a
                href="#docs"
                className="block px-3 py-2 nav-link rounded-lg hover:bg-white/10"
                onClick={() => setIsMenuOpen(false)}
              >
                Documentation
              </a>
              <div className="px-3 py-2">
                <ConnectButton 
                  chainStatus="icon"
                  accountStatus="avatar"
                  showBalance={false}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

