
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

let users = [];

app.get('/', (req,res)=>res.send('API running'));

app.post('/register', (req, res) => {
  const { username, password } = req.body;
  users.push({ username, password, likes: 0 });
  res.json({ message: 'ok' });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: 'error' });

  const token = jwt.sign({ username }, 'secret');
  res.json({ token, username });
});

app.get('/top', (req, res) => {
  res.json(users.sort((a,b)=>b.likes-a.likes).slice(0,10));
});

app.post('/like', (req, res) => {
  const { username } = req.body;
  const user = users.find(u => u.username === username);
  if (user) user.likes += 5;
  res.json(user);
});

app.listen(4000, ()=>console.log('running on 4000'));
