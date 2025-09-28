import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';    
import cors from 'cors';
import chatbotRoutes from './routes/chatbot.route.js';

const app = express()
dotenv.config();

const port = process.env.PORT || 3000
 
//Middileware 
app.use(express.json());
app.use(cors())

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true, 
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log("Connection Failed", err));

app.get('/', (req, res) => {
  res.send('Hello World!')
})

//Define Routes
app.use('/bot/v1', chatbotRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
