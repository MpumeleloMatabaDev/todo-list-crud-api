//Stage 0 starts
import express from 'express'; //Call the Express framework tool from node modules so we can use it
import swaggerUi from 'swagger-ui-express';
import fs from 'fs'; // Built-in Node tool to read files

// Read openapi.json file map cleanly
const swaggerDocument = JSON.parse(fs.readFileSync('./openapi.json', 'utf8'));

const app = express(); // Initialize server application object
const PORT = 3000; // define our door number (Port 3000)


app.use(express.json()); // telling Express to automatically parse incoming JSON data blocks

//Serve the interactive documentation playground at /docs
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

//Stage 1 starts
app.get('/', (req, res) => { // the endpoint(GET/), sends backa JSON object describing your new project
  res.json({
    "name": "Task API",
    "version": "1.0",
    "endpoints": ["/tasks"]
  });
});

//Stage 1 ends
app.get('/health', (req, res) => { //the health check endpoint(GET/health), returns the simple verification object to show the backend is alive
  res.json({ "status": "ok"});
});

// Stage 2 PASTE THE STAGE 2 MOCK DATABASE AND GET ROUTES RIGHT HERE

// Mock Database Array pre-filled with 3 example tasks
let tasks = [
  {id: 1, title: "Enroll in FlyRank Backend Engineering Cohort", done: true},
  {id: 2, title: "Complete all assignments for cohort", done: false},
  {id: 3, title: "Graduate from FlyRank Backend Engineering Cohort", done: false},
];

//GET /tasks - returns the whole list
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

//GET /tasks/:id - returns one specific task
app.get('/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id); //Convert URL string to a number

  //Look for a task whose id matches taskid
  const foundTask = tasks.find((task) => task.id === taskId);


if (foundTask) {
  // If the task exists, send it back with the standard 200 OK
  res.json(foundTask);
} else {
  // If the task is missing, change the status code to 404!
  res.status(404).json({ error: `Task ${taskId} not found` }); // Professional 404 JSON error
}
});

// Stage 3 POST ROUTE
// POST /tasks - Creates a brand new task with input validation
app.post('/tasks', (req, res) => {
  const {title} = req.body; //Grab the title sent from the browser

  // Rule: If title is missing or empty, reject it instantly!
  if(!title || title.trim() === "") {
    return res.status(400).json({ error: "Title is required and cnnot be empty"});
  }

  // Calculate the next free number ID
  const newId = tasks.length + 1;

  // Create the new task object (settling "done" to false automatically)
  const newTask = {
    id: newId,
    title: title,
    done: false
  };

  //Push the newly created task into our array database
  tasks.push(newTask);

  //Return the new task back to the user with a 201 Created receipt status! 
  res.status(201).json(newTask);
});

// Stage 4: full CRUD

// PUT /tasks/:id - Updates a task's title or done status
app.put('/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id);
  const { title, done } = req.body;

  const task = tasks.find((t) => t.id === taskId);

  // Rule: If task doesn't exist -> 404 Not Found
  if (!task) {
    return res.status(404).json({ error: `Task ${taskId} not found` });
  }

  // Rule: If body has no valid properties to update -> 400 Bad Request
  if (title === undefined && done === undefined) {
    return res.status(400).json({ error: "Invalid or empty update body"});
  }

  // Update properties if provided
  if (title !== undefined) task.title = title;
  if (done !== undefined) task.done = done;

  res.json(task);
});

// DELETE /tasks/:id - Removes a task completely
app.delete('/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id);
  const taskExists = tasks.some((t) => t.id === taskId);

  // Rule: If task doesn't exist -> 404 Not Found
  if (!taskExists) {
    return res.status(404).json({ error: `Task ${taskId} not found` });
  }
  
  // Filter out the task
  tasks = tasks.filter((t) => t.id !== taskId);

  // Status 204 means success with nothing left to say (empty body)
  res.status(204).send();
});

app.listen(PORT, () => { // telling server to start listening to incoming traffic on the designated port
  console.log(`Server is happily running on http://localhost:${PORT}`);
});