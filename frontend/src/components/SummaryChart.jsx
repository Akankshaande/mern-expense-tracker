import React, { useEffect, useState } from 'react';
import { transactions } from '../api';
import { Bar, Pie } from 'react-chartjs-2';
import { Chart, BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend } from 'chart.js';
Chart.register(BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend);

export default function SummaryChart({ year, month }) {
  const [summary, setSummary] = useState(null);

  useEffect(()=>{ (async ()=> {
    try {
      const data = await transactions.summary({ year, month });
      setSummary(data);
    } catch (err) {
      console.error(err);
    }
  })(); }, [year, month]);

  if (!summary) return <div>Loading...</div>;

  const expenseCategories = summary.byCategory.filter(b => b.type === 'expense');
  const labels = expenseCategories.map(b=>b.category);
  const values = expenseCategories.map(b=>b.total);

  const days = summary.daily.map(d=>d.day);
  const incomes = summary.daily.map(d=>d.income);
  const expenses = summary.daily.map(d=>d.expense);

  const monthlyTotals = { income:0, expense:0 };
  summary.totals.forEach(t=> monthlyTotals[t._id] = t.total);

  return (
    <div>
      <div style={{display:'flex', gap:20, flexWrap:'wrap'}}>
        <div style={{width:300}}>
          <h4>Expenses by Category</h4>
          {labels.length===0 ? <p>No expense data</p> : <Pie data={{ labels, datasets:[{ data: values }] }} />}
        </div>

        <div style={{width:520}}>
          <h4>Daily income vs expense</h4>
          <Bar data={{
            labels: days,
            datasets: [
              { label:'Income', data: incomes, stack: 'stack1' },
              { label:'Expense', data: expenses, stack: 'stack1' }
            ]
          }} />
        </div>
      </div>

      <div style={{marginTop:10}}>
        <strong>Month Total — Income:</strong> {(monthlyTotals.income||0).toFixed(2)} &nbsp;
        <strong>Expense:</strong> {(monthlyTotals.expense||0).toFixed(2)}
      </div>
    </div>
  );
}
