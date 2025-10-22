import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Gasless Deployment Portal',
  description: 'Deploy smart contracts on Monad testnet without gas tokens using MetaMask Smart Accounts',
  keywords: ['web3', 'smart-contracts', 'metamask', 'monad', 'gasless', 'deployment'],
  authors: [{ name: 'MetaMask Smart Accounts x Monad Dev Cook-Off' }],
  openGraph: {
    title: 'Gasless Deployment Portal',
    description: 'Deploy smart contracts on Monad testnet without gas tokens',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}
