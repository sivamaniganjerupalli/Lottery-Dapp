import React from 'react';
import { LotteryInfo } from './components/LotteryInfo';
import { ParticipateForm } from './components/ParticipateForm';
import { ManagerPanel } from './components/ManagerPanel';

const App = () => {
  return (
    <div style={styles.appContainer}>
      <header style={styles.header}>
        <h1>🎯 Decentralized Lottery DApp</h1>
        <p style={styles.subtitle}>
          Powered by Ethereum Smart Contract & React
        </p>
      </header>

      <main style={styles.main}>
        <section style={styles.section}>
          <LotteryInfo />
        </section>

        <section style={styles.section}>
          <ParticipateForm />
        </section>

        <section style={styles.section}>
          <ManagerPanel />
        </section>
      </main>

      <footer style={styles.footer}>
        <p>
          &copy; {new Date().getFullYear()} | Built by <strong>Sivamani</strong> 💻
        </p>
      </footer>
    </div>
  );
};

const styles = {
  appContainer: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#f4f7fb',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    backgroundColor: '#1f2e4a',
    color: '#ffffff',
    padding: '2rem 1rem',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: '1rem',
    marginTop: '0.5rem',
    color: '#b0bec5',
  },
  main: {
    flex: 1,
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  section: {
    backgroundColor: '#ffffff',
    padding: '1.5rem',
    borderRadius: '12px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.06)',
  },
  footer: {
    backgroundColor: '#1f2e4a',
    color: '#ecf0f1',
    textAlign: 'center',
    padding: '1rem 0',
  },
};

export default App;
