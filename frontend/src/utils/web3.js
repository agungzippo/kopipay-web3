// Web3 utilities for KopiPay
// Handles MetaMask wallet connection and Ethereum transactions

const SEPOLIA_CHAIN_ID = '0xaa36a7'; // Sepolia testnet
const MERCHANT_ADDRESS = '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb'; // Example merchant address

/**
 * Check if MetaMask is installed
 */
export const isMetaMaskInstalled = () => {
  return typeof window !== 'undefined' && typeof window.ethereum !== 'undefined';
};

/**
 * Connect to MetaMask wallet
 */
export const connectWallet = async () => {
  if (!isMetaMaskInstalled()) {
    throw new Error('MetaMask tidak terinstall. Silakan install MetaMask terlebih dahulu.');
  }

  try {
    // Request account access
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    });

    if (accounts.length === 0) {
      throw new Error('Tidak ada akun yang tersedia');
    }

    // Switch to Sepolia testnet
    await switchToSepolia();

    // Get account balance
    const balance = await getBalance(accounts[0]);

    // Get network info
    const network = await getNetworkName();

    return {
      address: accounts[0],
      balance: balance,
      network: network
    };
  } catch (error) {
    console.error('Error connecting wallet:', error);
    if (error.code === 4001) {
      throw new Error('Koneksi wallet dibatalkan oleh user');
    } else if (error.code === -32002) {
      throw new Error('Permintaan koneksi sudah dikirim. Silakan cek MetaMask Anda.');
    } else {
      throw new Error(`Gagal menghubungkan wallet: ${error.message}`);
    }
  }
};

/**
 * Check if wallet is already connected
 */
export const checkWalletConnection = async () => {
  if (!isMetaMaskInstalled()) {
    return null;
  }

  try {
    const accounts = await window.ethereum.request({
      method: 'eth_accounts'
    });

    if (accounts.length === 0) {
      return null;
    }

    const balance = await getBalance(accounts[0]);
    const network = await getNetworkName();

    return {
      address: accounts[0],
      balance: balance,
      network: network
    };
  } catch (error) {
    console.error('Error checking wallet connection:', error);
    return null;
  }
};

/**
 * Disconnect wallet (actually just clears the session state)
 */
export const disconnectWallet = () => {
  // MetaMask doesn't have a disconnect method, so we just clear our local state
  // The user would need to disconnect manually in MetaMask
  console.log('Wallet disconnected from KopiPay');
};

/**
 * Switch to Sepolia testnet
 */
export const switchToSepolia = async () => {
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: SEPOLIA_CHAIN_ID }],
    });
  } catch (error) {
    // If network doesn't exist, add it
    if (error.code === 4902) {
      try {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [{
            chainId: SEPOLIA_CHAIN_ID,
            chainName: 'Sepolia Testnet',
            nativeCurrency: {
              name: 'SepoliaETH',
              symbol: 'ETH',
              decimals: 18,
            },
            rpcUrls: ['https://sepolia.infura.io/v3/'],
            blockExplorerUrls: ['https://sepolia.etherscan.io/'],
          }],
        });
      } catch (addError) {
        throw new Error('Gagal menambahkan jaringan Sepolia');
      }
    } else {
      throw new Error('Gagal berganti ke jaringan Sepolia');
    }
  }
};

/**
 * Get account balance in ETH
 */
export const getBalance = async (address) => {
  try {
    const balance = await window.ethereum.request({
      method: 'eth_getBalance',
      params: [address, 'latest'],
    });

    // Convert from wei to ETH
    return (parseInt(balance, 16) / 1e18).toString();
  } catch (error) {
    console.error('Error getting balance:', error);
    return '0';
  }
};

/**
 * Get current network name
 */
export const getNetworkName = async () => {
  try {
    const chainId = await window.ethereum.request({
      method: 'eth_chainId'
    });

    switch (chainId) {
      case '0x1':
        return 'Ethereum Mainnet';
      case '0xaa36a7':
        return 'Sepolia Testnet';
      case '0x5':
        return 'Goerli Testnet';
      case '0x13881':
        return 'Mumbai Testnet';
      default:
        return `Chain ID: ${chainId}`;
    }
  } catch (error) {
    console.error('Error getting network:', error);
    return 'Unknown';
  }
};

/**
 * Send ETH transaction
 */
export const sendTransaction = async (toAddress, amountInEth) => {
  if (!isMetaMaskInstalled()) {
    throw new Error('MetaMask tidak terinstall');
  }

  try {
    // Convert ETH to wei
    const amountInWei = (parseFloat(amountInEth) * 1e18).toString(16);

    const transactionParameters = {
      to: toAddress,
      from: window.ethereum.selectedAddress,
      value: '0x' + amountInWei,
      gas: '0x5208', // 21000 gas
    };

    const txHash = await window.ethereum.request({
      method: 'eth_sendTransaction',
      params: [transactionParameters],
    });

    return {
      transactionHash: txHash,
      to: toAddress,
      amount: amountInEth,
      from: window.ethereum.selectedAddress
    };
  } catch (error) {
    console.error('Error sending transaction:', error);
    if (error.code === 4001) {
      throw new Error('Transaksi dibatalkan oleh user');
    } else if (error.code === -32000) {
      throw new Error('Saldo tidak cukup untuk transaksi ini');
    } else {
      throw new Error(`Transaksi gagal: ${error.message}`);
    }
  }
};

/**
 * Get transaction receipt
 */
export const getTransactionReceipt = async (txHash) => {
  try {
    const receipt = await window.ethereum.request({
      method: 'eth_getTransactionReceipt',
      params: [txHash],
    });
    return receipt;
  } catch (error) {
    console.error('Error getting transaction receipt:', error);
    return null;
  }
};

/**
 * Format address for display
 */
export const formatAddress = (address) => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

/**
 * Convert ETH to USD (simplified conversion)
 */
export const ethToUsd = (ethAmount, ethPrice = 2600) => {
  return (parseFloat(ethAmount) * ethPrice).toFixed(2);
};

/**
 * Validate Ethereum address
 */
export const isValidAddress = (address) => {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
};

/**
 * Get gas price estimate
 */
export const getGasPrice = async () => {
  try {
    const gasPrice = await window.ethereum.request({
      method: 'eth_gasPrice'
    });
    return parseInt(gasPrice, 16) / 1e9; // Convert to gwei
  } catch (error) {
    console.error('Error getting gas price:', error);
    return 20; // Default gas price in gwei
  }
};

/**
 * Estimate gas for transaction
 */
export const estimateGas = async (toAddress, amountInEth) => {
  try {
    const amountInWei = (parseFloat(amountInEth) * 1e18).toString(16);

    const gasEstimate = await window.ethereum.request({
      method: 'eth_estimateGas',
      params: [{
        to: toAddress,
        from: window.ethereum.selectedAddress,
        value: '0x' + amountInWei,
      }],
    });

    return parseInt(gasEstimate, 16);
  } catch (error) {
    console.error('Error estimating gas:', error);
    return 21000; // Default gas limit
  }
};

// Export default object with all utilities
export default {
  connectWallet,
  checkWalletConnection,
  disconnectWallet,
  sendTransaction,
  getBalance,
  getNetworkName,
  formatAddress,
  ethToUsd,
  isValidAddress,
  getGasPrice,
  estimateGas,
  isMetaMaskInstalled,
  switchToSepolia
};
