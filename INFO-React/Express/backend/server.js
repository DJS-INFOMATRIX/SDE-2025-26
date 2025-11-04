import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store
let users = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', age: 25 },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', age: 30 },
  { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', age: 28 }
];

let nextId = 4;

app.get('/users', (req, res) => {
  res.status(200).json({
    success: true,
    count: users.length,
    data: users
  });
});

// READ - Get single user by ID
app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  
  // Find user with matching ID
  let user = null;
  for (let i = 0; i < users.length; i++) {
    if (users[i].id === id) {
      user = users[i];
      break;
    }
  }

  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User with ID ${id} not found`
    });
  }

  res.status(200).json({
    success: true,
    data: user
  });
});

// CREATE - Create a new user
app.post('/users', (req, res) => {
  const name = req.body.name;
  const email = req.body.email;
  const age = req.body.age;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name and email'
    });
  }

  // Check if email already exists
  let emailExists = false;
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      emailExists = true;
      break;
    }
  }
  
  if (emailExists) {
    return res.status(400).json({
      success: false,
      message: 'Email already exists'
    });
  }

  const newUser = {
    id: nextId++,
    name,
    email,
    age: age || null
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: newUser
  });
});

// UPDATE - Update user by ID
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  
  // Find the index of the user with matching ID
  let userIndex = -1;
  for (let i = 0; i < users.length; i++) {
    if (users[i].id === id) {
      userIndex = i;
      break;
    }
  }

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `User with ID ${id} not found`
    });
  }

  // Update fields if provided in request body, otherwise keep existing values
  if (req.body.name) {
    users[userIndex].name = req.body.name;
  }
  if (req.body.email) {
    users[userIndex].email = req.body.email;
  }
  if (req.body.age) {
    users[userIndex].age = req.body.age;
  }
  // ID cannot be changed
  users[userIndex].id = id;

  res.status(200).json({
    success: true,
    message: 'User updated successfully',
    data: users[userIndex]
  });
});

// DELETE - Delete user by ID
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  
  // Find the index of the user with matching ID
  let userIndex = -1;
  for (let i = 0; i < users.length; i++) {
    if (users[i].id === id) {
      userIndex = i;
      break;
    }
  }

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `User with ID ${id} not found`
    });
  }

  // Remove the user from array and store it
  const deletedUser = users[userIndex];
  users.splice(userIndex, 1);

  res.status(200).json({
    success: true,
    message: 'User deleted successfully',
    data: deletedUser
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start Server
const server = app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  console.log(`Press Ctrl+C to stop the server`);
});

