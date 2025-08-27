import React, { useState } from 'react';
import { useUserData } from '../supabaseClient';
import ThemeToggle from './ThemeToggle';
import { PortfolioSummary } from './portfolio/PortfolioSummary';
import { PortfolioAllocation } from './portfolio/PortfolioAllocation';
import { PortfolioPerformance } from './portfolio/PortfolioPerformance';
import { SectorAllocation } from './portfolio/SectorAllocation';
import { PortfolioBreakdown } from './portfolio/PortfolioBreakdown';
import { RealTimeStockPrices } from './portfolio/RealTimeStockPrices';
import { RealTimeCryptoPrices } from './portfolio/RealTimeCryptoPrices';
import { DebtSummary } from './debt/DebtSummary';
import { DebtList } from './debt/DebtList';
import { DebtStrategy } from './debt/DebtStrategy';
import { FinancialHealthScore } from './suggestions/FinancialHealthScore';
import { AIRecommendations } from './suggestions/AIRecommendations';
import { ActionItems } from './suggestions/ActionItems';
import { AIMarketInsights } from './suggestions/AIMarketInsights';

const navItems = [
  { name: "Dashboard", icon: "📊" },
  { name: "Portfolio", icon: "📈" },
  { name: "Debts", icon: "💳" },
  { name: "Suggestions", icon: "💡" },
  { name: "Profile", icon: "👤" },
];


const mockData = {
  totalPortfolio: 10435450.50,
  portfolioChange: 236830.30,
  portfolioChangePercent: 2.3,
  totalDebt: 3769480.80,
  monthlyPayments: 154250.00,
  netWorth: 6665969.70,
  recentInvestments: [
    { name: "Bitcoin", amount: 1250000, change: 5.2, value: 1315000 },
    { name: "Apple Stock", amount: 708500, change: -1.8, value: 695915 },
    { name: "S&P 500 ETF", amount: 1000000, change: 3.1, value: 1031000 },
  ],
  recentDebts: [
    { name: "Student Loan", remaining: 2375000, rate: 4.5, payment: 29167 },
    { name: "Credit Card", remaining: 741500, rate: 18.99, payment: 23750 },
    { name: "Car Loan", remaining: 652980, rate: 6.2, payment: 17917 },
  ]
};

// Portfolio data
const portfolioData = [
  {
    id: 1,
    name: "Bitcoin",
    symbol: "BTC",
    type: "Cryptocurrency",
    platform: "Coinbase",
    invested: 1250000,
    currentValue: 1315000,
    shares: 0.5234,
    purchaseDate: "2024-01-15",
    change: 5.2,
    changeAmount: 65000
  },
  {
    id: 2,
    name: "Apple Inc.",
    symbol: "AAPL",
    type: "Stock",
    platform: "Robinhood",
    invested: 708500,
    currentValue: 695915,
    shares: 45,
    purchaseDate: "2024-02-20",
    change: -1.8,
    changeAmount: -12585
  },
  {
    id: 3,
    name: "S&P 500 ETF",
    symbol: "SPY",
    type: "ETF",
    platform: "Vanguard",
    invested: 1000000,
    currentValue: 1031000,
    shares: 28.5,
    purchaseDate: "2024-03-10",
    change: 3.1,
    changeAmount: 31000
  },
  {
    id: 4,
    name: "Real Estate Fund",
    symbol: "VNQ",
    type: "REIT",
    platform: "Fidelity",
    invested: 1667000,
    currentValue: 1788500,
    shares: 230,
    purchaseDate: "2023-12-05",
    change: 7.25,
    changeAmount: 121500
  },
  {
    id: 5,
    name: "Tesla Inc.",
    symbol: "TSLA",
    type: "Stock",
    platform: "E*TRADE",
    invested: 541500,
    currentValue: 491200,
    shares: 32,
    purchaseDate: "2024-01-30",
    change: -9.38,
    changeAmount: -50300
  }
];

// Debt data
// ...debtData is now fetched from Supabase using useUserData hook...

