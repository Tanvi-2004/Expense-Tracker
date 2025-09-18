import React, { useState } from 'react'
import "./ExpenseList.css"

export default function ExpenseList({ expenses, onDelete }) {
const [confirm, setConfirm] = useState({ open:false, id:null })
return (
<div className="bg-white p-4 rounded shadow">
<h2 className="text-xl font-semibold mb-2">Expenses</h2>
<table className="w-full text-left">
<thead>
<tr>
<th>Title</th><th>Amount</th><th>Category</th><th>Date</th><th></th>
</tr>
</thead>
<tbody>
{expenses.map(e=> (
<tr key={e._id} className="border-t">
<td>{e.title}</td>
<td>{e.amount}</td>
<td>{e.category}</td>
<td>{new Date(e.date).toLocaleDateString()}</td>
<td>
<button onClick={()=>setConfirm({open:true,id:e._id})} className="text-red-600">Delete</button>
</td>
</tr>
))}
</tbody>
</table>


{confirm.open && (
<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30">
<div className="bg-white p-4 rounded">
<p>Delete this expense?</p>
<div className="mt-2 flex gap-2">
<button onClick={()=>{onDelete(confirm.id); setConfirm({open:false,id:null})}} className="px-3 py-1 bg-red-600 text-white rounded">Yes</button>
<button onClick={()=>setConfirm({open:false,id:null})} className="px-3 py-1 border rounded">Cancel</button>
</div>
</div>
</div>
)}
</div>
)
}