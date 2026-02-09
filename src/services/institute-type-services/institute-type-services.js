const instituteTypeModels = require("../../../src/models/institute-type-models/institute-type-models.js");

// Service to get all institute types
const getAllInstituteTypes = async () => {
  return await instituteTypeModels.getAllInstituteTypes();
};

// Service to get an institute type by ID
const getInstituteTypeById = async (id) => {
  return await instituteTypeModels.getInstituteTypeById(id);
};

// Service to add a new institute type
const addInstituteType = async (type_name, description) => {
  return await instituteTypeModels.addInstituteType(type_name, description);
};

// Service to update an institute type by ID
const updateInstituteType = async (id, type_name, description) => {
  return await instituteTypeModels.updateInstituteType(id, type_name, description);
};

// Service to delete an institute type by ID
const deleteInstituteType = async (id) => {
  return await instituteTypeModels.deleteInstituteType(id);
};

module.exports = {
  getAllInstituteTypes,
  getInstituteTypeById,
  addInstituteType,
    updateInstituteType,
    deleteInstituteType,
}