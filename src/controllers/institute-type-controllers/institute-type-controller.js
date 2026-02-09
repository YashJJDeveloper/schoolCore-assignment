const instituteTypeServices = require("../../../src/services/institute-type-services/institute-type-services.js");

// Controller to get all institute types
const getAllInstituteTypes = async (req, res) => {
  try {
    const instituteTypes = await instituteTypeServices.getAllInstituteTypes();
    res.status(200).json(instituteTypes);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch institute types" });
  }
}; 

// Controller to get an institute type by ID
const getInstituteTypeById = async (req, res) => {
  const { id } = req.params;
  try {
    const instituteType = await instituteTypeServices.getInstituteTypeById(id);
    res.status(200).json(instituteType);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch institute type" });
  }
};

// Controller to add a new institute type
const addInstituteType = async (req, res) => {
  const { type_name, description } = req.body;
  try {
    const newInstituteType = await instituteTypeServices.addInstituteType(type_name, description);
    res.status(201).json(newInstituteType);
  } catch (error) {
    res.status(500).json({ error: "Failed to add institute type" });
  }
};

// Controller to update an institute type by ID
const updateInstituteType = async (req, res) => {
  const { id } = req.params;
  const { type_name, description } = req.body;
  try {
    const updatedInstituteType = await instituteTypeServices.updateInstituteType(id, type_name, description);
    res.status(200).json(updatedInstituteType);
  } catch (error) {
    res.status(500).json({ error: "Failed to update institute type" });
  }
};

// Controller to delete an institute type by ID
const deleteInstituteType = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedInstituteType = await instituteTypeServices.deleteInstituteType(id);
    res.status(200).json(deletedInstituteType);
  } catch (error) {
    res.status(500).json({ error: "Failed to delete institute type" });
  }
};

module.exports = {
  getAllInstituteTypes,
  getInstituteTypeById,
  addInstituteType,
  updateInstituteType,
  deleteInstituteType,
};