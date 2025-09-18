import React, { useEffect, useState } from 'react'
import ExpenseList from './components/ExpenseList'
import AddExpenseForm from './components/AddExpenseForm'
import Summary from './components/Summary'
import API from './api'
import "./App.css"


export default function App() {
const [expenses, setExpenses] = useState([])


const fetchExpenses = async () => {
const res = await API.get('/expenses')
setExpenses(res.data)
}


useEffect(() => { fetchExpenses() }, [])


const addExpense = async (expense) => {
const res = await API.post('/expenses', expense)
setExpenses(prev => [res.data, ...prev])
}


const deleteExpense = async (id) => {
await API.delete(`/expenses/${id}`)
setExpenses(prev => prev.filter(e => e._id !== id))
}


return (
<div className="min-h-screen bg-gradient-to-r from-purple-200 to-pink-100 p-6">
<div className="max-w-5xl mx-auto">
<h1 className="text-3xl font-bold mb-4">Expense Tracker</h1>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="md:col-span-2">
<AddExpenseForm onAdd={addExpense} />
<ExpenseList expenses={expenses} onDelete={deleteExpense} />
</div>
<div>
<Summary expenses={expenses} />
</div>
</div>
</div>
</div>
)
}
