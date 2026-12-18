const studentRoutes = require('./Routes/studentRoutes');
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', studentRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Atlas Connected'))
  .catch(err => console.log(err));

// Form Page
app.get('/', (req, res) => {
  res.send(`
    <h1>Add Student</h1>
    <form action="/add-student" method="POST">
      Name: <input name="name" required><br><br>
      Age: <input name="age" type="number" required><br><br>
      Course: <input name="course" required><br><br>
      <button>Add Student</button>
    </form>
    <br><a href="/students">See All Students</a>
  `);
});

app.post('/add-student', async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.send('<h1>Student Saved!</h1><a href="/">Add Another</a> <br><br> <a href="/students">See All Students</a>');
});

app.get('/students', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));