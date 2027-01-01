import React from 'react';
import ReactDOM from 'react-dom/client';
import AdminApp from './AdminApp';
import '../../web/src/index.css';
import './cms.css';

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('CMS Admin Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', minHeight: '100vh', background: '#0A2472',
          color: 'white', fontFamily: 'system-ui, sans-serif', padding: '2rem', textAlign: 'center'
        }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
            Halaman CMS ini bermasalah
          </h1>
          <p style={{ color: '#93c5fd', fontSize: '0.9rem', marginBottom: '1.5rem', maxWidth: '500px' }}>
            Muat ulang halamannya. Kalau tetap begini, kirim pesan ini ke pengembang website: {this.state.error?.message || 'tidak ada keterangan'}
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '0.75rem 1.5rem', background: '#ffffff', color: '#0A2472',
              fontWeight: 'bold', border: 'none', borderRadius: '12px', cursor: 'pointer', fontSize: '0.9rem'
            }}
          >
            Muat ulang
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const targetElement = document.getElementById('admin-root') || document.getElementById('root') || document.body;

ReactDOM.createRoot(targetElement).render(
  <React.StrictMode>
    <ErrorBoundary>
      <AdminApp />
    </ErrorBoundary>
  </React.StrictMode>
);

