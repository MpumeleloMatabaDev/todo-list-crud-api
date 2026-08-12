import express from 'express'; //Call the Express framework tool from node modules so we can use it

const app = express(); // Initialize server application object
const PORT = 3000; // define our door number (Port 3000)

app.use(express.json()); // telling Express to automatically parse incoming JSON data blocks

app.get('/', (req, res) => { // the endpoint(GET/), sends backa JSON object describing your new project
  res.json({
    "name": "Task API",
    "version": "1.0",
    "endpoints": ["/tasks"]
  });
});

app.get('/health', (req, res) => { //the health check endpoint(GET/health), returns the simple verification object to show the backend is alive
  res.json({ "status": "ok"});
});

app.listen(PORT, () => { // telling server to start listening to incoming traffic on the designated port
  console.log(`Server is happily running on http://localhost:${PORT}`);
});