import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Package, 
  ShoppingBag, 
  AlertTriangle, 
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  FileText
} from 'lucide-react';

// Mock Data for Client Dashboard (representing KamgaEnergy or general retail sales)
const SALES_DATA_WEEKLY = [
  { day: 'Mon', sales: 120000, margin: 48000 },
  { day: 'Tue', sales: 150000, margin: 60000 },
  { day: 'Wed', sales: 95000, margin: 38000 },
  { day: 'Thu', sales: 180000, margin: 72000 },
  { day: 'Fri', sales: 220000, margin: 88000 },
  { day: 'Sat', sales: 280000, margin: 112000 },
  { day: 'Sun', sales: 130000, margin: 52000 }
];

const SALES_DATA_MONTHLY = [
  { day: 'Week 1', sales: 850000, margin: 340000 },
  { day: 'Week 2', sales: 920000, margin: 368000 },
  { day: 'Week 3', sales: 1100000, margin: 440000 },
  { day: 'Week 4', sales: 1350000, margin: 540000 }
];

const CATEGORY_DATA = [
  { name: 'Solar Panels', value: 580000, color: '#7c3aed' },
  { name: 'Gel Batteries', value: 340000, color: '#a78bfa' },
  { name: 'Inverters', value: 290000, color: '#14b8a6' },
  { name: 'Charge Controllers', value: 120000, color: '#f59e0b' },
  { name: 'Cables & Accs', value: 85000, color: '#f43f5e' }
];

const TOP_PRODUCTS = [
  { id: 1, name: 'Mono Solar Panel 350W', category: 'Solar Panels', sold: 45, revenue: 450000, status: 'in-stock' },
  { id: 2, name: '12V 200Ah Gel Battery', category: 'Gel Batteries', sold: 28, revenue: 336000, status: 'low-stock' },
  { id: 3, name: 'MPPT Controller 40A', category: 'Charge Controllers', sold: 22, revenue: 110000, status: 'in-stock' },
  { id: 4, name: 'Hybrid Inverter 3kVA', category: 'Inverters', sold: 12, revenue: 240000, status: 'low-stock' },
  { id: 5, name: 'LED Solar Floodlight 100W', category: 'Accessories', sold: 8, revenue: 80000, status: 'in-stock' }
];

const UNDERPERFORMING_PRODUCTS = [
  { id: 1, name: '100W Poly Panel (Old Gen)', category: 'Solar Panels', salesDrop: '-45%', stock: 24 },
  { id: 2, name: 'PWM Controller 20A', category: 'Charge Controllers', salesDrop: '-30%', stock: 18 },
  { id: 3, name: 'Solar Cable 4mm (Red) 10m', category: 'Cables & Accs', salesDrop: '-15%', stock: 85 }
];

