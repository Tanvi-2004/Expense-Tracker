require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const expensesRoutes = require('./routes/expenses');


const app = express();
app.use(cors());
app.use(express.json());


const PORT = process.env.PORT || 5000;


connectDB(process.env.MONGODB_URI);


app.use('/api/expenses', expensesRoutes);


app.get('/', (req, res) => res.send('Expense Tracker API'));


app.listen(PORT, () => console.log(`Server running on port ${PORT}`))