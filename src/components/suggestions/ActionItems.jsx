import React from 'react';

export const ActionItems = () => {
  return (
    <div style={{
      background: 'var(--bg-card)',
      borderRadius: '12px',
      border: '1px solid var(--nav-border)',
      boxShadow: 'var(--shadow)',
      overflow: 'hidden'
    }}>
      <div style={{ 
        padding: '24px 24px 16px 24px',
        borderBottom: '1px solid var(--nav-border)'
      }}>
        <h3 style={{ 
          fontSize: '18px', 
          fontWeight: '600', 
          color: 'var(--text)',
          margin: 0
        }}>
          This Week's Action Items
        </h3>
      </div>
      <div style={{ padding: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Priority Alert */}
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px',
            padding: '16px',
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '8px'
          }}>
            <span style={{ fontSize: '20px', color: '#f59e0b', marginTop: '2px' }}>⚠️</span>
            <div style={{ color: 'var(--text)' }}>
              <strong>Priority:</strong> Pay an extra ₹200 towards your credit card debt this month to save on interest charges.
            </div>
          </div>
          
          {/* Action Buttons */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px'
          }}>
            <button style={{
              height: '64px',
              background: 'var(--bg)',
              border: '1px solid var(--nav-border)',
              borderRadius: '8px',
              color: 'var(--text)',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <span style={{ fontSize: '20px' }}>💰</span>
              <span>Schedule Extra Payment</span>
            </button>
            <button style={{
              height: '64px',
              background: 'var(--bg)',
              border: '1px solid var(--nav-border)',
              borderRadius: '8px',
              color: 'var(--text)',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <span style={{ fontSize: '20px' }}>📈</span>
              <span>Review Portfolio Balance</span>
            </button>
            <button style={{
              height: '64px',
              background: 'var(--bg)',
              border: '1px solid var(--nav-border)',
              borderRadius: '8px',
              color: 'var(--text)',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <span style={{ fontSize: '20px' }}>🎯</span>
              <span>Set Savings Goal</span>
            </button>
            <button style={{
              height: '64px',
              background: 'var(--bg)',
              border: '1px solid var(--nav-border)',
              borderRadius: '8px',
              color: 'var(--text)',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <span style={{ fontSize: '20px' }}>✅</span>
              <span>Track Progress</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
