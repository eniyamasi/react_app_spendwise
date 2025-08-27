import React from 'react';

export const DebtList = ({ debtData }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High": return { color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)', border: 'rgba(239, 68, 68, 0.2)' };
      case "Medium": return { color: '#f59e0b', background: 'rgba(245, 158, 11, 0.1)', border: 'rgba(245, 158, 11, 0.2)' };
      case "Low": return { color: '#22c55e', background: 'rgba(34, 197, 94, 0.1)', border: 'rgba(34, 197, 94, 0.2)' };
      default: return { color: 'var(--text-muted)', background: 'rgba(107, 114, 128, 0.1)', border: 'rgba(107, 114, 128, 0.2)' };
    }
  };

  const getPayoffProgress = (total, remaining) => {
    return ((total - remaining) / total) * 100;
  };

  const getDaysUntilDue = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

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
          Debt Overview
        </h3>
      </div>
      <div style={{ padding: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {debtData.map((debt) => {
            const progress = getPayoffProgress(debt.totalAmount, debt.remainingBalance);
            const daysUntilDue = getDaysUntilDue(debt.dueDate);
            const priorityStyle = getPriorityColor(debt.priority);
            
            return (
              <div key={debt.id} style={{
                border: '1px solid var(--nav-border)',
                borderRadius: '8px',
                padding: '16px',
                background: 'var(--bg-card)'
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'flex-start',
                  marginBottom: '16px'
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '12px',
                      marginBottom: '4px'
                    }}>
                      <h4 style={{ 
                        fontSize: '18px', 
                        fontWeight: '600', 
                        color: 'var(--text)',
                        margin: 0
                      }}>
                        {debt.name}
                      </h4>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '500',
                        background: 'var(--input-bg)',
                        border: '1px solid var(--nav-border)',
                        color: 'var(--text-muted)'
                      }}>
                        {debt.type}
                      </span>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '500',
                        background: priorityStyle.background,
                        border: `1px solid ${priorityStyle.border}`,
                        color: priorityStyle.color
                      }}>
                        {debt.priority} Priority
                      </span>
                    </div>
                    <p style={{ 
                      fontSize: '14px', 
                      color: 'var(--text-muted)',
                      margin: 0
                    }}>
                      {debt.institution}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ 
                      fontSize: '24px', 
                      fontWeight: 'bold', 
                      color: '#ef4444',
                      margin: '0 0 4px 0'
                    }}>
                      ₹{(debt.remainingBalance ?? debt.remaining_balance ?? 0).toLocaleString()}
                    </p>
                    <p style={{ 
                      fontSize: '14px', 
                      color: 'var(--text-muted)',
                      margin: 0
                    }}>
                      of ₹{(debt.totalAmount ?? debt.total_amount ?? 0).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                  gap: '16px',
                  marginBottom: '16px'
                }}>
                  <div>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '0 0 4px 0' }}>
                      Interest Rate
                    </p>
                    <p style={{ fontWeight: '500', color: '#ef4444', margin: 0 }}>
                      {debt.interestRate}% APR
                    </p>
                  </div>
                  <div>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '0 0 4px 0' }}>
                      Monthly Payment
                    </p>
                    <p style={{ fontWeight: '500', color: 'var(--text)', margin: 0 }}>
                      ₹{debt.monthlyPayment}
                    </p>
                  </div>
                  <div>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '0 0 4px 0' }}>
                      Next Due
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ fontSize: '16px' }}>📅</span>
                      <p style={{ fontWeight: '500', color: 'var(--text)', margin: 0 }}>
                        {new Date(debt.dueDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '0 0 4px 0' }}>
                      Payoff Date
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ fontSize: '16px' }}>⏰</span>
                      <p style={{ fontWeight: '500', color: 'var(--text)', margin: 0 }}>
                        {new Date(debt.payoffDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Payment Status Alert */}
                {daysUntilDue <= 7 && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px',
                    background: 'rgba(245, 158, 11, 0.1)',
                    border: '1px solid rgba(245, 158, 11, 0.2)',
                    borderRadius: '8px',
                    marginBottom: '16px'
                  }}>
                    <span style={{ fontSize: '20px' }}>⚠️</span>
                    <span style={{
                      fontSize: '14px',
                      fontWeight: '500',
                      color: '#f59e0b'
                    }}>
                      Payment due in {daysUntilDue} days
                    </span>
                  </div>
                )}

                <div style={{ marginBottom: '16px' }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '14px',
                    marginBottom: '8px'
                  }}>
                    <span>Payoff Progress</span>
                    <span>{progress.toFixed(1)}%</span>
                  </div>
                  <div style={{
                    width: '100%',
                    height: '8px',
                    background: 'var(--input-bg)',
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${progress}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, var(--primary) 0%, var(--primary-glow) 100%)',
                      borderRadius: '4px',
                      transition: 'width 0.3s ease'
                    }}></div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button style={{
                    padding: '8px 16px',
                    background: 'var(--bg)',
                    border: '1px solid var(--nav-border)',
                    borderRadius: '6px',
                    color: 'var(--text)',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <span style={{ fontSize: '16px' }}>💰</span>
                    Make Payment
                  </button>
                  <button style={{
                    padding: '8px 16px',
                    background: 'var(--bg)',
                    border: '1px solid var(--nav-border)',
                    borderRadius: '6px',
                    color: 'var(--text)',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <span style={{ fontSize: '16px' }}>📉</span>
                    Payment Plan
                  </button>
                  <button style={{
                    padding: '8px 16px',
                    background: 'none',
                    border: 'none',
                    borderRadius: '6px',
                    color: 'var(--text-muted)',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}>
                    Edit Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
