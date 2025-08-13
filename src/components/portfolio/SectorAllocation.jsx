import React from 'react';

export const SectorAllocation = () => {
  const sectorData = [
    { name: 'Technology', percentage: 35, value: 4600000, risk: 'Medium' },
    { name: 'Financial', percentage: 25, value: 3287500, risk: 'Low' },
    { name: 'Healthcare', percentage: 20, value: 2630000, risk: 'Medium' },
    { name: 'Consumer', percentage: 15, value: 1972500, risk: 'High' },
    { name: 'Energy', percentage: 5, value: 657500, risk: 'High' }
  ];

  const riskMetrics = [
    { metric: 'Beta', value: '1.15', description: 'Slightly more volatile than market' },
    { metric: 'Sharpe Ratio', value: '1.8', description: 'Good risk-adjusted returns' },
    { metric: 'Max Drawdown', value: '-12.5%', description: 'Worst historical decline' },
    { metric: 'Volatility', value: '18.2%', description: 'Annualized standard deviation' }
  ];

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
          Sector Allocation & Risk Metrics
        </h3>
      </div>
      <div style={{ padding: '24px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '24px' 
        }}>
          {/* Sector Breakdown */}
          <div>
            <h4 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: 'var(--text)',
              margin: '0 0 16px 0'
            }}>
              Sector Breakdown
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {sectorData.map((sector, index) => (
                <div key={index} style={{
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
                      fontWeight: '500',
                      color: 'var(--text)',
                      marginBottom: '4px'
                    }}>
                      {sector.name}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: 'var(--text-muted)'
                    }}>
                      ₹{sector.value.toLocaleString()}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      fontWeight: '600',
                      color: 'var(--text)',
                      marginBottom: '4px'
                    }}>
                      {sector.percentage}%
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: sector.risk === 'Low' ? '#22c55e' : sector.risk === 'Medium' ? '#f59e0b' : '#ef4444',
                      fontWeight: '500'
                    }}>
                      {sector.risk} Risk
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Metrics */}
          <div>
            <h4 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: 'var(--text)',
              margin: '0 0 16px 0'
            }}>
              Risk Metrics
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {riskMetrics.map((metric, index) => (
                <div key={index} style={{
                  padding: '12px',
                  background: 'var(--input-bg)',
                  borderRadius: '8px',
                  border: '1px solid var(--nav-border)'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '4px'
                  }}>
                    <span style={{
                      fontSize: '14px',
                      fontWeight: '500',
                      color: 'var(--text)'
                    }}>
                      {metric.metric}
                    </span>
                    <span style={{
                      fontSize: '16px',
                      fontWeight: '600',
                      color: 'var(--primary)'
                    }}>
                      {metric.value}
                    </span>
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)'
                  }}>
                    {metric.description}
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
