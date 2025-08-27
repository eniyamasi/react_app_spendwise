import React from 'react';

export const DebtStrategy = ({ debtData, totalMonthlyPayments }) => {
  // Sort debts by interest rate for avalanche method
  const sortedDebts = [...debtData].sort((a, b) => b.interestRate - a.interestRate);
  
  // Calculate interest portion of monthly payments
  const monthlyInterest = debtData.reduce((sum, debt) => 
    sum + (debt.remainingBalance * (debt.interestRate / 100) / 12), 0
  );
  
  const monthlyPrincipal = totalMonthlyPayments - monthlyInterest;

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
          Recommended Debt Strategy
        </h3>
      </div>
      <div style={{ padding: '24px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '24px' 
        }}>
          {/* Debt Avalanche Method */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: 'var(--text)',
              margin: 0
            }}>
              Debt Avalanche Method
            </h4>
            <p style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              margin: 0,
              lineHeight: '1.5'
            }}>
              Pay minimums on all debts, then focus extra payments on highest interest rate debt first.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {sortedDebts.map((debt, index) => (
                <div key={debt.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px',
                  background: index === 0 ? 'rgba(239, 68, 68, 0.1)' : 
                             index === 1 ? 'rgba(245, 158, 11, 0.1)' : 'rgba(107, 114, 128, 0.1)',
                  borderRadius: '8px',
                  border: `1px solid ${index === 0 ? 'rgba(239, 68, 68, 0.2)' : 
                                        index === 1 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(107, 114, 128, 0.2)'}`
                }}>
                  <span style={{ 
                    fontWeight: '500', 
                    color: 'var(--text)',
                    fontSize: '14px'
                  }}>
                    {index + 1}. {debt.name} ({debt.interestRate}%)
                  </span>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '500',
                    background: index === 0 ? 'rgba(239, 68, 68, 0.2)' : 
                               index === 1 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(107, 114, 128, 0.2)',
                    border: `1px solid ${index === 0 ? 'rgba(239, 68, 68, 0.3)' : 
                                          index === 1 ? 'rgba(245, 158, 11, 0.3)' : 'rgba(107, 114, 128, 0.3)'}`,
                    color: index === 0 ? '#ef4444' : index === 1 ? '#f59e0b' : 'var(--text-muted)'
                  }}>
                    ₹{(debt.remainingBalance ?? debt.remaining_balance ?? 0).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Budget Impact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: 'var(--text)',
              margin: 0
            }}>
              Monthly Budget Impact
            </h4>
            <p style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              margin: 0,
              lineHeight: '1.5'
            }}>
              Your current debt payments represent a significant portion of your monthly budget.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '12px',
                background: 'var(--input-bg)',
                borderRadius: '8px',
                border: '1px solid var(--nav-border)'
              }}>
                <span style={{ color: 'var(--text)' }}>Total Monthly Payments</span>
                <span style={{ fontWeight: '600', color: 'var(--text)' }}>
                  ₹{(totalMonthlyPayments ?? 0).toLocaleString()}
                </span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '12px',
                background: 'var(--input-bg)',
                borderRadius: '8px',
                border: '1px solid var(--nav-border)'
              }}>
                <span style={{ color: 'var(--text)' }}>Interest Portion</span>
                <span style={{ fontWeight: '600', color: '#ef4444' }}>
                  ₹{(Math.round(monthlyInterest) ?? 0).toLocaleString()}
                </span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '12px',
                background: 'var(--input-bg)',
                borderRadius: '8px',
                border: '1px solid var(--nav-border)'
              }}>
                <span style={{ color: 'var(--text)' }}>Principal Portion</span>
                <span style={{ fontWeight: '600', color: '#22c55e' }}>
                  ₹{(Math.round(monthlyPrincipal) ?? 0).toLocaleString()}
                </span>
              </div>
            </div>
            
            {/* Additional Tips */}
            <div style={{
              padding: '16px',
              background: 'rgba(102, 126, 234, 0.1)',
              borderRadius: '8px',
              border: '1px solid rgba(102, 126, 234, 0.2)'
            }}>
              <h5 style={{
                fontSize: '16px',
                fontWeight: '600',
                color: 'var(--primary)',
                margin: '0 0 8px 0'
              }}>
                💡 Smart Tips
              </h5>
              <ul style={{
                margin: 0,
                paddingLeft: '20px',
                color: 'var(--text)',
                fontSize: '14px',
                lineHeight: '1.5'
              }}>
                <li>Consider debt consolidation for high-interest debts</li>
                <li>Set up automatic payments to avoid late fees</li>
                <li>Use windfalls (bonuses, tax returns) for extra payments</li>
                <li>Negotiate lower interest rates with creditors</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
