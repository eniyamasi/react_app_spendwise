import React from 'react';

export const AIMarketInsights = () => {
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
          margin: 0,
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <span style={{ fontSize: '20px' }}>🧠</span>
          AI Market Insights
        </h3>
      </div>
      <div style={{ padding: '24px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          {/* Market Opportunity */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h4 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#22c55e',
              margin: 0
            }}>
              Market Opportunity
            </h4>
            <p style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              margin: 0,
              lineHeight: '1.5'
            }}>
              International markets are showing strong growth potential. Consider increasing your international exposure from 5% to 15%.
            </p>
          </div>

          {/* Risk Alert */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h4 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#f59e0b',
              margin: 0
            }}>
              Risk Alert
            </h4>
            <p style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              margin: 0,
              lineHeight: '1.5'
            }}>
              Tech sector concentration is high at 40% of your portfolio. Market volatility could impact your returns significantly.
            </p>
          </div>

          {/* Strategy Update */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h4 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: 'var(--primary)',
              margin: 0
            }}>
              Strategy Update
            </h4>
            <p style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              margin: 0,
              lineHeight: '1.5'
            }}>
              Your debt payoff strategy is on track. Maintaining current payments will save you ₹3,200 in interest over the next year.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
