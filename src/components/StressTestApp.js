import React, { useState, useEffect, useCallback } from 'react';

const StressTestApp = () => {
  // Estados para métricas
  const [metrics, setMetrics] = useState({
    totalVisitors: 0,
    activeUsers: 1,
    totalRequests: 0,
    getRequests: 0,
    postRequests: 0,
    putRequests: 0,
    deleteRequests: 0,
    apiCalls: 0,
    errors: 0,
    avgResponseTime: 0,
    lastRequestTime: new Date().toLocaleTimeString()
  });

  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([
    { id: 1, name: 'Producto A', price: 100 },
    { id: 2, name: 'Producto B', price: 200 },
    { id: 3, name: 'Producto C', price: 150 }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastResponse, setLastResponse] = useState('');

  // Simular incremento de usuarios cada pocos segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        totalVisitors: prev.totalVisitors + Math.floor(Math.random() * 3),
        activeUsers: Math.max(1, prev.activeUsers + Math.floor(Math.random() * 5) - 2)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Función para simular latencia y actualizar métricas
  const simulateRequest = useCallback((method, endpoint) => {
    const startTime = Date.now();
    setIsLoading(true);
    
    return new Promise((resolve) => {
      // Simular latencia variable
      const latency = Math.random() * 1000 + 100;
      
      setTimeout(() => {
        const endTime = Date.now();
        const responseTime = endTime - startTime;
        
        setMetrics(prev => ({
          ...prev,
          totalRequests: prev.totalRequests + 1,
          [`${method.toLowerCase()}Requests`]: prev[`${method.toLowerCase()}Requests`] + 1,
          apiCalls: prev.apiCalls + 1,
          avgResponseTime: Math.round((prev.avgResponseTime + responseTime) / 2),
          lastRequestTime: new Date().toLocaleTimeString(),
          errors: Math.random() > 0.9 ? prev.errors + 1 : prev.errors
        }));
        
        setIsLoading(false);
        setLastResponse(`${method} ${endpoint} - ${responseTime}ms`);
        resolve({ success: true, responseTime, method, endpoint });
      }, latency);
    });
  }, []);

  // Endpoints simulados
  const handleGetUsers = async () => {
    await simulateRequest('GET', '/api/users');
    const mockUsers = Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      name: `Usuario ${i + 1}`,
      email: `user${i + 1}@example.com`,
      active: Math.random() > 0.3
    }));
    setUsers(mockUsers);
  };

  const handlePostUser = async () => {
    await simulateRequest('POST', '/api/users');
    const newUser = {
      id: users.length + 1,
      name: `Nuevo Usuario ${users.length + 1}`,
      email: `new${users.length + 1}@example.com`,
      active: true
    };
    setUsers(prev => [...prev, newUser]);
  };

  const handlePutUser = async () => {
    if (users.length > 0) {
      await simulateRequest('PUT', `/api/users/${users[0].id}`);
      setUsers(prev => prev.map((user, index) => 
        index === 0 ? { ...user, name: `Usuario Actualizado ${Date.now()}` } : user
      ));
    }
  };

  const handleDeleteUser = async () => {
    if (users.length > 0) {
      await simulateRequest('DELETE', `/api/users/${users[users.length - 1].id}`);
      setUsers(prev => prev.slice(0, -1));
    }
  };

  const generateHeavyLoad = () => {
    const iterations = 10000;
    const startTime = Date.now();
    
    for (let i = 0; i < iterations; i++) {
      Math.sqrt(Math.random() * 1000000);
    }
    
    const endTime = Date.now();
    setLastResponse(`Carga pesada completada en ${endTime - startTime}ms`);
    
    setMetrics(prev => ({
      ...prev,
      totalRequests: prev.totalRequests + 1,
      apiCalls: prev.apiCalls + 1
    }));
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 50%, #1e1b4b 100%)',
      color: 'white',
      fontFamily: 'Arial, sans-serif'
    },
    wrapper: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px'
    },
    header: {
      textAlign: 'center',
      marginBottom: '30px',
      background: 'rgba(255, 255, 255, 0.1)',
      padding: '30px',
      borderRadius: '20px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    title: {
      fontSize: '3rem',
      fontWeight: 'bold',
      marginBottom: '10px',
      background: 'linear-gradient(45deg, #60a5fa, #a78bfa)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    subtitle: {
      fontSize: '1.2rem',
      opacity: 0.9,
      marginBottom: '10px'
    },
    status: {
      fontSize: '0.9rem',
      opacity: 0.8
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginBottom: '30px'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.15)',
      padding: '20px',
      borderRadius: '15px',
      textAlign: 'center',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      transition: 'transform 0.3s ease'
    },
    cardNumber: {
      fontSize: '2rem',
      fontWeight: 'bold',
      marginBottom: '5px'
    },
    cardLabel: {
      fontSize: '0.9rem',
      opacity: 0.8
    },
    methodGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '15px',
      marginBottom: '30px'
    },
    methodCard: {
      padding: '15px',
      borderRadius: '10px',
      textAlign: 'center',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    controlGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '25px',
      marginBottom: '30px'
    },
    controlPanel: {
      background: 'rgba(255, 255, 255, 0.1)',
      padding: '25px',
      borderRadius: '20px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    panelTitle: {
      fontSize: '1.3rem',
      fontWeight: 'bold',
      marginBottom: '20px',
      display: 'flex',
      alignItems: 'center'
    },
    buttonGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    },
    button: {
      width: '100%',
      padding: '12px 20px',
      borderRadius: '8px',
      border: 'none',
      color: 'white',
      fontSize: '0.95rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontWeight: '500'
    },
    buttonDisabled: {
      opacity: 0.6,
      cursor: 'not-allowed'
    },
    dataGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '25px',
      marginBottom: '30px'
    },
    dataPanel: {
      background: 'rgba(255, 255, 255, 0.1)',
      padding: '25px',
      borderRadius: '20px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    listContainer: {
      maxHeight: '300px',
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    },
    listItem: {
      background: 'rgba(255, 255, 255, 0.1)',
      padding: '15px',
      borderRadius: '10px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    userInfo: {
      display: 'flex',
      flexDirection: 'column'
    },
    userName: {
      fontWeight: '500',
      marginBottom: '3px'
    },
    userEmail: {
      fontSize: '0.85rem',
      opacity: 0.7
    },
    badge: {
      padding: '4px 12px',
      borderRadius: '15px',
      fontSize: '0.8rem',
      fontWeight: '500'
    },
    footer: {
      background: 'rgba(255, 255, 255, 0.05)',
      padding: '25px',
      borderRadius: '20px',
      textAlign: 'center',
      border: '1px solid rgba(255, 255, 255, 0.1)'
    },
    footerGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginBottom: '15px'
    },
    footerItem: {
      fontSize: '0.9rem'
    },
    footerNote: {
      fontSize: '0.8rem',
      opacity: 0.7
    }
  };

  const getButtonStyle = (color) => ({
    ...styles.button,
    backgroundColor: color,
    ':hover': {
      filter: 'brightness(1.1)'
    }
  });

  const getMethodCardStyle = (color) => ({
    ...styles.methodCard,
    background: `${color}33`
  });

  const getBadgeStyle = (active) => ({
    ...styles.badge,
    backgroundColor: active ? '#10b981' : '#6b7280'
  });

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        {/* Header */}
        <header style={styles.header}>
          <h1 style={styles.title}>🚀 Stress Testing Dashboard</h1>
          <p style={styles.subtitle}>Plataforma completa para pruebas de carga y rendimiento</p>
          <div style={styles.status}>
            {isLoading && <span>⚡ Procesando solicitud...</span>}
            {lastResponse && <span>📡 Última respuesta: {lastResponse}</span>}
          </div>
        </header>

        {/* Métricas principales */}
        <div style={styles.grid}>
          <div style={styles.card}>
            <div style={{ ...styles.cardNumber, color: '#10b981' }}>{metrics.totalVisitors}</div>
            <div style={styles.cardLabel}>Visitantes Totales</div>
          </div>
          <div style={styles.card}>
            <div style={{ ...styles.cardNumber, color: '#3b82f6' }}>{metrics.activeUsers}</div>
            <div style={styles.cardLabel}>Usuarios Activos</div>
          </div>
          <div style={styles.card}>
            <div style={{ ...styles.cardNumber, color: '#f59e0b' }}>{metrics.totalRequests}</div>
            <div style={styles.cardLabel}>Peticiones Totales</div>
          </div>
          <div style={styles.card}>
            <div style={{ ...styles.cardNumber, color: '#8b5cf6' }}>{metrics.avgResponseTime}ms</div>
            <div style={styles.cardLabel}>Tiempo Promedio</div>
          </div>
          <div style={styles.card}>
            <div style={{ ...styles.cardNumber, color: '#ef4444' }}>{metrics.errors}</div>
            <div style={styles.cardLabel}>Errores</div>
          </div>
        </div>

        {/* Métricas por método HTTP */}
        <div style={styles.methodGrid}>
          <div style={getMethodCardStyle('#10b981')}>
            <div style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>{metrics.getRequests}</div>
            <div style={{ fontSize: '0.9rem' }}>GET Requests</div>
          </div>
          <div style={getMethodCardStyle('#3b82f6')}>
            <div style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>{metrics.postRequests}</div>
            <div style={{ fontSize: '0.9rem' }}>POST Requests</div>
          </div>
          <div style={getMethodCardStyle('#f59e0b')}>
            <div style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>{metrics.putRequests}</div>
            <div style={{ fontSize: '0.9rem' }}>PUT Requests</div>
          </div>
          <div style={getMethodCardStyle('#ef4444')}>
            <div style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>{metrics.deleteRequests}</div>
            <div style={{ fontSize: '0.9rem' }}>DELETE Requests</div>
          </div>
        </div>

        {/* Panel de Control */}
        <div style={styles.controlGrid}>
          {/* Gestión de Usuarios */}
          <div style={styles.controlPanel}>
            <h3 style={styles.panelTitle}>👥 Gestión de Usuarios</h3>
            <div style={styles.buttonGroup}>
              <button 
                onClick={handleGetUsers}
                style={getButtonStyle('#10b981')}
                disabled={isLoading}
              >
                GET /api/users
              </button>
              <button 
                onClick={handlePostUser}
                style={getButtonStyle('#3b82f6')}
                disabled={isLoading}
              >
                POST /api/users
              </button>
              <button 
                onClick={handlePutUser}
                style={getButtonStyle('#f59e0b')}
                disabled={isLoading || users.length === 0}
              >
                PUT /api/users/:id
              </button>
              <button 
                onClick={handleDeleteUser}
                style={getButtonStyle('#ef4444')}
                disabled={isLoading || users.length === 0}
              >
                DELETE /api/users/:id
              </button>
            </div>
          </div>

          {/* APIs Adicionales */}
          <div style={styles.controlPanel}>
            <h3 style={styles.panelTitle}>🔧 APIs Adicionales</h3>
            <div style={styles.buttonGroup}>
              <button 
                onClick={() => simulateRequest('GET', '/api/products')}
                style={getButtonStyle('#8b5cf6')}
                disabled={isLoading}
              >
                GET /api/products
              </button>
              <button 
                onClick={() => simulateRequest('GET', '/api/search')}
                style={getButtonStyle('#6366f1')}
                disabled={isLoading}
              >
                GET /api/search
              </button>
              <button 
                onClick={() => simulateRequest('POST', '/api/auth')}
                style={getButtonStyle('#f97316')}
                disabled={isLoading}
              >
                POST /api/auth
              </button>
              <button 
                onClick={() => simulateRequest('POST', '/api/upload')}
                style={getButtonStyle('#ec4899')}
                disabled={isLoading}
              >
                POST /api/upload
              </button>
            </div>
          </div>

          {/* Pruebas de Carga */}
          <div style={styles.controlPanel}>
            <h3 style={styles.panelTitle}>⚡ Pruebas de Carga</h3>
            <div style={styles.buttonGroup}>
              <button 
                onClick={generateHeavyLoad}
                style={getButtonStyle('#dc2626')}
                disabled={isLoading}
              >
                Generar Carga Pesada
              </button>
              <button 
                onClick={() => simulateRequest('GET', '/api/heavy-data')}
                style={getButtonStyle('#ea580c')}
                disabled={isLoading}
              >
                GET /api/heavy-data
              </button>
              <button 
                onClick={() => simulateRequest('GET', '/api/slow-endpoint')}
                style={getButtonStyle('#ca8a04')}
                disabled={isLoading}
              >
                GET /api/slow-endpoint
              </button>
            </div>
          </div>
        </div>

        {/* Datos en tiempo real */}
        <div style={styles.dataGrid}>
          {/* Lista de Usuarios */}
          <div style={styles.dataPanel}>
            <h3 style={styles.panelTitle}>👤 Usuarios ({users.length})</h3>
            <div style={styles.listContainer}>
              {users.map(user => (
                <div key={user.id} style={styles.listItem}>
                  <div style={styles.userInfo}>
                    <div style={styles.userName}>{user.name}</div>
                    <div style={styles.userEmail}>{user.email}</div>
                  </div>
                  <span style={getBadgeStyle(user.active)}>
                    {user.active ? 'Activo' : 'Inactivo'}
                  </span>
                </div>
              ))}
              {users.length === 0 && (
                <div style={{ textAlign: 'center', opacity: 0.6, padding: '40px 0' }}>
                  No hay usuarios. Ejecuta GET /api/users para cargar datos.
                </div>
              )}
            </div>
          </div>

          {/* Lista de Productos */}
          <div style={styles.dataPanel}>
            <h3 style={styles.panelTitle}>📦 Productos ({products.length})</h3>
            <div style={styles.listContainer}>
              {products.map(product => (
                <div key={product.id} style={styles.listItem}>
                  <div style={styles.userInfo}>
                    <div style={styles.userName}>{product.name}</div>
                    <div style={styles.userEmail}>ID: {product.id}</div>
                  </div>
                  <span style={getBadgeStyle(true)}>
                    ${product.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer style={styles.footer}>
          <div style={styles.footerGrid}>
            <div style={styles.footerItem}>
              <strong>Última actualización:</strong><br/>
              {metrics.lastRequestTime}
            </div>
            <div style={styles.footerItem}>
              <strong>Total API Calls:</strong><br/>
              {metrics.apiCalls}
            </div>
            <div style={styles.footerItem}>
              <strong>Uptime:</strong><br/>
              Simulado - Activo
            </div>
          </div>
          <div style={styles.footerNote}>
            🐧 Perfecto para pruebas con curl, wget, ab, wrk, vegeta desde Ubuntu
          </div>
        </footer>
      </div>
    </div>
  );
};

export default StressTestApp;