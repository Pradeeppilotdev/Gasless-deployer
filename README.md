# Gasless Deployment Portal

A production-ready web platform that lets developers deploy, test, and manage smart contracts on the Monad testnet without needing to hold gas tokens, leveraging MetaMask Smart Accounts and sponsored transactions.

## 🚀 Features

- **Smart Account Integration**: Auto-create MetaMask Smart Accounts using Delegation Toolkit SDK
- **Gasless Deployment**: Deploy Solidity contracts without gas tokens via sponsored transactions
- **Real-time Dashboard**: Track deployments, transaction status, and contract addresses
- **Monad Testnet Support**: Full integration with Monad testnet RPC
- **Developer Experience**: Clean UI with contract upload, compilation, and deployment

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, TypeScript, TailwindCSS, Wagmi, RainbowKit
- **Smart Accounts**: MetaMask Delegation Toolkit SDK, Ethers v6
- **Backend**: Node.js, Express, MongoDB
- **Blockchain**: Monad Testnet, Hardhat
- **Indexing**: Envio HyperIndex (optional)

## 📁 Project Structure

```
├── frontend/          # Next.js frontend application
├── backend/           # Node.js backend API
├── contracts/         # Hardhat smart contracts
├── scripts/           # Deployment and utility scripts
└── docs/             # Documentation
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- MetaMask wallet
- MongoDB (local or cloud)

### Installation

1. **Clone and install dependencies:**
```bash
git clone <repository-url>
cd gasless-deployment-portal
npm run install:all
```

2. **Environment Setup:**
```bash
# Copy environment files
cp .env.example .env
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
```

3. **Configure environment variables:**
```bash
# .env (root)
MONAD_RPC_URL=https://testnet-rpc.monad.xyz
MONAD_CHAIN_ID=1234
MONGODB_URI=mongodb://localhost:27017/gasless-portal
PAYMASTER_PRIVATE_KEY=your_paymaster_private_key
```

4. **Start development servers:**
```bash
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## 🔧 Configuration

### Monad Testnet Setup

The platform is configured for Monad testnet with the following settings:

- **Chain ID**: 1234
- **RPC URL**: https://testnet-rpc.monad.xyz
- **Explorer**: https://testnet-explorer.monad.xyz

### Smart Account Configuration

Smart Accounts are automatically created using:
- **EntryPoint**: Standard ERC-4337 EntryPoint
- **Account Factory**: MetaMask Smart Account Factory
- **Paymaster**: Custom paymaster for gas sponsorship

## 📖 Usage Guide

### 1. Connect Wallet
- Click "Connect Wallet" to connect MetaMask
- Smart Account is automatically created/linked
- View Smart Account address and balance

### 2. Deploy Contract
- Upload Solidity file or paste code
- Contract is automatically compiled
- Click "Deploy Gaslessly" to deploy without gas
- Transaction is sponsored by the backend

### 3. View Dashboard
- See all deployments with status
- Click transaction hash to view on Monad Explorer
- Monitor real-time transaction updates

## 🏗️ Architecture

### Frontend (Next.js)
- **Pages**: Dashboard, Deploy, Settings
- **Components**: Wallet connection, Contract editor, Deployment logs
- **Hooks**: Smart account management, transaction tracking
- **Utils**: Contract compilation, ABI generation

### Backend (Node.js)
- **Routes**: `/api/deploy`, `/api/sponsor`, `/api/logs`
- **Services**: Paymaster service, Transaction relayer
- **Database**: MongoDB for deployment logs
- **Middleware**: Authentication, rate limiting

### Smart Contracts (Hardhat)
- **SimpleStorage**: Example contract for testing
- **Paymaster**: Gas sponsorship logic
- **Factory**: Smart Account factory contract

## 🔐 Security Considerations

- Private keys are never exposed to frontend
- Paymaster has limited funding for testnet
- Rate limiting prevents abuse
- Input validation for contract code
- Secure MongoDB connection

## 🧪 Testing

```bash
# Run contract tests
npm run test

# Test deployment
npm run deploy:contracts

# Test frontend
cd frontend && npm run test
```

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
vercel --prod
```

### Backend (Railway/Heroku)
```bash
cd backend
# Deploy to your preferred platform
```

### Contracts (Monad Testnet)
```bash
npm run deploy:contracts
```

## 📊 Monitoring

- **Transaction Status**: Real-time updates via WebSocket
- **Deployment Logs**: MongoDB collection with full history
- **Error Tracking**: Comprehensive error logging
- **Performance**: Response time monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

- **Documentation**: Check the `/docs` folder
- **Issues**: Create GitHub issues for bugs
- **Discord**: Join the MetaMask Smart Accounts Discord
- **Monad Community**: Connect with Monad developers

## 🎯 Hackathon Submission

This project is built for the MetaMask Smart Accounts x Monad Dev Cook-Off (Mission 8 - Developer Track).

### Demo Flow
1. Connect MetaMask wallet
2. Smart Account auto-creation
3. Upload/paste Solidity contract
4. Gasless deployment to Monad testnet
5. View deployment on dashboard
6. Check transaction on Monad Explorer

### Key Features Demonstrated
- ✅ MetaMask Smart Account integration
- ✅ Gasless contract deployment
- ✅ Monad testnet compatibility
- ✅ Real-time transaction tracking
- ✅ Production-ready architecture

---

Built with ❤️ for the Web3 developer community
