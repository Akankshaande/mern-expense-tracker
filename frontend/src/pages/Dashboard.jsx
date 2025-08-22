import React, { useEffect, useState } from 'react';
import { transactions } from '../api';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import SummaryChart from '../components/SummaryChart';
import MonthlyChart from '../components/MonthlyChart';
import { useNavigate } from 'react-router-dom';

export default function Dashboard(){
  const [tx, setTx] = useState([]);
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth()+1);
  const navigate = useNavigate();

  const fetchTx = async () => {
    try {
      const data = await transactions.list();
      setTx(data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
      } else console.error(err);
    }
  };

  useEffect(()=>{ fetchTx(); }, []);

  const handleAdd = async (payload) => { await transactions.create(payload); await fetchTx(); };
  const handleDelete = async (id) => { await transactions.remove(id); await fetchTx(); };

  const logout = () => { localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/login'); };

  return (
    <div className="container">
      <header className="topbar">
        <h1>Expense Tracker</h1>
        <div>
          <strong>{JSON.parse(localStorage.getItem('user')||'{}').name}</strong>
          <button onClick={logout} className="btn-ghost">Logout</button>
        </div>
      </header>

      <main>
        <div className="grid">
          <div className="card">
            <TransactionForm onAdd={handleAdd}/>
          </div>
          <div className="card">
            <h3>Monthly Summary</h3>
            <div style={{display:'flex',gap:8, marginBottom:8}}>
              <select value={year} onChange={e=>setYear(Number(e.target.value))}>
                {Array.from({length:5}).map((_,i)=> {
                  const y = new Date().getFullYear()-i;
                  return <option key={y} value={y}>{y}</option>;
                })}
              </select>
              <select value={month} onChange={e=>setMonth(Number(e.target.value))}>
                {Array.from({length:12}).map((_,i)=> <option key={i+1} value={i+1}>{i+1}</option>)}
              </select>
            </div>
            <SummaryChart year={year} month={month} />
          </div>
        </div>

        <div className="grid" style={{marginTop:16}}>
          <div className="card" style={{gridColumn:'1 / -1'}}>
            <h3>Income vs Expense by Month</h3>
            <MonthlyChart/>
          </div>
        </div>

        <div className="card" style={{marginTop:16}}>
          <TransactionList transactions={tx} onDelete={handleDelete} />
        </div>
      </main>
    </div>
  );
}