// Suggestions data
const suggestions = [
  {
    id: 1,
    type: "urgent",
    title: "Prioritize Credit Card Debt",
    description: "Your credit card has the highest interest rate at 18.99%. Consider paying an extra ₹200/month to save ₹2,840 in interest.",
    impact: "High",
    savingsAmount: 2840,
    timeframe: "6 months earlier payoff",
    category: "Debt Optimization",
    actionable: true
  },
  {
    id: 2,
    type: "opportunity",
    title: "Rebalance Portfolio",
    description: "Your portfolio is heavily weighted in tech stocks. Consider diversifying with international funds or bonds.",
    impact: "Medium",
    category: "Investment Strategy",
    actionable: true
  },
  {
    id: 3,
    type: "strategy",
    title: "Emergency Fund Check",
    description: "Your current liquid savings should cover 3-6 months of expenses. Consider keeping ₹15,000 in high-yield savings.",
    impact: "High",
    category: "Financial Security",
    actionable: true
  },
  {
    id: 4,
    type: "optimization",
    title: "Tax-Loss Harvesting",
    description: "Your Tesla position is down 9.38%. Consider selling for tax benefits and reinvesting in similar assets.",
    impact: "Medium",
    savingsAmount: 610,
    category: "Tax Optimization",
    actionable: true
  },
  {
    id: 5,
    type: "strategy",
    title: "Debt Consolidation Opportunity",
    description: "You could potentially consolidate your high-interest debts into a personal loan at 8.5% APR, saving ₹150/month.",
    impact: "High",
    savingsAmount: 1800,
    timeframe: "Annual savings",
    category: "Debt Strategy",
    actionable: true
  }
];

const financialHealthScore = 72;
const improvements = [
  { metric: "Debt-to-Income Ratio", current: "32%", target: "25%", status: "needs_improvement" },
  { metric: "Emergency Fund", current: "4 months", target: "6 months", status: "good" },
  { metric: "Investment Diversity", current: "5 assets", target: "8-10 assets", status: "needs_improvement" },
  { metric: "Credit Utilization", current: "18%", target: "<10%", status: "needs_improvement" }
];

const totalInvested = portfolioData.reduce((sum, item) => sum + item.invested, 0);
const totalCurrentValue = portfolioData.reduce((sum, item) => sum + item.currentValue, 0);
const totalChange = totalCurrentValue - totalInvested;
const totalChangePercent = (totalChange / totalInvested) * 100;

// Prepare data for pie chart
const pieChartData = portfolioData.map((investment, index) => ({
  name: investment.name,
  value: investment.currentValue,
  percentage: ((investment.currentValue / totalCurrentValue) * 100).toFixed(1),
  color: `hsl(${(index * 360) / portfolioData.length}, 70%, 50%)`
}));

const COLORS = [
  'hsl(var(--primary))',
  'hsl(var(--success))',
  'hsl(var(--warning))',
  'hsl(var(--danger))',
  'hsl(var(--muted))'
];

// Icon components using emojis
const TrendingUp = () => <span style={{ fontSize: '16px' }}>📈</span>;
const TrendingDown = () => <span style={{ fontSize: '16px' }}>📉</span>;
const DollarSign = () => <span style={{ fontSize: '16px' }}>💰</span>;
const CreditCard = () => <span style={{ fontSize: '16px' }}>💳</span>;
const PlusCircle = () => <span style={{ fontSize: '16px' }}>➕</span>;
const Eye = () => <span style={{ fontSize: '16px' }}>👁️</span>;

