import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './components/ThemeProvider';
import { Layout } from './components/layout/Layout';
import { IntegrationsList } from './pages/IntegrationsList/IntegrationsList';
import { IntegrationDetail } from './pages/IntegrationDetail/IntegrationDetail';
import { SyncResolution } from './pages/SyncResolution/SyncResolution';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<IntegrationsList />} />
            <Route path="/integrations/:id" element={<IntegrationDetail />} />
            <Route path="/integrations/:id/sync" element={<SyncResolution />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
        <Toaster 
          position="bottom-right" 
          toastOptions={{
            style: {
              background: '#1a1a1a', // Solid dark background to prevent transparency issues
              color: '#f5f5f5',      // High-contrast primary text
              border: '1px solid #333333',
              fontSize: '14px',
              padding: '12px 16px',
              boxShadow: '0 8px 30px rgba(0,0,0,0.7)',
              borderRadius: '10px',
            },
            error: {
              style: {
                border: '1px solid #ef4444',
              },
              iconTheme: {
                primary: '#ef4444',
                secondary: '#1a1a1a',
              },
            },
            success: {
              style: {
                border: '1px solid #a3e635',
              },
              iconTheme: {
                primary: '#a3e635',
                secondary: '#1a1a1a',
              },
            },
          }} 
        />
      </Router>
    </ThemeProvider>
  );
}

export default App;
