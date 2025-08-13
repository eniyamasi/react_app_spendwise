import React from 'react';

export const PortfolioPerformance = () => {
  // Mock performance data for the last 12 months
  const performanceData = [
    { month: 'Jan', value: 1000000, change: 0 },
    { month: 'Feb', value: 1050000, change: 5.0 },
    { month: 'Mar', value: 1020000, change: -2.9 },
    { month: 'Apr', value: 1080000, change: 5.9 },
    { month: 'May', value: 1120000, change: 3.7 },
    { month: 'Jun', value: 1090000, change: -2.7 },
    { month: 'Jul', value: 1150000, change: 5.5 },
    { month: 'Aug', value: 1180000, change: 2.6 },
    { month: 'Sep', value: 1210000, change: 2.5 },
    { month: 'Oct', value: 1190000, change: -1.7 },
    { month: 'Nov', value: 1240000, change: 4.2 },
    { month: 'Dec', value: 1315000, change: 6.0 }
  ];

  const maxValue = Math.max(...performanceData.map(d => d.value));
  const minValue = Math.min(...performanceData.map(d => d.value));
  const range = maxValue - minValue;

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
          Portfolio Performance (12 Months)
        </h3>
      </div>
      <div style={{ padding: '24px' }}>
        {/* Simple Bar Chart */}
        <div style={{
          display: 'flex',
          alignItems: 'end',
          justifyContent: 'space-between',
          height: '200px',
          gap: '8px',
          marginBottom: '24px'
        }}>
          {performanceData.map((data, index) => {
            const height = ((data.value - minValue) / range) * 150 + 20;
            const isPositive = data.change >= 0;
            
            return (
              <div key={index} style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                flex: 1
              }}>
                <div style={{
                  width: '100%',
                  height: `${height}px`,
                  background: `linear-gradient(to top, ${isPositive ? '#22c55e' : '#ef4444'}, ${isPositive ? 'rgba(34, 197, 94, 0.7)' : 'rgba(239, 68, 68, 0.7)'})`,
                  borderRadius: '4px 4px 0 0',
                  minHeight: '20px'
                }}></div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  textAlign: 'center'
                }}>
                  {data.month}
                </div>
                <div style={{
                  fontSize: '10px',
                  color: isPositive ? '#22c55e' : '#ef4444',
                  fontWeight: '500',
                  textAlign: 'center'
                }}>
                  {isPositive ? '+' : ''}{data.change}%
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Performance Summary */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px'
        }}>
          <div style={{
            padding: '16px',
            background: 'var(--input-bg)',
            borderRadius: '8px',
            border: '1px solid var(--nav-border)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#22c55e',
              marginBottom: '4px'
            }}>
              +31.5%
            </div>
            <div style={{
              fontSize: '12px',
              color: 'var(--text-muted)'
            }}>
              Total Return
            </div>
          </div>
          
          <div style={{
            padding: '16px',
            background: 'var(--input-bg)',
            borderRadius: '8px',
            border: '1px solid var(--nav-border)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: 'var(--text)',
              marginBottom: '4px'
            }}>
              ₹3.15M
            </div>
            <div style={{
              fontSize: '12px',
              color: 'var(--text-muted)'
            }}>
              Total Gain
            </div>
          </div>
          
          <div style={{
            padding: '16px',
            background: 'var(--input-bg)',
            borderRadius: '8px',
            border: '1px solid var(--nav-border)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: 'var(--text)',
              marginBottom: '4px'
            }}>
              2.3%
            </div>
            <div style={{
              fontSize: '12px',
              color: 'var(--text-muted)'
            }}>
              Monthly Avg
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
