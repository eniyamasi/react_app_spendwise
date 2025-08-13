import React from 'react';

export const AIRecommendations = ({ suggestions }) => {
  const getSuggestionIcon = (type) => {
    switch (type) {
      case "urgent": return <span style={{ fontSize: '20px', color: '#ef4444' }}>⚠️</span>;
      case "opportunity": return <span style={{ fontSize: '20px', color: '#22c55e' }}>📈</span>;
      case "strategy": return <span style={{ fontSize: '20px', color: 'var(--primary)' }}>🎯</span>;
      case "optimization": return <span style={{ fontSize: '20px', color: '#f59e0b' }}>⚡</span>;
      default: return <span style={{ fontSize: '20px', color: 'var(--text-muted)' }}>💡</span>;
    }
  };

  const getSuggestionColor = (type) => {
    switch (type) {
      case "urgent": return { background: 'rgba(239, 68, 68, 0.05)', border: 'rgba(239, 68, 68, 0.2)' };
      case "opportunity": return { background: 'rgba(34, 197, 94, 0.05)', border: 'rgba(34, 197, 94, 0.2)' };
      case "strategy": return { background: 'rgba(102, 126, 234, 0.05)', border: 'rgba(102, 126, 234, 0.2)' };
      case "optimization": return { background: 'rgba(245, 158, 11, 0.05)', border: 'rgba(245, 158, 11, 0.2)' };
      default: return { background: 'var(--bg-card)', border: 'var(--nav-border)' };
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case "High": return { background: '#ef4444', color: 'white' };
      case "Medium": return { background: '#f59e0b', color: 'white' };
      case "Low": return { background: 'var(--text-muted)', color: 'white' };
      default: return { background: 'var(--input-bg)', color: 'var(--text)' };
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <h2 style={{
        fontSize: '24px',
        fontWeight: 'bold',
        color: 'var(--text)',
        margin: 0
      }}>
        Personalized Recommendations
      </h2>
      
      {suggestions.map((suggestion) => {
        const suggestionStyle = getSuggestionColor(suggestion.type);
        const impactStyle = getImpactColor(suggestion.impact);
        
        return (
          <div key={suggestion.id} style={{
            background: 'var(--bg-card)',
            borderRadius: '12px',
            border: `1px solid ${suggestionStyle.border}`,
            boxShadow: 'var(--shadow)',
            overflow: 'hidden',
            background: suggestionStyle.background
          }}>
            <div style={{ 
              padding: '24px 24px 16px 24px',
              borderBottom: '1px solid var(--nav-border)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  {getSuggestionIcon(suggestion.type)}
                  <div>
                    <h3 style={{
                      fontSize: '18px',
                      fontWeight: '600',
                      color: 'var(--text)',
                      margin: '0 0 8px 0'
                    }}>
                      {suggestion.title}
                    </h3>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '500',
                        background: 'var(--input-bg)',
                        border: '1px solid var(--nav-border)',
                        color: 'var(--text-muted)'
                      }}>
                        {suggestion.category}
                      </span>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '500',
                        background: impactStyle.background,
                        color: impactStyle.color
                      }}>
                        {suggestion.impact} Impact
                      </span>
                    </div>
                  </div>
                </div>
                {suggestion.actionable && (
                  <button style={{
                    padding: '8px 16px',
                    background: 'linear-gradient(90deg, var(--button-primary) 0%, var(--button-primary-hover) 100%)',
                    color: 'var(--button-text)',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}>
                    Take Action
                  </button>
                )}
              </div>
            </div>
            <div style={{ padding: '0 24px 24px 24px' }}>
              <p style={{
                color: 'var(--text-muted)',
                margin: '0 0 16px 0',
                lineHeight: '1.5'
              }}>
                {suggestion.description}
              </p>
              
              {(suggestion.savingsAmount || suggestion.timeframe) && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '24px',
                  fontSize: '14px'
                }}>
                  {suggestion.savingsAmount && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <span style={{ fontSize: '16px', color: '#22c55e' }}>💰</span>
                      <span style={{
                        fontWeight: '500',
                        color: '#22c55e'
                      }}>
                        Save ₹{suggestion.savingsAmount.toLocaleString()}
                      </span>
                    </div>
                  )}
                  {suggestion.timeframe && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <span style={{ fontSize: '16px', color: 'var(--primary)' }}>📅</span>
                      <span style={{
                        fontWeight: '500',
                        color: 'var(--text)'
                      }}>
                        {suggestion.timeframe}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
