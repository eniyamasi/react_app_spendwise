import React from 'react';

export const DebtSummary = ({ totalDebt, totalMonthlyPayments, highPriorityCount, avgInterestRate }) => {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '24px'
    }}>
      {/* Total Debt */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: '12px',
        padding: '24px',
        border: '1px solid var(--nav-border)',
        boxShadow: 'var(--shadow)',
        background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(239, 68, 68, 0.05) 100%)',
        borderColor: 'rgba(239, 68, 68, 0.2)'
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
            Total Debt
          </h3>
          <span style={{ fontSize: '16px' }}>💳</span>
        </div>
        <div style={{ 
          fontSize: '24px', 
          fontWeight: 'bold', 
          color: '#ef4444',
          marginBottom: '8px'
        }}>
          ₹{totalDebt.toLocaleString()}
        </div>
      </div>

      {/* Monthly Payments */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: '12px',
        padding: '24px',
        border: '1px solid var(--nav-border)',
        boxShadow: 'var(--shadow)',
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(102, 126, 234, 0.05) 100%)',
        borderColor: 'rgba(102, 126, 234, 0.2)'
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
            Monthly Payments
          </h3>
          <span style={{ fontSize: '16px' }}>💰</span>
        </div>
        <div style={{ 
          fontSize: '24px', 
          fontWeight: 'bold', 
          color: 'var(--text)',
          marginBottom: '8px'
        }}>
          ₹{totalMonthlyPayments.toLocaleString()}
        </div>
      </div>

      {/* High Priority */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: '12px',
        padding: '24px',
        border: '1px solid var(--nav-border)',
        boxShadow: 'var(--shadow)',
        background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(245, 158, 11, 0.05) 100%)',
        borderColor: 'rgba(245, 158, 11, 0.2)'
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
            High Priority
          </h3>
          <span style={{ fontSize: '16px' }}>⚠️</span>
        </div>
        <div style={{ 
          fontSize: '24px', 
          fontWeight: 'bold', 
          color: '#f59e0b',
          marginBottom: '8px'
        }}>
          {highPriorityCount}
        </div>
        <p style={{ 
          fontSize: '12px', 
          color: 'var(--text-muted)',
          margin: 0
        }}>
          debts need attention
        </p>
      </div>

      {/* Average Interest Rate */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: '12px',
        padding: '24px',
        border: '1px solid var(--nav-border)',
        boxShadow: 'var(--shadow)',
        background: 'linear-gradient(135deg, rgba(107, 114, 128, 0.1) 0%, rgba(107, 114, 128, 0.05) 100%)',
        borderColor: 'rgba(107, 114, 128, 0.2)'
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
            Avg Interest Rate
          </h3>
          <span style={{ fontSize: '16px' }}>📊</span>
        </div>
        <div style={{ 
          fontSize: '24px', 
          fontWeight: 'bold', 
          color: 'var(--text)',
          marginBottom: '8px'
        }}>
          {avgInterestRate.toFixed(1)}%
        </div>
      </div>
    </div>
  );
};
