import React, { useState } from 'react';

const defaultCategories = {
  income: ['Salary', 'Business', 'Investment', 'Other'],
  expense: ['Food', 'Rent', 'Transport', 'Entertainment', 'Bills', 'Shopping', 'Other']
};

export default function TransactionForm({ onAdd }) {
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(defaultCategories['expense'][0]);
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0,10));
  const [loading,setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount)) return alert('Enter valid amount');
    setLoading(true);
    try {
      await onAdd({ type, amount: Number(amount), category, description, date });
      setAmount(''); setDescription('');
    } catch (err) {
      alert('Failed to add');
    } finally { setLoading(false); }
  };

  return (
    <form className="form" onSubmit={submit}>
      <h3>Add transaction</h3>
      <div className="row">
        <div>
          <label><input type="radio" checked={type==='expense'} onChange={()=>{setType('expense'); setCategory(defaultCategories['expense'][0]);}} /> Expense</label>
          <label style={{marginLeft:10}}><input type="radio" checked={type==='income'} onChange={()=>{setType('income'); setCategory(defaultCategories['income'][0]);}} /> Income</label>
        </div>
      </div>

      <div className="row">
        <input placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} />
      </div>

      <div className="row">
        <select value={category} onChange={e=>setCategory(e.target.value)}>
          {defaultCategories[type].map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="row">
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
      </div>

      <div className="row">
        <input placeholder="Description (optional)" value={description} onChange={e=>setDescription(e.target.value)} />
      </div>

      <div className="row">
        <button type="submit" disabled={loading}>{loading? 'Adding...' : 'Add'}</button>
      </div>
    </form>
  );
}