function HomePage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  // Use the custom hook to fetch user data
  const { investments, debts, metrics, loading } = useUserData();

  const renderDashboard = () => (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{ 
          fontSize: '36px', 
          fontWeight: 'bold', 
          color: 'var(--text)',
          marginBottom: '8px'
        }}>
          SpendWise Dashboard
        </h1>
        <p style={{ 
          color: 'var(--text-muted)', 
          fontSize: '18px',
          margin: 0
        }}>
          Your smart financial companion for investments and debt management
        </p>
      </div>

      {/* Key Metrics */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '24px', 
        marginBottom: '32px' 
      }}>
        {/* Portfolio Value */}
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: '12px',
          padding: '24px',
          border: '1px solid var(--nav-border)',
          boxShadow: 'var(--shadow)',
          background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(34, 197, 94, 0.05) 100%)',
          borderColor: 'rgba(34, 197, 94, 0.2)'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '16px' 
          }}>
            <h3 style={{ 
              fontSize: '14px', 
              fontWeight: '500', 
              color: 'var(--text)',
              margin: 0
            }}>
              Total Portfolio
            </h3>
            <TrendingUp />
          </div>
          <div style={{ 
            fontSize: '24px', 
            fontWeight: 'bold', 
            color: 'var(--text)',
            marginBottom: '8px'
          }}>
            ₹{mockData.totalPortfolio.toLocaleString()}
          </div>
          <p style={{ 
            fontSize: '12px', 
            color: '#22c55e',
            margin: 0
          }}>
            +₹{mockData.portfolioChange.toLocaleString()} ({mockData.portfolioChangePercent}%) this month
          </p>
        </div>

        {/* Total Debt */}
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: '12px',
          padding: '24px',
          border: '1px solid var(--nav-border)',
          boxShadow: 'var(--shadow)',
          background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(239, 68, 68, 0.05) 100%)',
          borderColor: 'rgba(239, 68, 68, 0.2)'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '16px' 
          }}>
            <h3 style={{ 
              fontSize: '14px', 
              fontWeight: '500', 
              color: 'var(--text)',
              margin: 0
            }}>
              Total Debt
            </h3>
            <CreditCard />
          </div>
          <div style={{ 
            fontSize: '24px', 
            fontWeight: 'bold', 
            color: 'var(--text)',
            marginBottom: '8px'
          }}>
            ₹{mockData.totalDebt.toLocaleString()}
          </div>
          <p style={{ 
            fontSize: '12px', 
            color: '#ef4444',
            margin: 0
          }}>
            ₹{mockData.monthlyPayments.toLocaleString()}/month payments
          </p>
        </div>

        {/* Net Worth */}
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: '12px',
          padding: '24px',
          border: '1px solid var(--nav-border)',
          boxShadow: 'var(--shadow)',
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(102, 126, 234, 0.05) 100%)',
          borderColor: 'rgba(102, 126, 234, 0.2)'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '16px' 
          }}>
            <h3 style={{ 
              fontSize: '14px', 
              fontWeight: '500', 
              color: 'var(--text)',
              margin: 0
            }}>
              Net Worth
            </h3>
            <DollarSign />
          </div>
          <div style={{ 
            fontSize: '24px', 
            fontWeight: 'bold', 
            color: 'var(--text)',
            marginBottom: '8px'
          }}>
            ₹{mockData.netWorth.toLocaleString()}
          </div>
          <p style={{ 
            fontSize: '12px', 
            color: 'var(--text-muted)',
            margin: 0
          }}>
            Portfolio - Debt
          </p>
        </div>
      </div>

      {/* Recent Activity */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
        gap: '32px', 
        marginBottom: '32px' 
      }}>
        {/* Recent Investments */}
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: '12px',
          border: '1px solid var(--nav-border)',
          boxShadow: 'var(--shadow)',
          overflow: 'hidden'
        }}>
          <div style={{ 
            padding: '24px 24px 16px 24px',
            borderBottom: '1px solid var(--nav-border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: '600', 
              color: 'var(--text)',
              margin: 0
            }}>
              Recent Investments
            </h3>
            <button style={{
              background: 'linear-gradient(90deg, var(--button-primary) 0%, var(--button-primary-hover) 100%)',
              color: 'var(--button-text)',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <PlusCircle />
              Add Investment
            </button>
          </div>
          <div style={{ padding: '24px' }}>
            <div style={{ marginBottom: '16px' }}>
              {mockData.recentInvestments.map((investment, index) => (
                <div key={index} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px',
                  background: 'var(--input-bg)',
                  borderRadius: '8px',
                  marginBottom: '8px'
                }}>
                  <div>
                    <h4 style={{ 
                      fontWeight: '500', 
                      color: 'var(--text)',
                      margin: '0 0 4px 0'
                    }}>
                      {investment.name}
                    </h4>
                    <p style={{ 
                      fontSize: '14px', 
                      color: 'var(--text-muted)',
                      margin: 0
                    }}>
                      Invested: ₹{investment.amount.toLocaleString()}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ 
                      fontWeight: '500', 
                      color: 'var(--text)',
                      margin: '0 0 4px 0'
                    }}>
                      ₹{investment.value.toLocaleString()}
                    </p>
                    <p style={{ 
                      fontSize: '14px', 
                      color: investment.change >= 0 ? '#22c55e' : '#ef4444',
                      margin: 0
                    }}>
                      {investment.change >= 0 ? '+' : ''}{investment.change}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <button style={{
              width: '100%',
              background: 'var(--bg)',
              border: '1px solid var(--nav-border)',
              borderRadius: '8px',
              padding: '12px',
              color: 'var(--text)',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <Eye />
              View All Investments
            </button>
          </div>
        </div>

        {/* Recent Debts */}
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: '12px',
          border: '1px solid var(--nav-border)',
          boxShadow: 'var(--shadow)',
          overflow: 'hidden'
        }}>
          <div style={{ 
            padding: '24px 24px 16px 24px',
            borderBottom: '1px solid var(--nav-border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: '600', 
              color: 'var(--text)',
              margin: 0
            }}>
              Debt Overview
            </h3>
            <button style={{
              background: 'var(--bg)',
              border: '1px solid var(--nav-border)',
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              color: 'var(--text)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <PlusCircle />
              Add Debt
            </button>
          </div>
          <div style={{ padding: '24px' }}>
            <div style={{ marginBottom: '16px' }}>
              {mockData.recentDebts.map((debt, index) => (
                <div key={index} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px',
                  background: 'var(--input-bg)',
                  borderRadius: '8px',
                  marginBottom: '8px'
                }}>
                  <div>
                    <h4 style={{ 
                      fontWeight: '500', 
                      color: 'var(--text)',
                      margin: '0 0 4px 0'
                    }}>
                      {debt.name}
                    </h4>
                    <p style={{ 
                      fontSize: '14px', 
                      color: 'var(--text-muted)',
                      margin: 0
                    }}>
                      {debt.rate}% APR
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ 
                      fontWeight: '500', 
                      color: 'var(--text)',
                      margin: '0 0 4px 0'
                    }}>
                      ₹{debt.remaining.toLocaleString()}
                    </p>
                    <p style={{ 
                      fontSize: '14px', 
                      color: 'var(--text-muted)',
                      margin: 0
                    }}>
                      ₹{debt.payment}/month
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <button style={{
              width: '100%',
              background: 'var(--bg)',
              border: '1px solid var(--nav-border)',
              borderRadius: '8px',
              padding: '12px',
              color: 'var(--text)',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <Eye />
              Manage All Debts
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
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
            Quick Actions
          </h3>
        </div>
        <div style={{ padding: '24px' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '16px' 
          }}>
            <button style={{
              height: '80px',
              background: 'var(--bg)',
              border: '1px solid var(--nav-border)',
              borderRadius: '8px',
              color: 'var(--text)',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <TrendingUp />
              <span>Add Investment</span>
            </button>
            <button style={{
              height: '80px',
              background: 'var(--bg)',
              border: '1px solid var(--nav-border)',
              borderRadius: '8px',
              color: 'var(--text)',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <CreditCard />
              <span>Record Payment</span>
            </button>
            <button style={{
              height: '80px',
              background: 'var(--bg)',
              border: '1px solid var(--nav-border)',
              borderRadius: '8px',
              color: 'var(--text)',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <Eye />
              <span>View Reports</span>
            </button>
            <button style={{
              height: '80px',
              background: 'var(--bg)',
              border: '1px solid var(--nav-border)',
              borderRadius: '8px',
              color: 'var(--text)',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <DollarSign />
              <span>Calculate Net Worth</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPortfolio = () => {
    // Use investments from Supabase
    const totalInvested = investments.reduce((sum, item) => sum + (item.invested_amount ?? item.invested ?? 0), 0);
    const totalCurrentValue = investments.reduce((sum, item) => sum + (item.current_value ?? item.currentValue ?? 0), 0);
    const totalChange = totalCurrentValue - totalInvested;
    const totalChangePercent = totalInvested ? (totalChange / totalInvested) * 100 : 0;
    const pieChartData = investments.map((investment, index) => ({
      name: investment.name,
      value: investment.current_value ?? investment.currentValue ?? 0,
      percentage: totalCurrentValue ? (((investment.current_value ?? investment.currentValue ?? 0) / totalCurrentValue) * 100).toFixed(1) : 0,
      color: `hsl(${(index * 360) / (investments.length || 1)}, 70%, 50%)`
    }));

    return (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px' }}>
        {/* Header */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '32px'
        }}>
          <div>
            <h1 style={{ 
              fontSize: '36px', 
              fontWeight: 'bold', 
              color: 'var(--text)',
              margin: '0 0 8px 0'
            }}>
              Investment Portfolio
            </h1>
            <p style={{ 
              color: 'var(--text-muted)', 
              fontSize: '18px',
              margin: 0
            }}>
              Advanced analytics and portfolio management
            </p>
          </div>
          <button style={{
            background: 'linear-gradient(90deg, var(--button-primary) 0%, var(--button-primary-hover) 100%)',
            color: 'var(--button-text)',
            border: 'none',
            borderRadius: '8px',
            padding: '12px 24px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <PlusCircle />
            Add Investment
          </button>
        </div>

        {/* Portfolio Summary */}
        <div style={{ marginBottom: '32px' }}>
          <PortfolioSummary
            totalInvested={totalInvested}
            totalCurrentValue={totalCurrentValue}
            totalChange={totalChange}
            totalChangePercent={totalChangePercent}
          />
        </div>

        {/* Portfolio Performance Charts */}
        <div style={{ marginBottom: '32px' }}>
          <PortfolioPerformance />
        </div>

        {/* Portfolio Allocation */}
        <div style={{ marginBottom: '32px' }}>
          <PortfolioAllocation data={pieChartData} colors={COLORS} />
        </div>

        {/* Sector Allocation & Risk Metrics */}
        <div style={{ marginBottom: '32px' }}>
          <SectorAllocation />
        </div>

        {/* Portfolio Breakdown */}
        <div style={{ marginBottom: '32px' }}>
          <PortfolioBreakdown investments={investments} totalCurrentValue={totalCurrentValue} />
        </div>

        {/* Real-time Market Data */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h2 style={{ 
              fontSize: '28px', 
              fontWeight: 'bold', 
              color: 'var(--text)',
              margin: '0 0 8px 0'
            }}>
              Real-Time Market Data
            </h2>
            <p style={{ 
              color: 'var(--text-muted)', 
              fontSize: '18px',
              margin: 0
            }}>
              Live stock and cryptocurrency prices for your watchlist
            </p>
          </div>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
            gap: '32px' 
          }}>
            <RealTimeStockPrices />
            <RealTimeCryptoPrices />
          </div>
        </div>
      </div>
    );
  };

  const renderDebts = () => {
    // Use debts from Supabase
    const totalDebt = debts.reduce((sum, debt) => sum + (debt.remaining_balance || 0), 0);
    const totalMonthlyPayments = debts.reduce((sum, debt) => sum + (debt.monthly_payment || 0), 0);
    const highPriorityCount = debts.filter(debt => debt.priority === "High").length;
    const avgInterestRate = debts.length > 0 ? debts.reduce((sum, debt) => sum + (debt.interest_rate || 0), 0) / debts.length : 0;

    return (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px' }}>
        {/* Header */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '32px'
        }}>
          <div>
            <h1 style={{ 
              fontSize: '36px', 
              fontWeight: 'bold', 
              color: 'var(--text)',
              margin: '0 0 8px 0'
            }}>
              Debt Management
            </h1>
            <p style={{ 
              color: 'var(--text-muted)', 
              fontSize: '18px',
              margin: 0
            }}>
              Track and optimize your debt repayment strategy
            </p>
          </div>
          <button style={{
            background: 'linear-gradient(90deg, var(--button-primary) 0%, var(--button-primary-hover) 100%)',
            color: 'var(--button-text)',
            border: 'none',
            borderRadius: '8px',
            padding: '12px 24px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <PlusCircle />
            Add Debt
          </button>
        </div>

        {/* Debt Summary */}
        <div style={{ marginBottom: '32px' }}>
          <DebtSummary
            totalDebt={totalDebt}
            totalMonthlyPayments={totalMonthlyPayments}
            highPriorityCount={highPriorityCount}
            avgInterestRate={avgInterestRate}
          />
        </div>

        {/* Debt List */}
        <div style={{ marginBottom: '32px' }}>
          <DebtList debtData={debts} />
        </div>

        {/* Debt Strategy */}
        <div style={{ marginBottom: '32px' }}>
          <DebtStrategy debtData={debts} totalMonthlyPayments={totalMonthlyPayments} />
        </div>
      </div>
    );
  };

  const renderSuggestions = () => (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '16px'
        }}>
          <span style={{ fontSize: '32px', color: 'var(--primary)' }}>🧠</span>
          <h1 style={{
            fontSize: '36px',
            fontWeight: 'bold',
            color: 'var(--text)',
            margin: 0
          }}>
            AI Financial Advisor
          </h1>
        </div>
        <p style={{
          color: 'var(--text-muted)',
          fontSize: '18px',
          margin: 0
        }}>
          Personalized recommendations to optimize your financial health
        </p>
      </div>

      {/* Financial Health Score */}
      <div style={{ marginBottom: '32px' }}>
        <FinancialHealthScore score={financialHealthScore} improvements={improvements} />
      </div>

      {/* AI Recommendations */}
      <div style={{ marginBottom: '32px' }}>
        <AIRecommendations suggestions={suggestions} />
      </div>

      {/* Action Items */}
      <div style={{ marginBottom: '32px' }}>
        <ActionItems />
      </div>

      {/* AI Market Insights */}
      <div style={{ marginBottom: '32px' }}>
        <AIMarketInsights />
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab.toLowerCase()) {
      case 'dashboard':
        return renderDashboard();
      case 'portfolio':
        return renderPortfolio();
      case 'debts':
        return renderDebts();
      case 'suggestions':
        return renderSuggestions();
      case 'profile':
        return (
          <div style={{
            background: "var(--bg-card)",
            borderRadius: 16,
            boxShadow: "0 4px 24px 0 rgba(31, 38, 135, 0.07)",
            padding: 32,
            minHeight: 300
          }}>
            <p style={{ color: "var(--text-muted)", fontSize: 18 }}>
              Manage your profile and account settings.
            </p>
          </div>
        );
      default:
        return renderDashboard();
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      {/* Navigation Bar */}
      <nav style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: "var(--nav-bg)",
        borderBottom: "1px solid var(--nav-border)",
        boxShadow: "0 2px 8px rgba(31,38,135,0.07)"
      }}>
        <div style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: 64
        }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <h1 style={{
              fontSize: 24,
              fontWeight: "bold",
              background: "linear-gradient(90deg, var(--primary) 0%, var(--primary-glow) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              margin: 0
            }}>
              SpendWise
            </h1>
          </div>
          {/* Desktop Navigation */}
          <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 24 }}>
            {navItems.map(item => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name.toLowerCase())}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 16px",
                  borderRadius: 8,
                  border: "none",
                  background: activeTab === item.name.toLowerCase() ? "rgba(102,126,234,0.1)" : "transparent",
                  color: activeTab === item.name.toLowerCase() ? "var(--primary)" : "var(--text-muted)",
                  fontWeight: 500,
                  fontSize: 15,
                  cursor: "pointer",
                  transition: "background 0.2s"
                }}
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </button>
            ))}
          </div>
          {/* Auth Buttons & Theme Toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button style={{
              background: "none",
              border: "none",
              color: "var(--text-muted)",
              fontWeight: 500,
              fontSize: 15,
              cursor: "pointer"
            }}>Sign In</button>
            <button style={{
              background: "linear-gradient(90deg, var(--button-primary) 0%, var(--button-primary-hover) 100%)",
              color: "var(--button-text)",
              border: "none",
              borderRadius: 8,
              padding: "8px 18px",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(102,126,234,0.1)"
            }}>Get Started</button>
            <ThemeToggle size="medium" variant="icon" />
          </div>
        </div>
      </nav>
      
      {/* Main Content */}
      <div style={{ paddingTop: 80 }}>
        {renderContent()}
      </div>
    </div>
  );
}

export default HomePage;