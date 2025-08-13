import React from 'react';

export const PortfolioSummary = ({ totalInvested, totalCurrentValue, totalChange, totalChangePercent }) => {
  const isPositive = totalChange >= 0;
  
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '24px'
    }}>
      {/* Total Invested */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: '12px',
        padding: '24px',
        border: '1px solid var(--nav-border)',
        boxShadow: 'var(--shadow)',
        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)',
        borderColor: 'rgba(59, 130, 246, 0.2)'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '16px' 
        }}>
          <h3 style={{ 
            fontSize: '14px', 
            fontWeight: '500', 
            color: 'var(--text)',
            margin: 0
          }}>
            Total Invested
          </h3>
          <span style={{ fontSize: '16px' }}>💰</span>
        </div>
        <div style={{ 
          fontSize: '24px', 
          fontWeight: 'bold', 
          color: 'var(--text)',
          marginBottom: '8px'
        }}>
          ₹{totalInvested.toLocaleString()}
        </div>
        <p style={{ 
          fontSize: '12px', 
          color: 'var(--text-muted)',
          margin: 0
        }}>
          Total amount invested
        </p>
      </div>

      {/* Current Value */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: '12px',
        padding: '24px',
        border: '1px solid var(--nav-border)',
        boxShadow: 'var(--shadow)',
        background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(34, 197, 94, 0.05) 100%)',
        borderColor: 'rgba(34, 197, 94, 0.2)'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '16px' 
        }}>
          <h3 style={{ 
            fontSize: '14px', 
            fontWeight: '500', 
            color: 'var(--text)',
            margin: 0
          }}>
            Current Value
          </h3>
          <span style={{ fontSize: '16px' }}>📈</span>
        </div>
        <div style={{ 
          fontSize: '24px', 
          fontWeight: 'bold', 
          color: 'var(--text)',
          marginBottom: '8px'
        }}>
          ₹{totalCurrentValue.toLocaleString()}
        </div>
        <p style={{ 
          fontSize: '12px', 
          color: 'var(--text-muted)',
          margin: 0
        }}>
          Current portfolio value
        </p>
      </div>

      {/* Total Change */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: '12px',
        padding: '24px',
        border: '1px solid var(--nav-border)',
        boxShadow: 'var(--shadow)',
        background: `linear-gradient(135deg, ${isPositive ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)'} 0%, ${isPositive ? 'rgba(34, 197, 94, 0.05)' : 'rgba(239, 68, 68, 0.05)'} 100%)`,
        borderColor: isPositive ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '16px' 
        }}>
          <h3 style={{ 
            fontSize: '14px', 
            fontWeight: '500', 
            color: 'var(--text)',
            margin: 0
          }}>
            Total Change
          </h3>
          <span style={{ fontSize: '16px' }}>{isPositive ? '📈' : '📉'}</span>
        </div>
        <div style={{ 
          fontSize: '24px', 
          fontWeight: 'bold', 
          color: isPositive ? '#22c55e' : '#ef4444',
          marginBottom: '8px'
        }}>
          {isPositive ? '+' : ''}₹{totalChange.toLocaleString()}
        </div>
        <p style={{ 
          fontSize: '12px', 
          color: isPositive ? '#22c55e' : '#ef4444',
          margin: 0
        }}>
          {isPositive ? '+' : ''}{totalChangePercent.toFixed(2)}% return
        </p>
      </div>
    </div>
  );
};
