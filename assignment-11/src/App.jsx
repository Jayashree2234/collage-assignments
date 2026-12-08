import { useState } from "react";
import {
  Card, CardContent, Typography, Grid, Box,
  FormControl, InputLabel, Select, MenuItem, Chip
} from "@mui/material";

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";

import "./style.css";

const salesData = [
  { month: "Jan", revenue: 12000, sales: 20 },
  { month: "Feb", revenue: 18000, sales: 30 },
  { month: "Mar", revenue: 15000, sales: 25 },
  { month: "Apr", revenue: 25000, sales: 40 },
  { month: "May", revenue: 30000, sales: 50 },
  { month: "Jun", revenue: 40000, sales: 65 }
];

const orders = [
  { id: 101, customer: "Rahul", date: "2026-12-05", category: "Electronics", amount: 5000, status: "Completed" },
  { id: 102, customer: "Priya", date: "2026-12-04", category: "Fashion", amount: 2500, status: "Processing" },
  { id: 103, customer: "Amit", date: "2026-12-03", category: "Books", amount: 1000, status: "Pending" },
  { id: 104, customer: "Sneha", date: "2026-12-02", category: "Electronics", amount: 8000, status: "Cancelled" },
  { id: 105, customer: "Riya", date: "2026-12-01", category: "Fashion", amount: 3500, status: "Completed" }
];

const colors = ["#22c55e", "#3b82f6", "#f59e0b", "#ef4444"];

function App() {
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [search, setSearch] = useState("");

  const filteredOrders = orders.filter((order) => {
    const matchCategory =
      category === "All" || order.category === category;

    const matchStatus =
      status === "All" || order.status === status;

    const matchStart =
      !startDate || order.date >= startDate;

    const matchEnd =
      !endDate || order.date <= endDate;

    const matchSearch =
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      String(order.id).includes(search);

    return matchCategory && matchStatus &&
      matchStart && matchEnd && matchSearch;
  });

  const revenue = filteredOrders
    .filter(order => order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.amount, 0);

  const pieData = [
    { name: "Completed", value: filteredOrders.filter(o => o.status === "Completed").length },
    { name: "Processing", value: filteredOrders.filter(o => o.status === "Processing").length },
    { name: "Pending", value: filteredOrders.filter(o => o.status === "Pending").length },
    { name: "Cancelled", value: filteredOrders.filter(o => o.status === "Cancelled").length }
  ];

  const stats = [
    { title: "Revenue", value: "₹" + revenue.toLocaleString("en-IN") },
    { title: "Sales", value: filteredOrders.filter(o => o.status === "Completed").length },
    { title: "Orders", value: filteredOrders.length },
    { title: "Customers", value: new Set(filteredOrders.map(o => o.customer)).size }
  ];

  const resetFilters = () => {
    setCategory("All");
    setStatus("All");
    setStartDate("");
    setEndDate("");
    setSearch("");
  };

  return (
    <div className="dashboard">

      <header className="header">
        <h1>Order Management Dashboard</h1>
        <p>Welcome to your Analytics Dashboard</p>
      </header>

      <Card className="filter-card">
        <CardContent>
          <h3>Filter Orders</h3>

          <Box className="filter-box">

            <TextInput
              label="Start Date"
              type="date"
              value={startDate}
              onChange={setStartDate}
            />

            <TextInput
              label="End Date"
              type="date"
              value={endDate}
              onChange={setEndDate}
            />

            <FormControl size="small">
              <InputLabel>Category</InputLabel>
              <Select
                value={category}
                label="Category"
                onChange={(e) => setCategory(e.target.value)}
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="Electronics">Electronics</MenuItem>
                <MenuItem value="Fashion">Fashion</MenuItem>
                <MenuItem value="Books">Books</MenuItem>
              </Select>
            </FormControl>

            <FormControl size="small">
              <InputLabel>Status</InputLabel>
              <Select
                value={status}
                label="Status"
                onChange={(e) => setStatus(e.target.value)}
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="Completed">Completed</MenuItem>
                <MenuItem value="Processing">Processing</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Cancelled">Cancelled</MenuItem>
              </Select>
            </FormControl>

            <input
              className="search-input"
              type="text"
              placeholder="Search customer or order ID"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button className="reset-btn" onClick={resetFilters}>
              Reset Filters
            </button>

          </Box>
        </CardContent>
      </Card>

      <Grid container spacing={2} className="stats">
        {stats.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.title}>
            <Card className="stat-card">
              <CardContent>
                <Typography color="textSecondary">
                  {item.title}
                </Typography>
                <Typography variant="h4">
                  {item.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} className="charts">

        <Grid item xs={12} md={7}>
          <Card className="chart-card">
            <CardContent>
              <h3>Revenue / Sales Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#6366f1"
                    strokeWidth={3}
                    name="Revenue"
                  />
                  <Line
                    type="monotone"
                    dataKey="sales"
                    stroke="#16a34a"
                    strokeWidth={3}
                    name="Sales"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card className="chart-card">
            <CardContent>
              <h3>Order Status</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={colors[index]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

      </Grid>

      <Card className="orders-card">
        <CardContent>
          <h3>Recent Orders</h3>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.date}</td>
                    <td>{order.category}</td>
                    <td>₹{order.amount.toLocaleString("en-IN")}</td>
                    <td>
                      <Chip
                        label={order.status}
                        size="small"
                        color={
                          order.status === "Completed" ? "success" :
                          order.status === "Processing" ? "primary" :
                          order.status === "Pending" ? "warning" :
                          "error"
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredOrders.length === 0 && (
              <p className="no-orders">No orders found.</p>
            )}
          </div>

          <p className="result-count">
            Showing {filteredOrders.length} of {orders.length} orders
          </p>
        </CardContent>
      </Card>

      <footer>
        React Dashboard | Assignment 11
      </footer>

    </div>
  );
}

function TextInput({ label, type, value, onChange }) {
  return (
    <label className="date-field">
      <span>{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

export default App;