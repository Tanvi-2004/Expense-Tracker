import React, { useMemo } from 'react'
import { Pie } from 'react-chartjs-2'
import "./Summary.css"

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
ChartJS.register(ArcElement, Tooltip, Legend)

export default function Summary({ expenses }) {
  const byCategory = useMemo(()=>{
    const map = {}
    expenses.forEach(e=>{ map[e.category] = (map[e.category]||0) + Number(e.amount) })
    return map
  }, [expenses])

  const labels = Object.keys(byCategory)
  const data = labels.map(l=>byCategory[l])
  const total = data.reduce((s,n)=>s+n,0)
   const colors = [ 
    "#F59E0B", 
    "#10B981", 
    "#EC4899",
    "#3B82F6", 
    "#8B5CF6", 
        
  ];

  const chartData = { labels, datasets: [{ data, backgroundColor: labels.map((_, i) => colors[i % colors.length]) }] }

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold text-center">Summary</h2>
      <p className="mt-2 text-center">Total spent: <strong>{total}</strong></p>
      {labels.length>0 ? <div className="mt-3"><Pie data={chartData} /></div> : <p className="mt-3">No data</p>}
    </div>
  )
}
