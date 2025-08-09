
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

//test
app.get('/', (req, res) => {
  res.send('ًWorking');
});


let projects = []; 
let tasks = []; 


app.post('/projects', (req, res) => {
  const { name, description } = req.body;
  const newProject = { id: projects.length + 1, name, description };
  projects.push(newProject);
  res.status(201).json(newProject);
});


app.get('/projects', (req, res) => {
  res.status(200).json(projects);
});
app.post('/projects/:projectid/tasks', (req, res) => {
  const { projectid } = req.params;
  const { taskName, dueDate, status } = req.body;
  const taskId = tasks.length + 1;
  const newTask = { taskId, projectId: projectid, taskName, dueDate, status: status || 'pending' };
  tasks.push(newTask);
  res.status(201).json(newTask);
});


app.get('/projects/:projectid/tasks', (req, res) => {
  const { projectid } = req.params;
  const projectTasks = tasks.filter(task => task.projectId == projectid);
  res.status(200).json(projectTasks);
});


//edit
app.patch('/tasks/:taskid/status', (req, res) => {
  const { taskid } = req.params;
  const { status } = req.body;
  const task = tasks.find(task => task.taskId == taskid);
  if (task) {
    task.status = status;
    res.status(200).json(task);
  } else {
    res.status(404).json({ message: "Task not found" });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
