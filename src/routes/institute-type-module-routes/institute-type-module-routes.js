const exress = require('express');
const router = exress.Router();
const instituteTypeModuleController = require("../../../src/controllers/institute-type-module-controllers/institute-type-module.js");

// Route to get all institute types with their modules
router.get("/get-institute-type-and-modules", instituteTypeModuleController.getAllInstituteTypeModules);

// Route to get an institute type with modules by ID
router.get('/get-institute-type-and-modules-by-id/:id', instituteTypeModuleController.getAllInstituteTypeModules);

// Route to add a new institute type with modules
router.post('/add-institute-type-module', instituteTypeModuleController.addInstituteTypeModule);

// Route to update an institute type with modules
router.put('/update-institute-type-module/:id', instituteTypeModuleController.updateInstituteTypeModule);

// Route to delete an institute type with modules
router.delete('/delete-institute-type-module/:id', instituteTypeModuleController.deleteInstituteTypeModule);

module.exports = router;