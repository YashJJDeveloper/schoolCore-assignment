const instituteTypeandModuleModel = require("../../../src/models/institute-type-modules-models/institute-type-modules-model.js");

// Service to get all institute types with their modules
const getAllInstituteTypeModules = async () => {
  return await instituteTypeandModuleModel.getAllInstituteTypeModules();
};

// Service to get institute type with modules by ID
const getAllInstituteTypeModulesById = async (id) => {
  return await instituteTypeandModuleModel.getAllInstituteTypeModulesById(id);
};

//Service to add institute type with modules
const addInstituteTypeModule = async (type_id, module_id, is_enabled) => {
  return await instituteTypeandModuleModel.addInstituteTypeModule(type_id, module_id, is_enabled);

  
};


// Service to update institute type with modules
const updateInstituteTypeModule = async (type_id, module_id, is_enabled) => {
  return await instituteTypeandModuleModel.updateInstituteTypeModule(type_id, module_id, is_enabled);
};

// Service to delete institute type with modules
const deleteInstituteTypeModule = async (type_id) => {
  return await instituteTypeandModuleModel.deleteInstituteTypeModule(type_id);
};

module.exports = {
    getAllInstituteTypeModules,
  getAllInstituteTypeModulesById,
  addInstituteTypeModule,
  updateInstituteTypeModule,
  deleteInstituteTypeModule 
};