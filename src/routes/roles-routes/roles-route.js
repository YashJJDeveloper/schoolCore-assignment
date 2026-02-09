const rolesController = require("../../../src/controllers/roles-controllers/roles-controller.js");
const express = require('express');
const router = express.Router();

// Route to get all roles
router.get("/get-all-roles", rolesController.getAllRoles);

// Route to get a role by ID
router.get('/get-role-by-id/:id', rolesController.getRoleById);

// Route to add a new role
router.post('/add-role', rolesController.addRole);

// Route to update a role by ID
router.put('/update-role/:id', rolesController.updateRole);

// Route to delete a role by ID
router.delete('/delete-role/:id', rolesController.deleteRole);

module.exports = router;