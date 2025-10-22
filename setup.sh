#!/bin/bash

echo "🚀 Gasless Deployment Portal - Quick Setup"
echo "=========================================="

# Create environment files if they don't exist
echo "📝 Creating environment files..."

# Root .env
if [ ! -f .env ]; then
cat > .env << 'EOF'
# Monad Testnet Configuration
MONAD_RPC_URL=https://testnet-rpc.monad.xyz
MONAD_CHAIN_ID=1234
MONAD_EXPLORER_URL=https://testnet-explorer.monad.xyz

# Database
MONGODB_URI=mongodb://localhost:27017/gasless-portal

# Paymaster Configuration
PAYMASTER_PRIVATE_KEY=your_paymaster_private_key_here
PAYMASTER_ADDRESS=0x0000000000000000000000000000000000000000

# Smart Account Configuration
ENTRY_POINT_ADDRESS=0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789
ACCOUNT_FACTORY_ADDRESS=0x9406Cc6185a346906296840746125a0E44976454

# API Configuration
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Security
JWT_SECRET=your_jwt_secret_here
API_KEY=your_api_key_here
EOF
echo "✅ Created .env"
fi

# Frontend .env.local
if [ ! -f frontend/.env.local ]; then
cat > frontend/.env.local << 'EOF'
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_NAME=Gasless Deployment Portal

# Monad Testnet Configuration
NEXT_PUBLIC_MONAD_RPC_URL=https://testnet-rpc.monad.xyz
NEXT_PUBLIC_MONAD_CHAIN_ID=1234
NEXT_PUBLIC_MONAD_EXPLORER_URL=https://testnet-explorer.monad.xyz

# Smart Account Configuration
NEXT_PUBLIC_ENTRY_POINT_ADDRESS=0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789
NEXT_PUBLIC_ACCOUNT_FACTORY_ADDRESS=0x9406Cc6185a346906296840746125a0E44976454

# WalletConnect Configuration
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=demo_project_id
EOF
echo "✅ Created frontend/.env.local"
fi

# Backend .env
if [ ! -f backend/.env ]; then
cat > backend/.env << 'EOF'
# Server Configuration
PORT=3001
NODE_ENV=development

# Monad Testnet Configuration
MONAD_RPC_URL=https://testnet-rpc.monad.xyz
MONAD_CHAIN_ID=1234
MONAD_EXPLORER_URL=https://testnet-explorer.monad.xyz

# Database
MONGODB_URI=mongodb://localhost:27017/gasless-portal

# Paymaster Configuration
PAYMASTER_PRIVATE_KEY=your_paymaster_private_key_here
PAYMASTER_ADDRESS=0x0000000000000000000000000000000000000000

# Smart Account Configuration
ENTRY_POINT_ADDRESS=0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789
ACCOUNT_FACTORY_ADDRESS=0x9406Cc6185a346906296840746125a0E44976454

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Security
JWT_SECRET=your_jwt_secret_here
API_KEY=your_api_key_here

# Logging
LOG_LEVEL=info
LOG_FILE=logs/app.log
EOF
echo "✅ Created backend/.env"
fi

# Contracts .env
if [ ! -f contracts/.env ]; then
cat > contracts/.env << 'EOF'
# Monad Testnet Configuration
MONAD_RPC_URL=https://testnet-rpc.monad.xyz
MONAD_CHAIN_ID=1234
MONAD_EXPLORER_URL=https://testnet-explorer.monad.xyz
MONAD_EXPLORER_API_KEY=your_explorer_api_key

# Deployment Configuration
PRIVATE_KEY=your_deployer_private_key_here
PAYMASTER_PRIVATE_KEY=your_paymaster_private_key_here

# Gas Configuration
REPORT_GAS=true
GAS_PRICE=auto

# Verification
ETHERSCAN_API_KEY=your_etherscan_api_key
EOF
echo "✅ Created contracts/.env"
fi

echo ""
echo "🎉 Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Update the environment files with your actual values"
echo "2. Start MongoDB (if not already running)"
echo "3. Run: npm run dev"
echo ""
echo "The application will be available at:"
echo "- Frontend: http://localhost:3000"
echo "- Backend API: http://localhost:3001"
echo ""
echo "📚 For detailed setup instructions, see README.md"
