import React from 'react';

const mockStockData = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 185.92, change: 2.45, changePercent: 1.34 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.50, change: -12.30, changePercent: -4.72 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.85, change: 5.67, changePercent: 1.52 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.56, change: 1.23, changePercent: 0.87 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 145.24, change: -0.85, changePercent: -0.58 }
];

export const RealTimeStockPrices = () => {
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
          📈 Stock Prices
        </h3>
      </div>
      <div style={{ padding: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {mockStockData.map((stock) => {
            const isPositive = stock.change >= 0;
            
            return (
              <div key={stock.symbol} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px',
                background: 'var(--input-bg)',
                borderRadius: '8px',
                border: '1px solid var(--nav-border)'
              }}>
                <div>
                  <div style={{
                    fontWeight: '600',
                    color: 'var(--text)',
                    marginBottom: '4px'
                  }}>
                    {stock.symbol}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)'
                  }}>
                    {stock.name}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    fontWeight: '600',
                    color: 'var(--text)',
                    marginBottom: '4px'
                  }}>
                    ${stock.price}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: isPositive ? '#22c55e' : '#ef4444',
                    fontWeight: '500'
                  }}>
                    {isPositive ? '+' : ''}{stock.change} ({isPositive ? '+' : ''}{stock.changePercent}%)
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
