import React, { useState } from 'react';
import StressTestApp from './components/StressTestApp';
import UMGSalamaTest from './components/UMGSalamaTest';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const styles = {
    nav: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      background: 'rgba(0, 0, 0, 0.2)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      padding: '15px 0'
    },
    navContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    homeButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      color: 'white',
      textDecoration: 'none',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1rem'
    },
    navButtons: {
      display: 'flex',
      gap: '15px'
    },
    navButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '8px 16px',
      borderRadius: '8px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '0.9rem',
      transition: 'all 0.3s ease'
    },
    homeContainer: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e293b 0%, #1e3a8a 50%, #581c87 100%)',
      color: 'white',
      padding: '40px 20px'
    },
    homeWrapper: {
      maxWidth: '1200px',
      margin: '0 auto'
    },
    homeHeader: {
      textAlign: 'center',
      marginBottom: '60px'
    },
    homeTitle: {
      fontSize: '4rem',
      fontWeight: 'bold',
      marginBottom: '20px',
      background: 'linear-gradient(45deg, #60a5fa, #a78bfa)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    homeSubtitle: {
      fontSize: '1.3rem',
      opacity: 0.8,
      maxWidth: '800px',
      margin: '0 auto'
    },
    cardGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '30px',
      marginBottom: '60px'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.1)',
      padding: '30px',
      borderRadius: '20px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      transition: 'transform 0.3s ease',
      cursor: 'pointer'
    },
    cardIcon: {
      fontSize: '4rem',
      textAlign: 'center',
      marginBottom: '20px'
    },
    cardTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      marginBottom: '10px',
      textAlign: 'center'
    },
    cardDescription: {
      opacity: 0.8,
      marginBottom: '20px',
      lineHeight: 1.6,
      textAlign: 'center'
    },
    cardButton: {
      width: '100%',
      padding: '12px 24px',
      borderRadius: '10px',
      border: 'none',
      color: 'white',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    instructions: {
      background: 'rgba(255, 255, 255, 0.05)',
      padding: '30px',
      borderRadius: '20px',
      border: '1px solid rgba(255, 255, 255, 0.1)'
    },
    instructionsTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      marginBottom: '20px',
      textAlign: 'center'
    },
    codeBlock: {
      background: 'rgba(0, 0, 0, 0.3)',
      padding: '15px',
      borderRadius: '8px',
      fontFamily: 'monospace',
      fontSize: '0.9rem',
      margin: '10px 0'
    }
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'stress':
        return <StressTestApp />;
      case 'umg':
        return <UMGSalamaTest />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  const HomePage = ({ setCurrentPage }) => (
    <div style={styles.homeContainer}>
      <div style={styles.homeWrapper}>
        <header style={styles.homeHeader}>
          <h1 style={styles.homeTitle}>🚀 Plataforma de Stress Testing</h1>
          <p style={styles.homeSubtitle}>
            Herramientas profesionales para pruebas de carga, rendimiento y stress testing 
            optimizadas para Ubuntu y sistemas Linux
          </p>
        </header>

        <div style={styles.cardGrid}>
          <div 
            style={styles.card}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            <div style={styles.cardIcon}>📊</div>
            <h2 style={styles.cardTitle}>Stress Testing General</h2>
            <p style={styles.cardDescription}>
              Plataforma completa con múltiples endpoints, métricas en tiempo real 
              y simulación de carga para pruebas exhaustivas
            </p>
            <button 
              onClick={() => setCurrentPage('stress')}
              style={{...styles.cardButton, backgroundColor: '#3b82f6'}}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#2563eb'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#3b82f6'}
            >
              Iniciar Stress Testing →
            </button>
          </div>

          <div 
            style={styles.card}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            <div style={styles.cardIcon}>🎓</div>
            <h2 style={styles.cardTitle}>UMG Salamá</h2>
            <p style={styles.cardDescription}>
              Sistema específico para Universidad Mariano Gálvez con simulación 
              de servicios académicos y administrativos
            </p>
            <button 
              onClick={() => setCurrentPage('umg')}
              style={{...styles.cardButton, backgroundColor: '#8b5cf6'}}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#7c3aed'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#8b5cf6'}
            >
              Acceder a UMG Salamá →
            </button>
          </div>
        </div>

        <div style={styles.instructions}>
          <h3 style={styles.instructionsTitle}>🐧 Comandos para Testing desde Ubuntu</h3>
          <div style={styles.codeBlock}>
            # Instalar herramientas<br/>
            sudo apt install apache2-utils wrk<br/>
            sudo snap install vegeta
          </div>
          <div style={styles.codeBlock}>
            # Ejemplos de pruebas<br/>
            ab -n 1000 -c 10 http://localhost:3000/<br/>
            wrk -t4 -c100 -d30s http://localhost:3000/
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {currentPage !== 'home' && (
        <nav style={styles.nav}>
          <div style={styles.navContainer}>
            <button 
              onClick={() => setCurrentPage('home')}
              style={styles.homeButton}
            >
              🏠 Inicio
            </button>
            <div style={styles.navButtons}>
              <button 
                onClick={() => setCurrentPage('stress')}
                style={{
                  ...styles.navButton,
                  backgroundColor: currentPage === 'stress' ? '#3b82f6' : 'rgba(255,255,255,0.1)',
                  color: 'white'
                }}
              >
                📊 Stress Test
              </button>
              <button 
                onClick={() => setCurrentPage('umg')}
                style={{
                  ...styles.navButton,
                  backgroundColor: currentPage === 'umg' ? '#8b5cf6' : 'rgba(255,255,255,0.1)',
                  color: 'white'
                }}
              >
                🎓 UMG Salamá
              </button>
            </div>
          </div>
        </nav>
      )}
      
      <div style={{ paddingTop: currentPage !== 'home' ? '70px' : '0' }}>
        {renderPage()}
      </div>
    </div>
  );
}

export default App;