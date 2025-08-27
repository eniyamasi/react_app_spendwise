//filepath: c:\Users\eniya\Downloads\my-react-app\src\supabaseClient.js


import { createClient } from '@supabase/supabase-js';
import { useState, useEffect } from 'react';

const supabaseUrl = 'https://ahtnufaylxiboadwulge.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFodG51ZmF5bHhpYm9hZHd1bGdlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ1ODk2ODEsImV4cCI6MjA3MDE2NTY4MX0.hCLdiJdyR3ozp_N8YJWACjxqldFGVzHV_kaR7QR3LNM';
export function useUserData() {
	const [investments, setInvestments] = useState([]);
	const [debts, setDebts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [metrics, setMetrics] = useState({
		totalPortfolio: 0,
		portfolioChange: 0,
		portfolioChangePercent: 0,
		totalDebt: 0,
		monthlyPayments: 0,
		netWorth: 0
	});

	useEffect(() => {
		async function fetchData() {
			setLoading(true);
			// Get current user
			const { data: { user } } = await supabase.auth.getUser();
			if (!user) return;
			// Fetch investments
			const { data: investmentsData } = await supabase
				.from('investments')
				.select('*')
				.eq('user_id', user.id)
				.order('created_at', { ascending: false });
			// Fetch debts
			const { data: debtsData } = await supabase
				.from('debts')
				.select('*')
				.eq('user_id', user.id)
				.order('created_at', { ascending: false });

			setInvestments(investmentsData || []);
			setDebts(debtsData || []);

			// Calculate metrics
			const totalPortfolio = investmentsData?.reduce((sum, inv) => sum + (inv.current_value || 0), 0) || 0;
			const totalInvested = investmentsData?.reduce((sum, inv) => sum + (inv.invested_amount || 0), 0) || 0;
			const portfolioChange = totalPortfolio - totalInvested;
			const portfolioChangePercent = totalInvested ? ((portfolioChange / totalInvested) * 100) : 0;
			const totalDebt = debtsData?.reduce((sum, debt) => sum + (debt.remaining_balance || 0), 0) || 0;
			const monthlyPayments = debtsData?.reduce((sum, debt) => sum + (debt.monthly_payment || 0), 0) || 0;
			const netWorth = totalPortfolio - totalDebt;

			setMetrics({
				totalPortfolio,
				portfolioChange,
				portfolioChangePercent,
				totalDebt,
				monthlyPayments,
				netWorth
			});
			setLoading(false);
		}
		fetchData();
	}, []);

	return { investments, debts, metrics, loading };
}

// export const supabase = createClient(supabaseUrl, supabaseAnonKey);
export const supabase = createClient(supabaseUrl, supabaseAnonKey, { schema: 'public' });