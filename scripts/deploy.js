const hre = require("hardhat");

async function main() {
  const initialSupply = 1000000;

  console.log("🚀 Sending deploy transaction...");

  const Banana = await hre.ethers.getContractFactory("Banana");
  const banana = await Banana.deploy(initialSupply, {
    gasLimit: 2500000,
    gasPrice: hre.ethers.parseUnits("10", "gwei"),
  });

  const tx = banana.deploymentTransaction();

  console.log(`📡 TX hash: ${tx.hash}`);
  console.log(`📍 Contract pending at: ${banana.target}`);

  const receipt = await tx.wait();

  console.log(`✅ Confirmed in block ${receipt.blockNumber}`);
  console.log(`✅ Contract deployed at: ${banana.target}`);
}

main().catch((error) => {
  console.error("❌ Deploy failed:", error);
  process.exitCode = 1;
});