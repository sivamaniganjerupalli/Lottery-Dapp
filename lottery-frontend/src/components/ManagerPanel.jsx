import React, { useEffect, useState } from 'react';
import Web3 from 'web3';
import lotteryABI from '../abi/AdLottery.json';
import { contractAddress } from '../config';

export const ManagerPanel = () => {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [manager, setManager] = useState('');
  const [account, setAccount] = useState('');
  const [isManager, setIsManager] = useState(false);
  const [winner, setWinner] = useState('');
  const [message, setMessage] = useState('');
  const [txHash, setTxHash] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const init = async () => {
      if (!window.ethereum) {
        alert('Please install MetaMask!');
        return;
      }

      try {
        const web3Instance = new Web3(window.ethereum);
        const accounts = await web3Instance.eth.requestAccounts();
        const account = accounts[0];
        const contractInstance = new web3Instance.eth.Contract(lotteryABI, contractAddress);
        const managerAddress = await contractInstance.methods.manager().call();

        setWeb3(web3Instance);
        setContract(contractInstance);
        setAccount(account);
        setManager(managerAddress);
        setIsManager(account.toLowerCase() === managerAddress.toLowerCase());
      } catch (err) {
        console.error('Wallet connection error:', err);
        setMessage('Failed to connect to MetaMask.');
      }
    };

    init();

    // Reconnect on account/network change
    window.ethereum?.on('accountsChanged', () => window.location.reload());
    window.ethereum?.on('chainChanged', () => window.location.reload());
  }, []);

  const pickWinner = async () => {
    if (!contract || !account) return;

    try {
      setLoading(true);
      setMessage('⏳ Transaction in progress...');
      const result = await contract.methods.pickWinner().send({ from: account });
      const winnerAddress = await contract.methods.winner().call(); // update if your method is `lastWinner()`
      setWinner(winnerAddress);
      setTxHash(result.transactionHash);
      setMessage('🎉 Winner picked successfully!');
    } catch (err) {
      console.error(err);
      setMessage('❌ Failed to pick winner.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🛠 Manager Panel</h2>
      <div style={styles.card}>
        <p><strong>Manager Address:</strong> {manager}</p>
        <p><strong>Your Address:</strong> {account}</p>

        {isManager ? (
          <>
            <button style={styles.button} onClick={pickWinner} disabled={loading}>
              {loading ? 'Picking Winner...' : '🎲 Pick Winner'}
            </button>
            {winner && (
              <p><strong>🏆 Last Winner:</strong> {winner}</p>
            )}
            {txHash && (
              <p>
                🔗 <a href={`https://etherscan.io/tx/${txHash}`} target="_blank" rel="noopener noreferrer">
                  View Transaction
                </a>
              </p>
            )}
          </>
        ) : (
          <p style={{ color: 'red' }}>Access denied. Only the manager can pick a winner.</p>
        )}

        {message && <p style={styles.message}>{message}</p>}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '800px',
    margin: 'auto',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    textAlign: 'center',
    marginBottom: '1.5rem',
  },
  card: {
    background: '#fffbe6',
    padding: '1.5rem',
    borderRadius: '8px',
    border: '1px solid #f7dc6f',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  },
  button: {
    backgroundColor: '#2ecc71',
    color: '#fff',
    border: 'none',
    padding: '10px 18px',
    fontSize: '16px',
    borderRadius: '6px',
    cursor: 'pointer',
    marginTop: '10px',
  },
  message: {
    marginTop: '1rem',
    color: '#2c3e50',
    fontWeight: 'bold',
  },
};
