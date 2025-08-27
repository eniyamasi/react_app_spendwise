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
          {investments.map((investment, idx) => {
            const currentValue = investment.currentValue ?? investment.current_value ?? 0;
            const invested = investment.invested ?? investment.invested_amount ?? 0;
            const percentage = totalCurrentValue ? ((currentValue / totalCurrentValue) * 100).toFixed(1) : '0.0';
            const shares = investment.shares ?? investment.units ?? 0;
            const type = investment.type ?? investment.asset_type ?? '';
            const platform = investment.platform ?? investment.broker ?? '';
            const purchaseDate = investment.purchaseDate ?? investment.purchase_date ?? null;
            const change = investment.change ?? investment.change_percent ?? ((currentValue - invested) / (invested || 1) * 100).toFixed(2);
            const changeAmount = investment.changeAmount ?? investment.change_amount ?? (currentValue - invested);
            const isPositive = Number(change) >= 0;
            const id = investment.id ?? investment.symbol ?? idx;

            return (
              <div key={id} style={{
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
                      {investment.symbol ?? investment.name?.[0] ?? '?'}
                    </div>
                    <div>
                      <h4 style={{
                        fontWeight: '600',
                        color: 'var(--text)',
                        margin: '0 0 4px 0',
                        fontSize: '16px'
                      }}>
                        {investment.name ?? investment.symbol ?? 'Unknown'}
                      </h4>
                      <p style={{
                        fontSize: '12px',
                        color: 'var(--text-muted)',
                        margin: 0
                      }}>
                        {type} {platform ? `• ${platform}` : ''}
                      </p>
                    </div>
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)'
                  }}>
                    {shares} {(type === 'Stock' || type === 'ETF') ? 'shares' : 'units'} •
                    Purchased: {purchaseDate ? new Date(purchaseDate).toLocaleDateString() : 'N/A'}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: 'var(--text)',
                    marginBottom: '4px'
                  }}>
                    ₹{Number(currentValue).toLocaleString()}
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
                    {isPositive ? '+' : ''}{change}% ({isPositive ? '+' : ''}₹{Number(changeAmount).toLocaleString()})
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
