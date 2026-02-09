const express = require('express');
const router = express.Router();
const instituteTypeController = require("../../../src/controllers/institute-type-controllers/institute-type-controller.js");

// Route to get all institute types
router.get("/get-institute-type", instituteTypeController.getAllInstituteTypes);

// Route to get an institute type by ID
router.get('/get-institute-type-by-id/:id', instituteTypeController.getInstituteTypeById);

// Route to add a new institute type
router.post('/add-institute-type', instituteTypeController.addInstituteType);

// Route to update an institute type by ID
router.put('/update-institute-type/:id', instituteTypeController.updateInstituteType);

// Route to delete an institute type by ID
router.delete('/delete-institute-type/:id', instituteTypeController.deleteInstituteType);

module.exports = router;