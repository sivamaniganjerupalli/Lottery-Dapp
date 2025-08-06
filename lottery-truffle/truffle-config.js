module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",     // Localhost for Ganache
      port: 8555,            // Port used by Ganache GUI (default: 7545)
      network_id: "*",       // Match any network ID
    },
  },

  compilers: {
    solc: {
      version: "0.8.21",     // Make sure this matches your Solidity contract version
    },
  },
};
