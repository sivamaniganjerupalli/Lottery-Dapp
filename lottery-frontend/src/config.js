// src/config.js

export const contractAddress = '0x36Da694E64aeaE9bE66a993bBC05d5b8f79d6e35'; // Your deployed contract address

const config = {
  network: {
    chainId: '0x53A', // 1338 in hexadecimal
    chainName: 'Ganache Local',
    rpcUrls: ['http://127.0.0.1:8555'],
    blockExplorerUrls: [],
    nativeCurrency: {
      name: 'Ethereum',
      symbol: 'ETH',
      decimals: 18,
    },
  }
};

export default config;
