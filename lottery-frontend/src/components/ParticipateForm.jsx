// ParticipateForm.jsx
import React, { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import lotteryABI from '../abi/AdLottery.json';
import { contractAddress } from '../config';

export const ParticipateForm = ({ reloadLotteryInfo }) => {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState('');
  const [network, setNetwork] = useState('');

  useEffect(() => {
    const initialize = async () => {
      if (!window.ethereum) {
        alert('🦊 Please install MetaMask to use this app.');
        return;
      }

      try {
        const _provider = new ethers.BrowserProvider(window.ethereum);
        setProvider(_provider);

        const networkInfo = await _provider.getNetwork();
        if (networkInfo.chainId === 1337 || networkInfo.chainId === 5777 || networkInfo.chainId === 1338) {
          setNetwork('local');
        } else if (networkInfo.chainId === 5) {
          setNetwork('goerli');
        } else {
          setNetwork('mainnet');
        }

        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        const _signer = await _provider.getSigner();
        setSigner(_signer);
        setAccount(accounts[0]);

        const _contract = new ethers.Contract(contractAddress, lotteryABI, _signer);
        setContract(_contract);

        window.ethereum.on('accountsChanged', () => window.location.reload());
        window.ethereum.on('chainChanged', () => window.location.reload());
      } catch (error) {
        console.error('Initialization error:', error);
        setMessage('❌ Error initializing wallet.');
      }
    };

    initialize();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!provider || !signer || !contract) {
      setMessage('❌ Wallet not connected.');
      return;
    }

    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      setMessage('❌ Please enter a valid ETH amount.');
      return;
    }

    try {
      setLoading(true);
      setMessage('🔐 Waiting for MetaMask confirmation...');

      const tx = await contract.participate({
        value: ethers.parseEther(amount),
      });

      await tx.wait();

      setTxHash(tx.hash);
      setMessage(`🎉 Successfully entered with ${amount} ETH!`);
      setAmount('');

      // ✅ Refresh lottery info after entering
      if (reloadLotteryInfo) {
        await reloadLotteryInfo();
      }
    } catch (err) {
      console.error('Transaction Error:', err);
      if (err.code === 'ACTION_REJECTED') {
        setMessage('❌ Transaction rejected by user.');
      } else {
        setMessage('❌ Transaction failed. See console for details.');
      }
    } finally {
      setLoading(false);
    }
  };

  const getExplorerUrl = (hash) => {
    if (!hash) return '#';
    if (network === 'local') return `http://localhost:7545`;
    if (network === 'goerli') return `https://goerli.etherscan.io/tx/${hash}`;
    return `https://etherscan.io/tx/${hash}`;
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>💸 Participate in the Lottery</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <p><strong>Connected Account:</strong> {account || 'Not connected'}</p>

        <input
          type="number"
          min="0.001"
          step="0.001"
          placeholder="Amount in ETH"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={styles.input}
          disabled={loading}
        />

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? '⏳ Processing...' : '🎟️ Enter Lottery'}
        </button>
      </form>

      {message && <p style={styles.message}>{message}</p>}

      {txHash && (
        <p style={styles.link}>
          🔗 <a href={getExplorerUrl(txHash)} target="_blank" rel="noopener noreferrer">
            View Transaction
          </a>
        </p>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '600px',
    margin: 'auto',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    textAlign: 'center',
    marginBottom: '1.5rem',
  },
  form: {
    background: '#f2f9fc',
    padding: '1.5rem',
    borderRadius: '10px',
    border: '1px solid #cceeff',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  },
  input: {
    width: '100%',
    padding: '10px',
    fontSize: '16px',
    marginBottom: '1rem',
    borderRadius: '6px',
    border: '1px solid #ccc',
  },
  button: {
    width: '100%',
    padding: '12px',
    fontSize: '16px',
    backgroundColor: '#1abc9c',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  message: {
    marginTop: '1rem',
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2c3e50',
  },
  link: {
    textAlign: 'center',
    marginTop: '1rem',
    fontSize: '0.9rem',
  },
};
