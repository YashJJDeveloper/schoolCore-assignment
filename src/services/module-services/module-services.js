const moduleModels = require("../../../src/models/modules-models/modules-models.js");

// Service to get all modules
const getAllModules = async () => {
  return await moduleModels.getAllModules();
};

// Service to get module by ID
const getModuleById = async (id) => {
  return await moduleModels.getModuleById(id);
};

// Service to add a new module
const addModule = async (module_key, module_name) => {
  return await moduleModels.addModule(module_key, module_name);
};

// Service to update a module by ID
const updateModule = async (id, module_key, module_name) => {
  return await moduleModels.updateModule(id, module_key, module_name);
};

// Service to delete a module by ID
const deleteModule = async (id) => {
  return await moduleModels.deleteModule(id);
};

module.exports = {
  getAllModules,
  getModuleById,
  addModule,
  updateModule,
  deleteModule,
};