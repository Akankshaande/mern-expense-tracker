import React from 'react';

export default function TransactionList({ transactions, onDelete }) {
  return (
    <div>
      <h3>Transactions</h3>
      <table className="tx-table">
        <thead>
          <tr><th>Date</th><th>Type</th><th>Category</th><th>Description</th><th>Amount</th><th></th></tr>
        </thead>
        <tbody>
          {transactions.length===0 ? <tr><td colSpan="6">No transactions yet</td></tr> :
            transactions.map(t=>(
              <tr key={t._id}>
                <td>{new Date(t.date).toLocaleDateString()}</td>
                <td className={t.type==='income' ? 'tag-income' : 'tag-expense'}>{t.type}</td>
                <td>{t.category}</td>
                <td>{t.description || '-'}</td>
                <td>{t.amount.toFixed(2)}</td>
                <td><button className="btn-danger" onClick={()=>onDelete(t._id)}>Delete</button></td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
}
