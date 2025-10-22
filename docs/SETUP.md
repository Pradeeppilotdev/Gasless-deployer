# Gasless Deployment Portal

A production-ready web platform that lets developers deploy, test, and manage smart contracts on the Monad testnet without needing to hold gas tokens, leveraging MetaMask Smart Accounts and sponsored transactions.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MetaMask wallet
- MongoDB (local or cloud)
- Git

### Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd gasless-deployment-portal
```

2. **Install all dependencies:**
```bash
npm run install:all
```

3. **Set up environment variables:**
```bash
# Copy environment files
cp env.example .env
cp frontend/env.example frontend/.env.local
cp backend/env.example backend/.env
cp contracts/env.example contracts/.env
```

4. **Configure your environment:**
   - Update `.env` files with your configuration
   - Set up MongoDB connection
   - Configure Monad testnet RPC
   - Add your private keys for deployment

5. **Start the development servers:**
```bash
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## 🏗️ Architecture

### Frontend (Next.js 14)
- **Framework**: Next.js with App Router
- **Styling**: TailwindCSS with custom design system
- **Wallet Integration**: RainbowKit + Wagmi
- **Smart Accounts**: MetaMask Delegation Toolkit SDK
- **State Management**: React Context + Hooks

### Backend (Node.js + Express)
- **API**: RESTful API with Express
- **Database**: MongoDB with Mongoose
- **Security**: Helmet, CORS, Rate Limiting
- **Logging**: Winston with structured logging
- **Validation**: Joi for request validation

### Smart Contracts (Hardhat)
- **Framework**: Hardhat with TypeScript
- **Testing**: Chai + Mocha
- **Networks**: Monad Testnet configuration
- **Contracts**: SimpleStorage, Paymaster

## 🔧 Configuration

### Monad Testnet Setup

The platform is configured for Monad testnet:

```typescript
const monadTestnet = {
  id: 1234,
  name: 'Monad Testnet',
  rpcUrls: {
    default: { http: ['https://testnet-rpc.monad.xyz'] }
  },
  blockExplorers: {
    default: { url: 'https://testnet-explorer.monad.xyz' }
  }
}
```

### Smart Account Configuration

Smart Accounts use ERC-4337 standard:

- **EntryPoint**: `0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789`
- **Account Factory**: `0x9406Cc6185a346906296840746125a0E44976454`
- **Paymaster**: Custom paymaster for gas sponsorship

## 📖 Usage Guide

### 1. Connect Wallet
1. Click "Connect Wallet" in the header
2. Select MetaMask from the wallet options
3. Approve the connection request
4. Smart Account is automatically created/linked

### 2. Deploy Contract
1. Switch to "Deploy Contract" tab
2. Upload a `.sol` file or paste Solidity code
3. Optionally specify contract name
4. Click "Compile" to validate the code
5. Click "Deploy Gaslessly" to deploy without gas
6. Transaction is sponsored by the backend

### 3. View Dashboard
1. Switch to "Dashboard" tab
2. See all deployments with status
3. Click transaction hash to view on Monad Explorer
4. Monitor real-time transaction updates

## 🧪 Testing

### Frontend Tests
```bash
cd frontend
npm run test
```

### Backend Tests
```bash
cd backend
npm run test
```

### Contract Tests
```bash
cd contracts
npm run test
```

### Deploy Contracts
```bash
cd contracts
npm run deploy:testnet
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
cd contracts
npm run deploy:testnet
npm run verify
```

## 🔐 Security Considerations

- Private keys are never exposed to frontend
- Paymaster has limited funding for testnet
- Rate limiting prevents abuse
- Input validation for contract code
- Secure MongoDB connection
- CORS properly configured

## 📊 API Endpoints

### Deploy Contract
```http
POST /api/deploy
Content-Type: application/json

{
  "contractCode": "pragma solidity ^0.8.19; ...",
  "contractName": "SimpleStorage",
  "smartAccountAddress": "0x...",
  "constructorArgs": []
}
```

### Get Deployments
```http
GET /api/deployments?smartAccountAddress=0x...
```

### Sponsor Transaction
```http
POST /api/sponsor
Content-Type: application/json

{
  "userOperation": { ... },
  "smartAccountAddress": "0x..."
}
```

## 🎯 Hackathon Features

### ✅ Implemented Features
- MetaMask Smart Account integration
- Gasless contract deployment
- Real-time dashboard
- Monad testnet compatibility
- Production-ready architecture
- Comprehensive error handling
- Responsive UI/UX

### 🚀 Bonus Features
- Contract verification support
- Gas estimation
- Transaction status tracking
- Deployment history
- Smart Account balance display
- Real-time updates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Issues**: Create GitHub issues for bugs
- **Discussions**: Use GitHub Discussions for questions
- **Discord**: Join the MetaMask Smart Accounts Discord
- **Monad Community**: Connect with Monad developers

## 🎉 Demo Flow

1. **Connect Wallet** → MetaMask connection with Smart Account creation
2. **Upload Contract** → Paste or upload Solidity code
3. **Compile** → Validate and compile the contract
4. **Deploy Gaslessly** → Deploy without gas tokens
5. **View Dashboard** → See deployment history and status
6. **Explore** → Check transaction on Monad Explorer

---

**Built with ❤️ for the MetaMask Smart Accounts x Monad Dev Cook-Off**

*Mission 8 - Developer Track*
