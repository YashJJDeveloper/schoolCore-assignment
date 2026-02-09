const rmaController = require("../../../src/controllers/roles-controllers/rma-controller.js");
const express = require('express');
const router = express.Router();

// Route to get all roles modules access by role name
router.get('/get-roles-modules-access-by-role-name/:name', rmaController.getAllRolesModulesAccessByRoleName);

module.exports = router;