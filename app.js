import { useState } from "react";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Expense");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const addTransaction = (e) => {
    e.preventDefault();

    if (!text || !amount) return;

    setTransactions([
      ...transactions,
      {
        id: Date.now(),
        text,
        amount: +amount,
        category
      }
    ]);

    setText("");
    setAmount("");
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const income = transactions
    .filter((t) => t.category === "Income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.category === "Expense")
    .reduce((acc, t) => acc + t.amount, 0);

  if (!isLoggedIn) {
    return (
      <div className="auth">
        <h2>Expense Tracker Login</h2>
        <button onClick={() => setIsLoggedIn(true)}>Login</button>
      </div>
    );
  }

  return (
    <div className="app">
      <h1>Expense Tracker</h1>

      <div className="summary">
        <div>
          <h3>Income</h3>
          <p className="income">₹{income}</p>
        </div>
        <div>
          <h3>Expense</h3>
          <p className="expense">₹{expense}</p>
        </div>
        <div>
          <h3>Balance</h3>
          <p>₹{income - expense}</p>
        </div>
      </div>

      <form onSubmit={addTransaction} className="form">
        <input
          type="text"
          placeholder="Description"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Expense">Expense</option>
          <option value="Income">Income</option>
        </select>

        <button>Add Transaction</button>
      </form>

      <ul className="list">
        {transactions.map((t) => (
          <li key={t.id} className={t.category.toLowerCase()}>
            {t.text} — ₹{t.amount}
            <button onClick={() => deleteTransaction(t.id)}>X</button>
          </li>
        ))}
      </ul>

      <button className="logout" onClick={() => setIsLoggedIn(false)}>
        Logout
      </button>
    </div>
  );
}

export default App;
