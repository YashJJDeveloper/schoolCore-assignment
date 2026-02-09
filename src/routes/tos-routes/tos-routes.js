const tosController = require("../../../src/controllers/tos-controllers/tos-controller.js");
const express = require('express');
const router = express.Router();

// Route to get the Terms of Service
router.get('/get-tos', tosController.getTOS);

// Route to add new Terms of Service
router.post('/add-tos', tosController.addTOS);

// Route to update Terms of Service by ID
router.put('/update-tos/:tos_id', tosController.updateTOS);

// Route to delete Terms of Service by ID
router.delete('/delete-tos/:tos_id', tosController.deleteTOS);

module.exports = router;