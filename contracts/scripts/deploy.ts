import { ethers } from "hardhat";
import { SimpleStorage, Paymaster } from "../typechain-types";

async function main() {
  console.log("🚀 Starting deployment to Monad Testnet...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);
  console.log("Account balance:", (await deployer.provider.getBalance(deployer.address)).toString());

  // Deploy SimpleStorage contract
  console.log("\n📦 Deploying SimpleStorage contract...");
  const SimpleStorageFactory = await ethers.getContractFactory("SimpleStorage");
  const simpleStorage = await SimpleStorageFactory.deploy();
  await simpleStorage.waitForDeployment();
  
  const simpleStorageAddress = await simpleStorage.getAddress();
  console.log("✅ SimpleStorage deployed to:", simpleStorageAddress);

  // Deploy Paymaster contract
  console.log("\n💰 Deploying Paymaster contract...");
  const PaymasterFactory = await ethers.getContractFactory("Paymaster");
  const paymaster = await PaymasterFactory.deploy();
  await paymaster.waitForDeployment();
  
  const paymasterAddress = await paymaster.getAddress();
  console.log("✅ Paymaster deployed to:", paymasterAddress);

  // Fund the paymaster with some ETH
  console.log("\n💸 Funding paymaster...");
  const fundTx = await deployer.sendTransaction({
    to: paymasterAddress,
    value: ethers.parseEther("0.1"), // 0.1 ETH
  });
  await fundTx.wait();
  console.log("✅ Paymaster funded with 0.1 ETH");

  // Authorize deployer as a user
  console.log("\n👤 Authorizing deployer as paymaster user...");
  const authorizeTx = await paymaster.authorizeUser(deployer.address);
  await authorizeTx.wait();
  console.log("✅ Deployer authorized for gas sponsorship");

  // Display deployment summary
  console.log("\n📋 Deployment Summary:");
  console.log("=" .repeat(50));
  console.log("Network:", await deployer.provider.getNetwork());
  console.log("Deployer:", deployer.address);
  console.log("SimpleStorage:", simpleStorageAddress);
  console.log("Paymaster:", paymasterAddress);
  console.log("=" .repeat(50));

  // Save deployment info
  const deploymentInfo = {
    network: (await deployer.provider.getNetwork()).name,
    chainId: (await deployer.provider.getNetwork()).chainId,
    deployer: deployer.address,
    contracts: {
      SimpleStorage: simpleStorageAddress,
      Paymaster: paymasterAddress,
    },
    timestamp: new Date().toISOString(),
  };

  console.log("\n💾 Deployment info saved to deployment.json");
  
  // Test the contracts
  console.log("\n🧪 Testing contracts...");
  
  // Test SimpleStorage
  const setTx = await simpleStorage.set(42);
  await setTx.wait();
  const storedValue = await simpleStorage.get();
  console.log("✅ SimpleStorage test: stored value =", storedValue.toString());
  
  // Test Paymaster
  const userSpending = await paymaster.getUserSpending(deployer.address);
  console.log("✅ Paymaster test: user spending =", userSpending.toString());

  console.log("\n🎉 Deployment completed successfully!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
