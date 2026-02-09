const express = require('express');
// const router = express.Router();
const app = express();
const port = 3200;

// Middleware to parse JSON bodies
app.use(express.json());

// Route imports
// const instituteRoutes = require('./src/routes/institute-routes/institute-routes.js');


// Using routes
app.use('/institutes', require('./src/routes/institute-routes/institute-routes.js'));
app.use('/institute-types', require('./src/routes/institute-type-routes/institute-type-routes.js'));
app.use('/institute-type-modules', require('./src/routes/institute-type-module-routes/institute-type-module-routes.js'));
app.use('/modules', require('./src/routes/module-routes/module.routes.js'));
app.use('/tos', require('./src/routes/tos-routes/tos-routes.js'));
app.use('/roles', require('./src/routes/roles-routes/roles-route.js'));
app.use('/rma', require('./src/routes/roles-routes/rma-routes.js'));


// port listening
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});