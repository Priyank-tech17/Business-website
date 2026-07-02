const express = require('express'); 
const dotenv = require('dotenv');
const connectDB = require('./database/db'); //database file
const userRoutes = require('../backend/routes/user'); //routes file
const inquiryRoutes = require("./routes/inquiry"); //routes file
const cors = require('cors');
dotenv.config({ path: './config/config.env' });
const youtubeRoutes = require("../backend/routes/youtubeRoutes")

const app = express(); //initiate express() so server creates

app.use(cors());

app.use(express.json());

connectDB();

app.use('/', userRoutes);

app.use("/", inquiryRoutes);

app.use("/",youtubeRoutes)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server Running on Port ${PORT}`);
});