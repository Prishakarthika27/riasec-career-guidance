const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000; // Allow dynamic port for deployment

// Serve all files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Middleware to parse incoming JSON
app.use(express.json());

// Temporary in-memory storage (can later connect to a database)
let savedResults = [];

// Route to save RIASEC test results
app.post('/save-results', (req, res) => {
  const { result, recommendations } = req.body;

  if (!result || !recommendations) {
    return res.status(400).json({ message: 'Invalid data received.' });
  }

  console.log('🎯 Received RIASEC Result:', result);
  console.log('🎯 Recommendations:', recommendations);

  savedResults.push({ 
    result, 
    recommendations, 
    timestamp: new Date().toISOString() 
  });

  res.json({ message: 'Result saved successfully!' });
});

// Route to view all saved results
app.get('/view-results', (req, res) => {
  res.json(savedResults);
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});