const RECOMMENDATIONS = [
  {
    id: 'rec-1',
    type: 'inventory',
    severity: 'danger',
    title: 'Critical Restock Required',
    message: '12V 200Ah Gel Battery is down to 2 units in stock. Sales velocity has doubled in the last 6 days. Order at least 15 units to avoid stockout.'
  },
  {
    id: 'rec-2',
    type: 'trend',
    severity: 'warning',
    title: 'Cross-Selling Opportunity Detected',
    message: 'Data analysis shows a 78% correlation between purchases of Mono Solar Panels and MPPT Charge Controllers. Consider creating a bundle pack to increase margins by 8%.'
  },
  {
    id: 'rec-3',
    type: 'pricing',
    severity: 'info',
    title: 'Slow Inventory Optimization',
    message: 'PWM Controllers have been static for 28 days. Recommend a temporary 10% discount or packaging them as a free bonus with small solar panel purchases to clear warehouse space.'
  }
];

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [timeframe, setTimeframe] = useState('weekly');
  
  const salesData = timeframe === 'weekly' ? SALES_DATA_WEEKLY : SALES_DATA_MONTHLY;
  const totalRevenue = salesData.reduce((acc, curr) => acc + curr.sales, 0);
  const totalMargin = salesData.reduce((acc, curr) => acc + curr.margin, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Welcome banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '6px', color: '#1e1b4b' }}>
            Welcome back, <span className="gradient-text">{user?.username}</span>
          </h1>
          <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>
            Here is the operational overview and analytical insight for your solar retail shop.
          </p>
        </div>
        
        {/* Timeframe selector */}
        <div style={{
          display: 'flex',
          backgroundColor: '#f3f4f6',
          border: '1px solid #e5e7eb',
          padding: '4px',
          borderRadius: '10px'
        }}>
          <button
            onClick={() => setTimeframe('weekly')}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.85rem',
              fontFamily: 'inherit',
              backgroundColor: timeframe === 'weekly' ? '#7c3aed' : 'transparent',
              color: timeframe === 'weekly' ? '#ffffff' : '#6b7280',
              transition: 'all 0.2s ease'
            }}
          >
            Weekly
          </button>
          <button
            onClick={() => setTimeframe('monthly')}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.85rem',
              fontFamily: 'inherit',
              backgroundColor: timeframe === 'monthly' ? '#7c3aed' : 'transparent',
              color: timeframe === 'monthly' ? '#ffffff' : '#6b7280',
              transition: 'all 0.2s ease'
            }}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* Metrics Card Grid */}
      <div className="metrics-grid">
        {/* Revenue */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '12px',
            backgroundColor: '#f5f3ff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#7c3aed'
          }}>
            <ShoppingBag size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.85rem', color: '#6b7280', fontWeight: 600 }}>Total Sales</span>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '4px', color: '#1e1b4b' }}>
              {totalRevenue.toLocaleString()} FCFA
            </h3>
            <span style={{ fontSize: '0.75rem', color: '#059669', display: 'flex', alignItems: 'center', gap: '2px', marginTop: '2px' }}>
              <ArrowUpRight size={14} /> +12.5% vs last period
            </span>
          </div>
        </div>

        {/* Profit Margin */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '12px',
            backgroundColor: '#ccfbf1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#0d9488'
          }}>
            <TrendingUp size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.85rem', color: '#6b7280', fontWeight: 600 }}>Gross Profit</span>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '4px', color: '#1e1b4b' }}>
              {totalMargin.toLocaleString()} FCFA
            </h3>
            <span style={{ fontSize: '0.75rem', color: '#059669', display: 'flex', alignItems: 'center', gap: '2px', marginTop: '2px' }}>
              <ArrowUpRight size={14} /> 40% gross margin
            </span>
          </div>
        </div>

        {/* Inventory alerts */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '12px',
            backgroundColor: '#fef3c7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#d97706'
          }}>
            <Package size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.85rem', color: '#6b7280', fontWeight: 600 }}>Active Inventory</span>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '4px', color: '#1e1b4b' }}>124 Items</h3>
            <span style={{ fontSize: '0.75rem', color: '#dc2626', display: 'flex', alignItems: 'center', gap: '2px', marginTop: '2px' }}>
              <AlertTriangle size={14} /> 2 products low in stock
            </span>
          </div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="charts-grid">
        {/* Chart 1: Revenue Trends */}
        <div className="glass-card" style={{ height: '380px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1e1b4b' }}>Sales Volume & Gross Profit Trends</h3>
            <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Currency: FCFA</span>
          </div>
          <div style={{ flex: 1 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMargin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#a78bfa" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="day" stroke="#9ca3af" style={{ fontSize: '0.75rem' }} />
                <YAxis stroke="#9ca3af" style={{ fontSize: '0.75rem' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e5e7eb', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                  labelStyle={{ color: '#1e1b4b', fontWeight: 600 }}
                />
                <Area type="monotone" dataKey="sales" name="Sales Revenue" stroke="#7c3aed" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
                <Area type="monotone" dataKey="margin" name="Profit Margin" stroke="#a78bfa" strokeWidth={2} fillOpacity={1} fill="url(#colorMargin)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Product Categories */}
        <div className="glass-card" style={{ height: '380px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1e1b4b' }}>Revenue Split by Category</h3>
          </div>
          <div style={{ flex: 1 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CATEGORY_DATA} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="name" stroke="#9ca3af" style={{ fontSize: '0.7rem' }} tickLine={false} />
                <YAxis stroke="#9ca3af" style={{ fontSize: '0.75rem' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e5e7eb', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                  formatter={(val) => [`${val.toLocaleString()} FCFA`, 'Revenue']}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {CATEGORY_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recommendations & Product Lists Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
        
        {/* Recommendation Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={20} color="#7c3aed" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1e1b4b' }}>Trend Heuristic Recommendations</h3>
          </div>
          
          {RECOMMENDATIONS.map((rec) => (
            <div key={rec.id} className="glass-card" style={{
              position: 'relative',
              padding: '20px',
              borderLeft: `4px solid ${
                rec.severity === 'danger' ? '#dc2626' : 
                rec.severity === 'warning' ? '#d97706' : '#7c3aed'
              }`
            }}>
              <h4 style={{
                fontSize: '0.95rem',
                fontWeight: 700,
                color: rec.severity === 'danger' ? '#dc2626' : rec.severity === 'warning' ? '#d97706' : '#7c3aed',
                marginBottom: '6px'
              }}>
                {rec.title}
              </h4>
              <p style={{ color: '#6b7280', fontSize: '0.85rem', lineHeight: 1.5 }}>
                {rec.message}
              </p>
            </div>
          ))}
        </div>

        {/* Product Lists */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Top Selling */}
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', display: 'flex', justifyContent: 'space-between', color: '#1e1b4b' }}>
              <span>Top-Selling Products</span>
              <span style={{ fontSize: '0.75rem', fontWeight: 500, color: '#059669' }}>High Demand</span>
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {TOP_PRODUCTS.slice(0, 3).map((prod) => (
                <div key={prod.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  backgroundColor: '#f9fafb',
                  border: '1px solid #f3f4f6'
                }}>
                  <div>
                    <h5 style={{ fontSize: '0.85rem', fontWeight: 600, color: '#1e1b4b' }}>{prod.name}</h5>
                    <span style={{ fontSize: '0.7rem', color: '#9ca3af' }}>{prod.category}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e1b4b' }}>{prod.sold} sold</span>
                    <p style={{ fontSize: '0.7rem', color: '#059669' }}>{prod.revenue.toLocaleString()} FCFA</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Underperforming Products */}
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', display: 'flex', justifyContent: 'space-between', color: '#1e1b4b' }}>
              <span>Low-Performing Products</span>
              <span style={{ fontSize: '0.75rem', fontWeight: 500, color: '#dc2626' }}>Stagnant Stock</span>
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {UNDERPERFORMING_PRODUCTS.map((prod) => (
                <div key={prod.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  backgroundColor: '#f9fafb',
                  border: '1px solid #f3f4f6'
                }}>
                  <div>
                    <h5 style={{ fontSize: '0.85rem', fontWeight: 600, color: '#1e1b4b' }}>{prod.name}</h5>
                    <span style={{ fontSize: '0.7rem', color: '#9ca3af' }}>Stock: {prod.stock} units</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: '#dc2626',
                      backgroundColor: '#fef2f2',
                      padding: '4px 8px',
                      borderRadius: '4px'
                    }}>
                      {prod.salesDrop}
                    </span>
                    <p style={{ fontSize: '0.65rem', color: '#9ca3af', marginTop: '2px' }}>Demand Dropping</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;
