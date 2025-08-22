require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoute = require('./routes/auth');
const txRoute = require('./routes/transactions');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req,res)=> res.send('Expense Tracker API OK'));

app.use('/api/auth', authRoute);
app.use('/api/transactions', txRoute);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ DB connection error', err);
    process.exit(1);
  });
