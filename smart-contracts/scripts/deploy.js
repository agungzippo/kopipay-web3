const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying KopiPay contract...");

  // Get the ContractFactory and Signers here.
  const KopiPay = await ethers.getContractFactory("KopiPay");
  const kopiPay = await KopiPay.deploy();

  await kopiPay.waitForDeployment();

  const contractAddress = await kopiPay.getAddress();
  console.log("KopiPay deployed to:", contractAddress);

  // Add some sample products
  console.log("Adding sample products...");

  // Espresso Premium - 0.0025 ETH
  await kopiPay.addProduct("Espresso Premium", ethers.parseEther("0.0025"), 50);
  console.log("Added Espresso Premium");

  // Caramel Latte - 0.003 ETH
  await kopiPay.addProduct("Caramel Latte", ethers.parseEther("0.003"), 35);
  console.log("Added Caramel Latte");

  // Cappuccino Classic - 0.0028 ETH
  await kopiPay.addProduct("Cappuccino Classic", ethers.parseEther("0.0028"), 42);
  console.log("Added Cappuccino Classic");

  // Arabica Toraja - 0.0045 ETH
  await kopiPay.addProduct("Arabica Toraja", ethers.parseEther("0.0045"), 20);
  console.log("Added Arabica Toraja");

  // Robusta Java - 0.0035 ETH
  await kopiPay.addProduct("Robusta Java", ethers.parseEther("0.0035"), 30);
  console.log("Added Robusta Java");

  console.log("All sample products added successfully!");
  console.log("Contract address:", contractAddress);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
