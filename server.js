const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb+srv://toshkanov:<ulugbek12>@cluster0.mzurew8.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("MongoDB ulandi"))
  .catch(err => console.log(err));

app.use('/brands', require('./routes/brandRoutes'));
app.use('/models', require('./routes/modelRoutes'));
app.use('/phones', require('./routes/phoneRoutes'));
app.use('/customers', require('./routes/customerRoutes'));
app.use('/orders', require('./routes/orderRoutes'));
app.use('/order-details', require('./routes/orderDetailRoutes'));

app.listen(5000, () => console.log("Server 3000-portda ishga tushdi"));