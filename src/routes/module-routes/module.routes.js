const moduleController = require("../../../src/controllers/module-controllers/module-controllers.js");
const express = require('express');
const router = express.Router();

// Route to get all modules
router.get('/get-modules', moduleController.getAllModules);

// Route to get a module by ID
router.get('/get-module-by-id/:id', moduleController.getModuleById);

// Route to add a new module
router.post('/add-module', moduleController.addModule);

// Route to update a module by ID
router.put('/update-module/:id', moduleController.updateModule);

// Route to delete a module by ID
router.delete('/delete-module/:id', moduleController.deleteModule);

module.exports = router;

