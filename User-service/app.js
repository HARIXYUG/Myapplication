const express = require('express')
const dotenv = require ('dotenv')
dotenv.config()

app=express()
app.use(express.json());


const PORT=3001;


let users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', age: 30 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25 }
];

let nextId = 3;

app.post('/api/users', (req, res) => {
    const { name, email, age } = req.body;
    
    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: 'Please provide name and email'
        });
    }
    
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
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

app.get('/api/users', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Users retrieved successfully',
        data: users,
    });
});

app.listen(PORT, () => {
  console.log(`Server up and Running on PORT : ${PORT}`);
});