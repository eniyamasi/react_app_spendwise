import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

const OnboardingPage = () => {
  // Symbol maps
  const cryptoSymbolMap = {
    Bitcoin: 'BTC',
    Ethereum: 'ETH',
    Solana: 'SOL',
    Polygon: 'MATIC',
    Dogecoin: 'DOGE',
  };
  const stockSymbolMap = {
    Apple: 'AAPL',
    Tesla: 'TSLA',
    Amazon: 'AMZN',
    Google: 'GOOGL',
    Microsoft: 'MSFT',
  };
  // Helper to fetch crypto price from CoinGecko
  const fetchCryptoPrice = async (name) => {
    const map = {
      Bitcoin: 'bitcoin',
      Ethereum: 'ethereum',
      Solana: 'solana',
      Polygon: 'matic-network',
      Dogecoin: 'dogecoin',
    };
    const id = map[name];
    if (!id) return null;
    try {
      const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=inr`);
      const data = await res.json();
      return data[id]?.inr || null;
    } catch {
      return null;
    }
  };

  // Helper to fetch stock price from Yahoo Finance (unofficial API)
  const fetchStockPrice = async (name) => {
    const symbolMap = {
      Apple: 'AAPL',
      Tesla: 'TSLA',
      Amazon: 'AMZN',
      Google: 'GOOGL',
      Microsoft: 'MSFT',
    };
    const symbol = symbolMap[name];
    if (!symbol) return null;
    try {
      const res = await fetch(`https://query1.finance.yahoo.com/v7/finance/quote?symbols=${symbol}`);
      const data = await res.json();
      return data.quoteResponse?.result?.[0]?.regularMarketPrice || null;
    } catch {
      return null;
    }
  };
  const cryptoOptions = ['Bitcoin', 'Ethereum', 'Solana', 'Polygon', 'Dogecoin'];
  const stockOptions = ['Apple', 'Tesla', 'Amazon', 'Google', 'Microsoft'];
  const assetTypeOptions = ['Cryptocurrency', 'Stock', 'ETF', 'Mutual Fund', 'Bond'];
  const lenderOptions = ['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank', 'Other'];
  const platformOptions = ['Coinbase', 'Binance', 'Zerodha', 'Groww', 'Upstox', 'Other'];
  const [debts, setDebts] = useState([{ loan_type: '', lender_name: '', principal_amount: '', remaining_amount: '', interest_rate: '', emi_amount: '', due_date: '', monthly_payment: '', priority_level: 'medium' }]);
  const [investments, setInvestments] = useState([{ asset_type: '', asset_name: '', amount_invested: '', current_value: '', investment_date: '', platform: '', symbol: '', shares: '', purchase_price: '' }]);
  const [profile, setProfile] = useState({ risk_tolerance: 50, investment_horizon: 'medium', monthly_budget: '', financial_goals: [], onboarding_completed: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Get current user
  const getUserId = async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data?.user) return null;
    return data.user.id;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const user_id = await getUserId();
    if (!user_id) {
      setError('User not found. Please login again.');
      setLoading(false);
      return;
    }
    // Insert debts
    for (const debt of debts) {
      const { error: debtError } = await supabase.from('debts').insert({ ...debt, user_id });
      if (debtError) {
        setError(debtError.message);
        setLoading(false);
        return;
      }
    }
    // Insert investments
    for (const investment of investments) {
      const { error: investError } = await supabase.from('investments').insert({ ...investment, user_id });
      if (investError) {
        setError(investError.message);
        setLoading(false);
        return;
      }
    }
  // Insert user profile
  const safeGoals = Array.isArray(profile.financial_goals) && profile.financial_goals.length > 0 ? profile.financial_goals : [];
  const { error: profileError } = await supabase.from('user_profiles').insert({ ...profile, financial_goals: safeGoals, user_id, onboarding_completed: true });
    if (profileError) {
      setError(profileError.message);
      setLoading(false);
      return;
    }
    setLoading(false);
    navigate('/home');
  };

  // Add/remove debt/investment rows
  const addDebt = () => setDebts([...debts, { loan_type: '', lender_name: '', principal_amount: '', remaining_amount: '', interest_rate: '', emi_amount: '', due_date: '', monthly_payment: '', priority_level: 'medium' }]);
  const removeDebt = (idx) => setDebts(debts.filter((_, i) => i !== idx));
  const addInvestment = () => setInvestments([...investments, { asset_type: '', asset_name: '', amount_invested: '', current_value: '', investment_date: '', platform: '', symbol: '', shares: '', purchase_price: '' }]);
  const removeInvestment = (idx) => setInvestments(investments.filter((_, i) => i !== idx));

  return (
    <div style={{ maxWidth: 900, margin: '40px auto', padding: 32, background: 'var(--bg-card)', borderRadius: 24, boxShadow: 'var(--shadow)' }}>
      <h2 style={{ color: 'var(--primary)', textAlign: 'center', marginBottom: 32, fontWeight: 700, fontSize: 32 }}>Onboarding: Enter Your Financial Details</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div style={{ background: 'var(--gradient-bg)', borderRadius: 16, padding: 24, boxShadow: 'var(--shadow)', marginBottom: 16 }}>
          <h3 style={{ color: 'var(--button-text)', marginBottom: 16 }}>Debts</h3>
          {debts.map((debt, idx) => (
            <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24, background: 'rgba(255,255,255,0.08)', borderRadius: 12, padding: 16 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <label>What type of loan do you have?</label>
                <select value={debt.loan_type} onChange={e => { const d = [...debts]; d[idx].loan_type = e.target.value; setDebts(d); }} required>
                  <option value="">Select loan type</option>
                  <option value="Home Loan">Home Loan</option>
                  <option value="Car Loan">Car Loan</option>
                  <option value="Student Loan">Student Loan</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Personal Loan">Personal Loan</option>
                  <option value="Other">Other</option>
                </select>
                <label>Who is your lender?</label>
                <select value={debt.lender_name} onChange={e => { const d = [...debts]; d[idx].lender_name = e.target.value; setDebts(d); }} required>
                  <option value="">Select lender</option>
                  {lenderOptions.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
                <label>Principal Amount (₹)</label>
                <input type="number" placeholder="Principal Amount" value={debt.principal_amount} onChange={e => { const d = [...debts]; d[idx].principal_amount = e.target.value; setDebts(d); }} required />
                <label>Remaining Amount (₹)</label>
                <input type="number" placeholder="Remaining Amount" value={debt.remaining_amount} onChange={e => { const d = [...debts]; d[idx].remaining_amount = e.target.value; setDebts(d); }} required />
                <label>Interest Rate (%)</label>
                <input type="number" step="0.01" placeholder="Interest Rate (%)" value={debt.interest_rate} onChange={e => { const d = [...debts]; d[idx].interest_rate = e.target.value; setDebts(d); }} required />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <label>EMI Amount (₹)</label>
                <input type="number" placeholder="EMI Amount" value={debt.emi_amount} onChange={e => { const d = [...debts]; d[idx].emi_amount = e.target.value; setDebts(d); }} required />
                <label>Due Date</label>
                <input type="date" placeholder="Due Date" value={debt.due_date} onChange={e => { const d = [...debts]; d[idx].due_date = e.target.value; setDebts(d); }} required />
                <label>Monthly Payment (₹)</label>
                <input type="number" placeholder="Monthly Payment" value={debt.monthly_payment} onChange={e => { const d = [...debts]; d[idx].monthly_payment = e.target.value; setDebts(d); }} />
                <label>Priority Level</label>
                <select value={debt.priority_level} onChange={e => { const d = [...debts]; d[idx].priority_level = e.target.value; setDebts(d); }}>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                {debts.length > 1 && <button type="button" onClick={() => removeDebt(idx)} style={{ marginTop: 8, background: 'var(--primary)', color: 'white', border: 'none', borderRadius: 6, padding: '6px 12px', cursor: 'pointer' }}>Remove</button>}
              </div>
            </div>
          ))}
          <button type="button" onClick={addDebt} style={{ background: 'var(--button-primary)', color: 'white', border: 'none', borderRadius: 8, padding: '10px 18px', fontWeight: 600, cursor: 'pointer', marginTop: 8 }}>Add Another Debt</button>
        </div>
        <div style={{ background: 'var(--bg)', borderRadius: 16, padding: 24, boxShadow: 'var(--shadow)', marginBottom: 16 }}>
          <h3 style={{ color: 'var(--primary)', marginBottom: 16 }}>Investments</h3>
          {investments.map((investment, idx) => (
            <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24, background: 'rgba(102,126,234,0.08)', borderRadius: 12, padding: 16 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <label>What type of asset did you invest in?</label>
                <select value={investment.asset_type} onChange={e => { const inv = [...investments]; inv[idx].asset_type = e.target.value; setInvestments(inv); }} required>
                  <option value="">Select asset type</option>
                  {assetTypeOptions.map(type => <option key={type} value={type}>{type}</option>)}
                </select>
                <label>Asset Name</label>
                <input
                  type="text"
                  list={`asset-names-${idx}`}
                  placeholder="Asset Name"
                  value={investment.asset_name}
                  onChange={async e => {
                    const inv = [...investments];
                    inv[idx].asset_name = e.target.value;
                    // Autofill symbol for crypto
                    if (inv[idx].asset_type === 'Cryptocurrency') {
                      inv[idx].symbol = cryptoSymbolMap[e.target.value] || '';
                      const price = await fetchCryptoPrice(e.target.value);
                      if (price) inv[idx].current_value = price;
                    }
                    // Autofill symbol for stock
                    if (inv[idx].asset_type === 'Stock') {
                      inv[idx].symbol = stockSymbolMap[e.target.value] || '';
                      const price = await fetchStockPrice(e.target.value);
                      if (price) inv[idx].current_value = price;
                    }
                    setInvestments(inv);
                  }}
                  required
                />
                <datalist id={`asset-names-${idx}`}>
                  {investment.asset_type === 'Cryptocurrency' && cryptoOptions.map(c => <option key={c} value={c} />)}
                  {investment.asset_type === 'Stock' && stockOptions.map(s => <option key={s} value={s} />)}
                </datalist>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>
                  {investment.asset_type === 'Cryptocurrency' && 'Popular: Bitcoin, Ethereum, Solana, Polygon, Dogecoin'}
                  {investment.asset_type === 'Stock' && 'Popular: Apple, Tesla, Amazon, Google, Microsoft'}
                </div>
                <label>Amount Invested (₹)</label>
                <input type="number" placeholder="Amount Invested" value={investment.amount_invested} onChange={e => { const inv = [...investments]; inv[idx].amount_invested = e.target.value; setInvestments(inv); }} required />
                <label>Current Value (₹)</label>
                <input type="number" placeholder="Current Value" value={investment.current_value} onChange={e => { const inv = [...investments]; inv[idx].current_value = e.target.value; setInvestments(inv); }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <label>Investment Date</label>
                <input type="date" placeholder="Investment Date" value={investment.investment_date} onChange={e => { const inv = [...investments]; inv[idx].investment_date = e.target.value; setInvestments(inv); }} required />
                <label>Platform</label>
                <select value={investment.platform} onChange={e => { const inv = [...investments]; inv[idx].platform = e.target.value; setInvestments(inv); }} required>
                  <option value="">Select platform</option>
                  {platformOptions.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                <label>Symbol</label>
                <input type="text" placeholder="Symbol" value={investment.symbol} onChange={e => { const inv = [...investments]; inv[idx].symbol = e.target.value; setInvestments(inv); }} />
                <label>Shares</label>
                <input type="number" placeholder="Shares" value={investment.shares} onChange={e => { const inv = [...investments]; inv[idx].shares = e.target.value; setInvestments(inv); }} />
                <label>Purchase Price (₹)</label>
                <input type="number" placeholder="Purchase Price" value={investment.purchase_price} onChange={e => { const inv = [...investments]; inv[idx].purchase_price = e.target.value; setInvestments(inv); }} />
                {investments.length > 1 && <button type="button" onClick={() => removeInvestment(idx)} style={{ marginTop: 8, background: 'var(--primary)', color: 'white', border: 'none', borderRadius: 6, padding: '6px 12px', cursor: 'pointer' }}>Remove</button>}
              </div>
            </div>
          ))}
          <button type="button" onClick={addInvestment} style={{ background: 'var(--button-primary)', color: 'white', border: 'none', borderRadius: 8, padding: '10px 18px', fontWeight: 600, cursor: 'pointer', marginTop: 8 }}>Add Another Investment</button>
        </div>
        <div style={{ background: 'var(--bg-card)', borderRadius: 16, padding: 24, boxShadow: 'var(--shadow)', marginBottom: 16 }}>
          <h3 style={{ color: 'var(--primary)', marginBottom: 16 }}>Profile</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label>How would you rate your risk tolerance?</label>
              <input type="number" min="0" max="100" placeholder="Risk Tolerance (0-100)" value={profile.risk_tolerance} onChange={e => setProfile({ ...profile, risk_tolerance: e.target.value })} />
              <label>What is your investment horizon?</label>
              <select value={profile.investment_horizon} onChange={e => setProfile({ ...profile, investment_horizon: e.target.value })}>
                <option value="short">Short</option>
                <option value="medium">Medium</option>
                <option value="long">Long</option>
              </select>
              <label>What is your monthly budget for investments?</label>
              <input type="number" placeholder="Monthly Budget" value={profile.monthly_budget} onChange={e => setProfile({ ...profile, monthly_budget: e.target.value })} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label>What are your financial goals?</label>
              <input type="text" placeholder="Financial Goals (comma separated)" value={profile.financial_goals.join(',')} onChange={e => setProfile({ ...profile, financial_goals: e.target.value ? e.target.value.split(',').map(g => g.trim()).filter(Boolean) : [] })} />
            </div>
          </div>
        </div>
        {error && <div style={{ color: '#e53e3e', marginTop: 10, textAlign: 'center' }}>{error}</div>}
        <button type="submit" disabled={loading} style={{ marginTop: 24, background: 'var(--button-primary)', color: 'white', border: 'none', borderRadius: 10, padding: '14px 0', fontWeight: 700, fontSize: 18, boxShadow: '0 2px 8px rgba(102,126,234,0.1)', cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.2s ease' }}>
          {loading ? 'Saving...' : 'Submit & Continue'}
        </button>
      </form>
    </div>
  );
};

export default OnboardingPage;
