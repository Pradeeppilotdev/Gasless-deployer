import { ethers } from "hardhat";

async function main() {
  console.log("🔧 Gasless Deployment Portal - Contract Verification Script");
  
  const [deployer] = await ethers.getSigners();
  console.log("Verifying contracts deployed by:", deployer.address);
  
  // Get contract addresses from deployment
  const simpleStorageAddress = "0x..."; // Replace with actual address
  const paymasterAddress = "0x..."; // Replace with actual address
  
  try {
    console.log("\n📋 Verifying SimpleStorage contract...");
    await hre.run("verify:verify", {
      address: simpleStorageAddress,
      constructorArguments: [],
    });
    console.log("✅ SimpleStorage verified successfully");
  } catch (error) {
    console.log("❌ SimpleStorage verification failed:", error);
  }
  
  try {
    console.log("\n📋 Verifying Paymaster contract...");
    await hre.run("verify:verify", {
      address: paymasterAddress,
      constructorArguments: [],
    });
    console.log("✅ Paymaster verified successfully");
  } catch (error) {
    console.log("❌ Paymaster verification failed:", error);
  }
  
  console.log("\n🎉 Verification process completed!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Verification failed:", error);
    process.exit(1);
  });
