const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Set the view engine to EJS
app.set('view engine', 'ejs');

// Tell Express where to find the EJS templates
app.set('views', path.join(__dirname, 'views'));

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Handle GET requests to the home page
app.get('/', (req, res) => {
  // Data to be passed to the EJS template
  const dynamicData = {
    pageTitle: 'Server-Side Rendering',
    message: 'Fill out the form to see server-side processing!'
  };

  // Render the EJS template and send the generated HTML to the browser
  res.render('index', dynamicData);
});

// Handle POST requests from the form submission
app.post('/submit', (req, res) => {
  const { name, email } = req.body;

  console.log(`Received form submission:
  Name: ${name}
  Email: ${email}
  `);

  // Send a success message back to the user
  res.send(`
    <h1>Success!</h1>
    <p>Thank you, ${name}. We received your information.</p>
    <a href="/">Go Back</a>
  `);
});

// Start the server
app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
