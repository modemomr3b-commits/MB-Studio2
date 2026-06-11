
import express from 'express';
import fs from 'fs';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const DB_FILE = './database.json';

function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({items: [], quotes: []}, null, 2));
  }
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

app.get('/api/data', (req,res)=>{
  res.json(readDB());
});

app.post('/api/data', (req,res)=>{
  writeDB(req.body);
  res.json({success:true});
});

app.listen(3001, ()=> console.log('API running on 3001'));
