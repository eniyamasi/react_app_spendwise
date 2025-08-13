import React from 'react';

export const PortfolioBreakdown = ({ investments, totalCurrentValue }) => {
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
          Portfolio Breakdown
        </h3>
      </div>
      <div style={{ padding: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {investments.map((investment) => {
            const percentage = ((investment.currentValue / totalCurrentValue) * 100).toFixed(1);
            const isPositive = investment.change >= 0;
            
            return (
              <div key={investment.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px',
                background: 'var(--input-bg)',
                borderRadius: '8px',
                border: '1px solid var(--nav-border)'
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '8px'
                  }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      background: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '16px',
                      fontWeight: 'bold'
                    }}>
                      {investment.symbol}
                    </div>
                    <div>
                      <h4 style={{
                        fontWeight: '600',
                        color: 'var(--text)',
                        margin: '0 0 4px 0',
                        fontSize: '16px'
                      }}>
                        {investment.name}
                      </h4>
                      <p style={{
                        fontSize: '12px',
                        color: 'var(--text-muted)',
                        margin: 0
                      }}>
                        {investment.type} • {investment.platform}
                      </p>
                    </div>
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)'
                  }}>
                    {investment.shares} {investment.type === 'Stock' || investment.type === 'ETF' ? 'shares' : 'units'} • 
                    Purchased: {new Date(investment.purchaseDate).toLocaleDateString()}
                  </div>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: 'var(--text)',
                    marginBottom: '4px'
                  }}>
                    ₹{investment.currentValue.toLocaleString()}
                  </div>
                  <div style={{
                    fontSize: '14px',
                    color: 'var(--text-muted)',
                    marginBottom: '4px'
                  }}>
                    {percentage}% of portfolio
                  </div>
                  <div style={{
                    fontSize: '14px',
                    color: isPositive ? '#22c55e' : '#ef4444',
                    fontWeight: '500'
                  }}>
                    {isPositive ? '+' : ''}{investment.change}% ({isPositive ? '+' : ''}₹{investment.changeAmount.toLocaleString()})
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
