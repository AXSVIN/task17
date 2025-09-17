const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


let users = [];
let idCounter = 1;


app.post('/', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: 'Name is required' });

  const newUser = { id: idCounter++, name };
  users.push(newUser);

  res.json({ message: 'User created successfully', user: newUser });
});


app.get('/', (req, res) => {
  res.json(users);
});


app.put('/:id', (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  const user = users.find((u) => u.id === parseInt(id));
  if (!user) return res.status(404).json({ message: 'User not found' });

  user.name = name || user.name;

  res.json({ message: 'User updated successfully', user });
});


app.delete('/:id', (req, res) => {
  const { id } = req.params;
  users = users.filter((u) => u.id !== parseInt(id));

  res.json({ message: 'User deleted successfully' });
});


app.listen(3000, () => {
  console.log('http://localhost:3000');
});
