'use client'

import { useState } from 'react'
import { Upload, Code, Play, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'

interface DeploymentCardProps {
  title: string
  description: string
  icon: React.ReactNode
  action: string
  onClick: () => void
  status?: 'idle' | 'loading' | 'success' | 'error'
}

export function DeploymentCard({ title, description, icon, action, onClick, status = 'idle' }: DeploymentCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const getStatusIcon = () => {
    switch (status) {
      case 'loading':
        return <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
      case 'success':
        return <CheckCircle className="w-5 h-5 text-emerald-400" />
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-400" />
      default:
        return null
    }
  }

  const getButtonClass = () => {
    const baseClass = "btn-primary w-full group relative overflow-hidden"
    switch (status) {
      case 'loading':
        return "btn-secondary cursor-not-allowed"
      case 'success':
        return "btn-success"
      case 'error':
        return "btn-danger"
      default:
        return baseClass
    }
  }

  return (
    <div 
      className="glass-card-hover p-8 h-full flex flex-col animate-fade-in"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Icon */}
      <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl mb-6 mx-auto transition-transform duration-300 group-hover:scale-110">
        {icon}
      </div>

      {/* Content */}
      <div className="text-center flex-1">
        <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
        <p className="text-white/70 mb-6 leading-relaxed">{description}</p>

        {/* Action Button */}
        <button
          onClick={onClick}
          disabled={status === 'loading'}
          className={getButtonClass()}
        >
          <div className="flex items-center justify-center">
            {getStatusIcon()}
            <span className="ml-2">{action}</span>
          </div>
          
          {/* Shimmer effect */}
          {isHovered && status === 'idle' && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
          )}
        </button>
      </div>

      {/* Status indicator */}
      {status !== 'idle' && (
        <div className="mt-4 text-center">
          <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
            status === 'success' ? 'status-success' :
            status === 'error' ? 'status-error' :
            'status-info'
          }`}>
            {status === 'loading' && 'Processing...'}
            {status === 'success' && 'Success!'}
            {status === 'error' && 'Error occurred'}
          </div>
        </div>
      )}
    </div>
  )
}

export function DeploymentSection() {
  const [deployStatus, setDeployStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [dashboardStatus, setDashboardStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleDeploy = async () => {
    setDeployStatus('loading')
    
    try {
      // Simulate deployment process
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Simulate success
      setDeployStatus('success')
      toast.success('Contract deployed successfully!')
      
      // Reset after 3 seconds
      setTimeout(() => setDeployStatus('idle'), 3000)
    } catch (error) {
      setDeployStatus('error')
      toast.error('Deployment failed. Please try again.')
      
      // Reset after 3 seconds
      setTimeout(() => setDeployStatus('idle'), 3000)
    }
  }

  const handleDashboard = async () => {
    setDashboardStatus('loading')
    
    try {
      // Simulate navigation
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setDashboardStatus('success')
      toast.success('Redirecting to dashboard...')
      
      // Reset after 2 seconds
      setTimeout(() => setDashboardStatus('idle'), 2000)
    } catch (error) {
      setDashboardStatus('error')
      toast.error('Failed to load dashboard.')
      
      // Reset after 2 seconds
      setTimeout(() => setDashboardStatus('idle'), 2000)
    }
  }

  return (
    <section id="deploy" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Deploy Your <span className="text-gradient">Smart Contracts</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Choose your deployment method and start building on Monad Testnet with zero gas fees.
          </p>
        </div>

        {/* Deployment Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <DeploymentCard
            title="Upload Contract"
            description="Upload your Solidity file or paste code directly. Our compiler will validate and prepare it for gasless deployment."
            icon={<Upload className="w-8 h-8 text-white" />}
            action="Upload & Deploy"
            onClick={handleDeploy}
            status={deployStatus}
          />

          <DeploymentCard
            title="View Dashboard"
            description="Track all your deployments, monitor transaction status, and manage your smart contracts in one place."
            icon={<Code className="w-8 h-8 text-white" />}
            action="Open Dashboard"
            onClick={handleDashboard}
            status={dashboardStatus}
          />
        </div>

        {/* Quick Actions */}
        <div className="mt-12 text-center">
          <p className="text-white/60 mb-6">Quick Actions</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="btn-outline text-sm">
              <Play className="w-4 h-4 mr-2" />
              Deploy Example Contract
            </button>
            <button className="btn-outline text-sm">
              <Code className="w-4 h-4 mr-2" />
              View Contract Templates
            </button>
            <button className="btn-outline text-sm">
              <CheckCircle className="w-4 h-4 mr-2" />
              Verify Contract
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

