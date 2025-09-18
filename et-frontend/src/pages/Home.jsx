import { useEffect, useState } from "react";
import axios from "axios";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import Summary from "../components/Summary";
import "../pages/Home.css";

const API_URL = import.meta.env.VITE_API_URL;

export default function Home() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
const [selectedId, setSelectedId] = useState(null);


  // Fetch expenses from backend
  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get(`${API_URL}/expenses`);
      setExpenses(res.data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    } finally {
      setLoading(false);
    }
  };

  // Add new expense
  const addExpense = async (expense) => {
    try {
      const res = await axios.post(`${API_URL}/expenses`, expense);
      setExpenses([...expenses, res.data]);
    } catch (error) {
      console.error("Error adding expense:", error);
    }
  };

  // Delete expense
const openDeleteModal = (id) => {
  setSelectedId(id);
  setShowModal(true);
};

const handleConfirmDelete = async () => {
  try {
    await axios.delete(`${API_URL}/expenses/${selectedId}`);
    setExpenses(expenses.filter((exp) => exp._id !== selectedId));
  } catch (error) {
    console.error("Error deleting expense:", error);
  } finally {
    setShowModal(false);
    setSelectedId(null);
  }
};

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-6">💸 Expense Tracker</h1>

      {/* Add Expense Form */}
      <div className="mb-6">
        <ExpenseForm onAdd={addExpense} />
      </div>

      {/* Expense List */}
      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <ExpenseList expenses={expenses} onDelete={deleteExpense} />
      )}

      {/* Summary */}
      <div className="mt-8">
        <Summary expenses={expenses} />
      </div>
    </div>
  );
}
