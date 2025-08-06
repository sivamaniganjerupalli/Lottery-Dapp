import React, { useEffect, useState, useCallback } from 'react';
import Web3 from 'web3';
import lotteryABI from '../abi/AdLottery.json';
import { contractAddress } from '../config';

export const LotteryInfo = () => {
  const [manager, setManager] = useState('');
  const [players, setPlayers] = useState([]);
  const [balance, setBalance] = useState('0');
  const [winner, setWinner] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchLotteryData = useCallback(async () => {
    if (!window.ethereum) {
      alert('Please install MetaMask!');
      return;
    }

    try {
      await window.ethereum.request({ method: 'eth_requestAccounts' });

      const web3 = new Web3(window.ethereum);
      const contract = new web3.eth.Contract(lotteryABI, contractAddress);

      const [mgr, pls, rawBalance, lastWin] = await Promise.all([
        contract.methods.manager().call(),
        contract.methods.getPlayers().call(),
        web3.eth.getBalance(contractAddress),
        contract.methods.winner().call(), // ✅ Corrected this line
      ]);

      setManager(mgr);
      setPlayers(pls);
      setBalance(web3.utils.fromWei(rawBalance, 'ether'));
      setWinner(lastWin);
    } catch (err) {
      console.error('🔴 Error fetching lottery data:', err);
      alert('⚠️ Failed to fetch data from the smart contract.\nSee console for details.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLotteryData();
    const interval = setInterval(fetchLotteryData, 15000);
    return () => clearInterval(interval);
  }, [fetchLotteryData]);

  if (loading) {
    return <div style={styles.loading}>⏳ Loading lottery info...</div>;
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🎰 Lottery Info</h2>
      <div style={styles.card}>
        <p><strong>Manager:</strong> {manager}</p>
        <p><strong>Players Count:</strong> {players.length}</p>
        <p><strong>Contract Balance:</strong> {balance} ETH</p>
        <p><strong>Last Winner:</strong> {renderWinner(winner)}</p>

        <p><strong>Players:</strong></p>
        {players.length > 0 ? (
          <ul>
            {players.map((player, idx) => (
              <li key={idx}>{player}</li>
            ))}
          </ul>
        ) : (
          <p>No players yet.</p>
        )}
      </div>
    </div>
  );
};

const renderWinner = (address) => {
  const zeroAddress = '0x0000000000000000000000000000000000000000';
  return !address || address === zeroAddress ? 'No winner yet' : address;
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
    background: '#f4f4f4',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  },
  loading: {
    padding: '2rem',
    textAlign: 'center',
    fontSize: '1.25rem',
  },
};
