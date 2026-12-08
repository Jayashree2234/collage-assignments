import { useState, useEffect } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line, ResponsiveContainer
} from "recharts";
import "./App.css";

const COLORS = ["#6366f1", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#06b6d4"];

function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("transactions")) || [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    type: "Expense",
    date: new Date().toISOString().slice(0, 10)
  });

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (e) => {
    e.preventDefault();

    if (!form.title.trim() || Number(form.amount) <= 0) {
      alert("Please enter a valid title and amount!");
      return;
    }

    setTransactions([
      { ...form, id: Date.now(), amount: Number(form.amount) },
      ...transactions
    ]);

    setForm({
      title: "",
      amount: "",
      category: "Food",
      type: "Expense",
      date: new Date().toISOString().slice(0, 10)
    });
  };

  const deleteTransaction = (id) => {
    if (window.confirm("Delete this transaction?")) {
      setTransactions(transactions.filter(item => item.id !== id));
    }
  };

  const currentMonth = new Date().toISOString().slice(0, 7);

  const monthlyTransactions = transactions.filter(
    item => item.date.startsWith(currentMonth)
  );

  const income = monthlyTransactions
    .filter(item => item.type === "Income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expense = monthlyTransactions
    .filter(item => item.type === "Expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = income - expense;

  const filteredTransactions = transactions.filter(item => {
    const matchesFilter = filter === "All" || item.category === filter;
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const categoryData = Object.values(
    monthlyTransactions
      .filter(item => item.type === "Expense")
      .reduce((acc, item) => {
        acc[item.category] = acc[item.category] || {
          name: item.category,
          value: 0
        };
        acc[item.category].value += item.amount;
        return acc;
      }, {})
  );

  const barData = [
    { name: "Income", amount: income },
    { name: "Expense", amount: expense }
  ];

  const dailyData = Object.values(
    monthlyTransactions
      .filter(item => item.type === "Expense")
      .reduce((acc, item) => {
        const day = item.date.slice(8, 10);
        acc[day] = acc[day] || { day: day, amount: 0 };
        acc[day].amount += item.amount;
        return acc;
      }, {})
  ).sort((a, b) => Number(a.day) - Number(b.day));

  const exportCSV = () => {
    const headers = ["Title", "Amount", "Category", "Type", "Date"];
    const rows = transactions.map(item => [
      item.title, item.amount, item.category, item.type, item.date
    ]);

    const csv = [headers, ...rows]
      .map(row => row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "expense-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>💰 Expense Tracker</h1>
          <p>Manage your income and expenses easily</p>
        </div>
        <button className="export-btn" onClick={exportCSV}>
          ⬇ Export CSV
        </button>
      </header>

      <section className="summary">
        <div className="summary-card balance">
          <p>Monthly Balance</p>
          <h2>₹{balance.toFixed(2)}</h2>
        </div>
        <div className="summary-card income">
          <p>Monthly Income</p>
          <h2>₹{income.toFixed(2)}</h2>
        </div>
        <div className="summary-card expense">
          <p>Monthly Expense</p>
          <h2>₹{expense.toFixed(2)}</h2>
        </div>
      </section>

      <section className="form-section">
        <h2>➕ Add New Transaction</h2>

        <form onSubmit={addTransaction}>
          <input
            type="text"
            placeholder="Enter title"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            required
          />

          <input
            type="number"
            placeholder="Enter amount"
            min="0.01"
            step="0.01"
            value={form.amount}
            onChange={e => setForm({ ...form, amount: e.target.value })}
            required
          />

          <select
            value={form.type}
            onChange={e => setForm({
              ...form,
              type: e.target.value
            })}
          >
            <option>Expense</option>
            <option>Income</option>
          </select>

          <select
            value={form.category}
            onChange={e => setForm({
              ...form,
              category: e.target.value
            })}
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Education</option>
            <option>Bills</option>
            <option>Health</option>
            <option>Salary</option>
            <option>Other</option>
          </select>

          <input
            type="date"
            value={form.date}
            onChange={e => setForm({
              ...form,
              date: e.target.value
            })}
            required
          />

          <button type="submit" className="add-btn">
            Add Transaction
          </button>
        </form>
      </section>

      <section className="charts">
        <div className="chart-card">
          <h2>📊 Expense by Category</h2>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : <p className="empty">No expense data yet</p>}
        </div>

        <div className="chart-card">
          <h2>📈 Income vs Expense</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="amount" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card full-chart">
          <h2>📉 Daily Expense Trend</h2>
          {dailyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#10b981"
                  strokeWidth={3}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : <p className="empty">No daily expense data yet</p>}
        </div>
      </section>

      <section className="transaction-section">
        <h2>📋 Transaction History</h2>

        <div className="filters">
          <input
            type="text"
            placeholder="Search transaction..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Education</option>
            <option>Bills</option>
            <option>Health</option>
            <option>Salary</option>
            <option>Other</option>
          </select>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Type</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map(item => (
                  <tr key={item.id}>
                    <td>{item.title}</td>
                    <td>₹{item.amount.toFixed(2)}</td>
                    <td>{item.category}</td>
                    <td>
                      <span className={item.type === "Income" ? "income-tag" : "expense-tag"}>
                        {item.type}
                      </span>
                    </td>
                    <td>{item.date}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => deleteTransaction(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="empty">
                    No transactions found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <footer>
        <p>© 2026 Expense Tracker | Created with React.js</p>
      </footer>
    </div>
  );
}

export default App;