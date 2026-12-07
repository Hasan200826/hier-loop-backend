import express from 'express';
import cors from 'cors';
import 'dotenv/config'
import { MongoClient } from 'mongodb';
const port = process.env.PORT || 8000

const app = express();
// middleware
app.use(cors());
app.use(express.json());

// add database connection code here
const client = new MongoClient(`mongodb://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@ac-7wvgkyi-shard-00-00.gskeftb.mongodb.net:27017,ac-7wvgkyi-shard-00-01.gskeftb.mongodb.net:27017,ac-7wvgkyi-shard-00-02.gskeftb.mongodb.net:27017/?ssl=true&replicaSet=atlas-41bbb8-shard-0&authSource=admin`);
export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

const clientConnection= await connectToMongoDB();
const db= clientConnection.db('hier-loop');
const user = db.collection('user');
const jobs = db.collection('jobs');

app.get('/',(req,res)=>{
  res.send('hellow backend world')
})

app.get('/users',async(req,res)=>{
  const corsur = user.find({});
  const results =await corsur.toArray();
  res.send(results);
});

// jobs related api
app.get('/jobs',async(req,res)=>{
  const corsur = jobs.find({});
  const results =await corsur.toArray();
  res.send(results);
});

// 
app.post('/jobs',async(req,res)=>{
  const newJob = req.body;
  console.log(newJob);
  const result = await jobs.insertOne(newJob);
  res.send(result);
  
})


app.listen(port,()=>{
  console.log(`Server is running on port ${port}`);
})