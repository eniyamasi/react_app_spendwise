import React from 'react';

export const FinancialHealthScore = ({ score, improvements }) => {
  const getHealthScoreColor = (score) => {
    if (score >= 80) return '#22c55e';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "good": return <span style={{ fontSize: '16px', color: '#22c55e' }}>✅</span>;
      case "needs_improvement": return <span style={{ fontSize: '16px', color: '#f59e0b' }}>⚠️</span>;
      default: return <span style={{ fontSize: '16px', color: '#ef4444' }}>❌</span>;
    }
  };

  return (
    <div style={{
      background: 'var(--bg-card)',
      borderRadius: '12px',
      border: '1px solid var(--nav-border)',
      boxShadow: 'var(--shadow)',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(102, 126, 234, 0.05) 100%)',
      borderColor: 'rgba(102, 126, 234, 0.2)'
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
          <span style={{ fontSize: '20px' }}>🎯</span>
          Financial Health Score
        </h3>
      </div>
      <div style={{ padding: '24px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '24px'
        }}>
          <div>
            <div style={{
              fontSize: '36px',
              fontWeight: 'bold',
              color: getHealthScoreColor(score),
              marginBottom: '4px'
            }}>
              {score}/100
            </div>
            <p style={{
              color: 'var(--text-muted)',
              margin: 0,
              fontSize: '14px'
            }}>
              Above Average
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              margin: '0 0 4px 0'
            }}>
              Next milestone
            </p>
            <p style={{
              fontWeight: '600',
              color: 'var(--text)',
              margin: 0
            }}>
              80+ (Excellent)
            </p>
          </div>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px'
        }}>
          {improvements.map((item, index) => (
            <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                {getStatusIcon(item.status)}
                <span style={{
                  fontSize: '14px',
                  fontWeight: '500',
                  color: 'var(--text)'
                }}>
                  {item.metric}
                </span>
              </div>
              <div>
                <p style={{
                  fontSize: '14px',
                  color: 'var(--text-muted)',
                  margin: '0 0 4px 0'
                }}>
                  Current: {item.current}
                </p>
                <p style={{
                  fontSize: '14px',
                  color: '#22c55e',
                  margin: 0
                }}>
                  Target: {item.target}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
