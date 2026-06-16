import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  ArrowRight,
  PackageX,
  AlertTriangle,
  FileSpreadsheet,
  LayoutDashboard,
  Gauge,
  Bell,
  ChevronRight
} from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div>

      {/* ── HEADER ── */}
      <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 40px',
        borderBottom: '1px solid #e5e7eb',
        background: '#fff',
        position: 'sticky',
        top: 0,
        zIndex: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <TrendingUp size={22} color="#7c3aed" />
          <span style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b' }}>ANALYX</span>
        </div>
        <nav style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <a href="#features" style={{ color: '#6b7280', textDecoration: 'none', fontSize: '0.9rem' }}>Features</a>
          <a href="#about" style={{ color: '#6b7280', textDecoration: 'none', fontSize: '0.9rem' }}>About</a>
          <Link to="/login" style={{
            padding: '8px 20px',
            background: '#7c3aed',
            color: '#fff',
            borderRadius: '6px',
            textDecoration: 'none',
            fontSize: '0.9rem',
            fontWeight: 600
          }}>
            Login
          </Link>
        </nav>
      </header>


      {/* ── HERO (solid violet) ── */}
      <section style={{
        background: '#7c3aed',
        color: '#fff',
        padding: '80px 40px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '16px' }}>
          Turn your retail data into daily profits
        </h1>
        <p style={{ fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto 30px auto', opacity: 0.9, lineHeight: 1.6 }}>
          Stop drowning in spreadsheets. Get smart alerts that tell you what to restock, 
          what to bundle, and how to maximize your sales.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={() => navigate('/register')}
            style={{
              padding: '12px 28px',
              background: '#fff',
              color: '#7c3aed',
              border: 'none',
              borderRadius: '6px',
              fontSize: '0.95rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Get Started Free
          </button>
          <button 
            onClick={() => navigate('/login')}
            style={{
              padding: '12px 28px',
              background: 'transparent',
              color: '#fff',
              border: '2px solid #fff',
              borderRadius: '6px',
              fontSize: '0.95rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Login <ArrowRight size={16} style={{ verticalAlign: 'middle', marginLeft: '4px' }} />
          </button>
        </div>
      </section>


      {/* ── PROBLEM SECTION ── */}
      <section style={{ padding: '60px 40px', background: '#fff' }} id="about">
        <h2 style={{ textAlign: 'center', fontSize: '1.8rem', fontWeight: 700, marginBottom: '10px', color: '#1e1b4b' }}>
          Problems We Solve
        </h2>
        <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '40px' }}>
          These issues silently eat into your margins every day.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          <div style={{ border: '1px solid #e5e7eb', borderRadius: '10px', padding: '24px' }}>
            <PackageX size={28} color="#d97706" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px', color: '#1e1b4b' }}>Dead Stock</h3>
            <p style={{ color: '#6b7280', fontSize: '0.9rem', lineHeight: 1.5 }}>
              Capital tied up in slow-moving inventory that expires on the shelves.
            </p>
          </div>

          <div style={{ border: '1px solid #e5e7eb', borderRadius: '10px', padding: '24px' }}>
            <AlertTriangle size={28} color="#dc2626" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px', color: '#1e1b4b' }}>Stockouts</h3>
            <p style={{ color: '#6b7280', fontSize: '0.9rem', lineHeight: 1.5 }}>
              Losing customers because your fastest-moving items unexpectedly ran out.
            </p>
          </div>

          <div style={{ border: '1px solid #e5e7eb', borderRadius: '10px', padding: '24px' }}>
            <FileSpreadsheet size={28} color="#7c3aed" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px', color: '#1e1b4b' }}>Data Paralysis</h3>
            <p style={{ color: '#6b7280', fontSize: '0.9rem', lineHeight: 1.5 }}>
              Hours spent staring at confusing POS printouts or Excel sheets.
            </p>
          </div>
        </div>
      </section>


      {/* ── FEATURES ── */}
      <section style={{ padding: '60px 40px', background: '#f9fafb' }} id="features">
        <h2 style={{ textAlign: 'center', fontSize: '1.8rem', fontWeight: 700, marginBottom: '10px', color: '#1e1b4b' }}>
          Core Features
        </h2>
        <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '40px' }}>
          Simple tools for shop owners, not data scientists.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: '10px', padding: '28px', borderLeft: '4px solid #7c3aed' }}>
            <LayoutDashboard size={28} color="#7c3aed" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px', color: '#1e1b4b' }}>At-a-Glance Dashboard</h3>
            <p style={{ color: '#6b7280', fontSize: '0.9rem', lineHeight: 1.5 }}>
              See daily revenue, transactions, and alerts on one screen.
            </p>
          </div>

          <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: '10px', padding: '28px', borderLeft: '4px solid #14b8a6' }}>
            <Gauge size={28} color="#14b8a6" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px', color: '#1e1b4b' }}>Smart Inventory Velocity</h3>
            <p style={{ color: '#6b7280', fontSize: '0.9rem', lineHeight: 1.5 }}>
              Products auto-categorized into Fast, Stable, or Dead stock.
            </p>
          </div>
        </div>
      </section>


      {/* ── SMART NUDGE ── */}
      <section style={{ padding: '60px 40px', background: '#fff' }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.8rem', fontWeight: 700, marginBottom: '8px', color: '#1e1b4b' }}>
          AI Retail Copilot
        </h2>
        <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '30px' }}>
          We don't just show charts — we send you actionable nudges.
        </p>

        <div style={{
          maxWidth: '500px',
          margin: '0 auto',
          border: '2px solid #ddd6fe',
          borderRadius: '10px',
          padding: '24px',
          background: '#faf8ff'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: '#7c3aed', fontWeight: 600 }}>
            <Bell size={18} />
            Smart Nudge Alert
          </div>
          <p style={{ color: '#6b7280', fontSize: '0.9rem', lineHeight: 1.5, marginBottom: '12px' }}>
            Item <strong style={{ color: '#1e1b4b' }}>"Nido Milk 900g"</strong> is running low. 
            You will run out in <strong style={{ color: '#1e1b4b' }}>48 hours</strong>. 
            Click below to auto-draft a reorder form.
          </p>
          <button style={{
            padding: '6px 14px',
            background: '#ede9fe',
            color: '#7c3aed',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 600,
            fontSize: '0.82rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <ChevronRight size={14} />
            Auto-Draft Reorder
          </button>
        </div>
      </section>


      {/* ── CTA ── */}
      <section style={{
        padding: '60px 40px',
        background: '#7c3aed',
        textAlign: 'center',
        color: '#fff'
      }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '10px' }}>
          Ready to optimize your shop?
        </h2>
        <p style={{ opacity: 0.85, marginBottom: '24px' }}>
          Set up in minutes. Start getting smart alerts instantly.
        </p>
        <button 
          onClick={() => navigate('/register')}
          style={{
            padding: '12px 28px',
            background: '#fff',
            color: '#7c3aed',
            border: 'none',
            borderRadius: '6px',
            fontSize: '0.95rem',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Try It Now — Free <ArrowRight size={16} style={{ verticalAlign: 'middle', marginLeft: '4px' }} />
        </button>
      </section>


      {/* ── FOOTER ── */}
      <footer style={{
        padding: '24px 40px',
        textAlign: 'center',
        borderTop: '1px solid #e5e7eb',
        color: '#9ca3af',
        fontSize: '0.82rem'
      }}>
        <p>© {new Date().getFullYear()} ANALYX. All rights reserved.</p>
        <p style={{ marginTop: '4px', fontStyle: 'italic', fontSize: '0.78rem' }}>
          Designed for modern retail managers.
        </p>
      </footer>

    </div>
  );
};

export default LandingPage;
