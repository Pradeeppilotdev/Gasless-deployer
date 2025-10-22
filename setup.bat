@echo off
echo 🚀 Gasless Deployment Portal - Quick Setup
echo ==========================================

echo 📝 Creating environment files...

REM Root .env
if not exist .env (
(
echo # Monad Testnet Configuration
echo MONAD_RPC_URL=https://testnet-rpc.monad.xyz
echo MONAD_CHAIN_ID=1234
echo MONAD_EXPLORER_URL=https://testnet-explorer.monad.xyz
echo.
echo # Database
echo MONGODB_URI=mongodb://localhost:27017/gasless-portal
echo.
echo # Paymaster Configuration
echo PAYMASTER_PRIVATE_KEY=your_paymaster_private_key_here
echo PAYMASTER_ADDRESS=0x0000000000000000000000000000000000000000
echo.
echo # Smart Account Configuration
echo ENTRY_POINT_ADDRESS=0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789
echo ACCOUNT_FACTORY_ADDRESS=0x9406Cc6185a346906296840746125a0E44976454
echo.
echo # API Configuration
echo PORT=3001
echo NODE_ENV=development
echo CORS_ORIGIN=http://localhost:3000
echo.
echo # Rate Limiting
echo RATE_LIMIT_WINDOW_MS=900000
echo RATE_LIMIT_MAX_REQUESTS=100
echo.
echo # Security
echo JWT_SECRET=your_jwt_secret_here
echo API_KEY=your_api_key_here
) > .env
echo ✅ Created .env
)

REM Frontend .env.local
if not exist frontend\.env.local (
(
echo # API Configuration
echo NEXT_PUBLIC_API_URL=http://localhost:3001
echo NEXT_PUBLIC_APP_NAME=Gasless Deployment Portal
echo.
echo # Monad Testnet Configuration
echo NEXT_PUBLIC_MONAD_RPC_URL=https://testnet-rpc.monad.xyz
echo NEXT_PUBLIC_MONAD_CHAIN_ID=1234
echo NEXT_PUBLIC_MONAD_EXPLORER_URL=https://testnet-explorer.monad.xyz
echo.
echo # Smart Account Configuration
echo NEXT_PUBLIC_ENTRY_POINT_ADDRESS=0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789
echo NEXT_PUBLIC_ACCOUNT_FACTORY_ADDRESS=0x9406Cc6185a346906296840746125a0E44976454
echo.
echo # WalletConnect Configuration
echo NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=demo_project_id
) > frontend\.env.local
echo ✅ Created frontend\.env.local
)

REM Backend .env
if not exist backend\.env (
(
echo # Server Configuration
echo PORT=3001
echo NODE_ENV=development
echo.
echo # Monad Testnet Configuration
echo MONAD_RPC_URL=https://testnet-rpc.monad.xyz
echo MONAD_CHAIN_ID=1234
echo MONAD_EXPLORER_URL=https://testnet-explorer.monad.xyz
echo.
echo # Database
echo MONGODB_URI=mongodb://localhost:27017/gasless-portal
echo.
echo # Paymaster Configuration
echo PAYMASTER_PRIVATE_KEY=your_paymaster_private_key_here
echo PAYMASTER_ADDRESS=0x0000000000000000000000000000000000000000
echo.
echo # Smart Account Configuration
echo ENTRY_POINT_ADDRESS=0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789
echo ACCOUNT_FACTORY_ADDRESS=0x9406Cc6185a346906296840746125a0E44976454
echo.
echo # CORS Configuration
echo CORS_ORIGIN=http://localhost:3000
echo.
echo # Rate Limiting
echo RATE_LIMIT_WINDOW_MS=900000
echo RATE_LIMIT_MAX_REQUESTS=100
echo.
echo # Security
echo JWT_SECRET=your_jwt_secret_here
echo API_KEY=your_api_key_here
echo.
echo # Logging
echo LOG_LEVEL=info
echo LOG_FILE=logs/app.log
) > backend\.env
echo ✅ Created backend\.env
)

REM Contracts .env
if not exist contracts\.env (
(
echo # Monad Testnet Configuration
echo MONAD_RPC_URL=https://testnet-rpc.monad.xyz
echo MONAD_CHAIN_ID=1234
echo MONAD_EXPLORER_URL=https://testnet-explorer.monad.xyz
echo MONAD_EXPLORER_API_KEY=your_explorer_api_key
echo.
echo # Deployment Configuration
echo PRIVATE_KEY=your_deployer_private_key_here
echo PAYMASTER_PRIVATE_KEY=your_paymaster_private_key_here
echo.
echo # Gas Configuration
echo REPORT_GAS=true
echo GAS_PRICE=auto
echo.
echo # Verification
echo ETHERSCAN_API_KEY=your_etherscan_api_key
) > contracts\.env
echo ✅ Created contracts\.env
)

echo.
echo 🎉 Setup Complete!
echo.
echo Next steps:
echo 1. Update the environment files with your actual values
echo 2. Start MongoDB (if not already running)
echo 3. Run: npm run dev
echo.
echo The application will be available at:
echo - Frontend: http://localhost:3000
echo - Backend API: http://localhost:3001
echo.
echo 📚 For detailed setup instructions, see README.md
pause
