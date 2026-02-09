const express = require('express');
const router = express.Router();
const instituteController = require("../../../src/controllers/institute-controllers/institute-controllers.js");

// Route to get all institutions
router.get("/get-all-institutes", instituteController.getAllInstitutes);

// Route to get an institution by ID
router.get('/get-institute-by-id/:id', instituteController.getInstituteById);

// Route to get institutions and their enabled modules
router.get('/get-institutes-and-modules', instituteController.getInstitutesWithEnabledModules);

// Route to get an institution and its enabled modules by ID
router.get('/get-institute-and-modules-by-id/:id', instituteController.getInstituteWithEnabledModulesById);

// Route to get modules for an institution by name
router.get('/get-modules-for-institution-by-institute-name/:name', instituteController.getModulesForInstitutionByName);

// Route to get an institution with its TOS by ID
router.get('/get-institute-with-tos-by-id/:id', instituteController.getInstituteWithTOSById);

// Route to add a new institution
router.post('/add-institute', instituteController.addInstitute);

// Route to update an institution by ID
router.put('/update-institute/:id', instituteController.updateInstitute);

// Route to delete an institution by ID
router.delete('/delete-institute/:id', instituteController.deleteInstitute);

module.exports = router;