import React from 'react';

const mockCryptoData = [
  { symbol: 'BTC', name: 'Bitcoin', price: 43250.75, change: 1250.50, changePercent: 2.98 },
  { symbol: 'ETH', name: 'Ethereum', price: 2650.25, change: -45.75, changePercent: -1.70 },
  { symbol: 'ADA', name: 'Cardano', price: 0.485, change: 0.025, changePercent: 5.43 },
  { symbol: 'DOT', name: 'Polkadot', price: 7.85, change: 0.15, changePercent: 1.95 },
  { symbol: 'LINK', name: 'Chainlink', price: 15.20, change: -0.80, changePercent: -5.00 }
];

export const RealTimeCryptoPrices = () => {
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
          🪙 Crypto Prices
        </h3>
      </div>
      <div style={{ padding: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {mockCryptoData.map((crypto) => {
            const isPositive = crypto.change >= 0;
            
            return (
              <div key={crypto.symbol} style={{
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
                    {crypto.symbol}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)'
                  }}>
                    {crypto.name}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    fontWeight: '600',
                    color: 'var(--text)',
                    marginBottom: '4px'
                  }}>
                    ${crypto.price.toLocaleString()}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: isPositive ? '#22c55e' : '#ef4444',
                    fontWeight: '500'
                  }}>
                    {isPositive ? '+' : ''}{crypto.change.toLocaleString()} ({isPositive ? '+' : ''}{crypto.changePercent}%)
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
