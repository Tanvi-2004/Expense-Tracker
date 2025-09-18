import React, { useState } from 'react'

export default function AddExpenseForm({ onAdd }) {
const [title, setTitle] = useState('')
const [amount, setAmount] = useState('')
const [category, setCategory] = useState('Other')
const [date, setDate] = useState(new Date().toISOString().slice(0,10))


const submit = (e) => {
e.preventDefault()
if (!title || !amount) return alert('Enter title and amount')
onAdd({ title, amount: Number(amount), category, date })
setTitle(''); setAmount(''); setCategory('Other'); setDate(new Date().toISOString().slice(0,10))
}


return (
<form onSubmit={submit} className="bg-white p-4 rounded shadow mb-4">
<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="p-2 border rounded" />
<input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Amount" type="number" className="p-2 border rounded" />
<select value={category} onChange={e=>setCategory(e.target.value)} className="p-2 border rounded">
<option>Food</option>
<option>Transport</option>
<option>Shopping</option>
<option>Rent</option>
<option>Other</option>
</select>
<input value={date} onChange={e=>setDate(e.target.value)} type="date" className="p-2 border rounded" />
</div>
<div className="mt-3">
<button className="px-4 py-2 rounded bg-blue-600 text-white">Add Expense</button>
</div>
</form>
)
}