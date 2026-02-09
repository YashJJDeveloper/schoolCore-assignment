const moduleServices = require("../../../src/services/module-services/module-services.js");


// Controller to get all modules
const getAllModules = async (req, res) => {
  try {
    const modules = await moduleServices.getAllModules();
    res.status(200).json(modules);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch modules" });
  }
};

// Controller to get module by ID
const getModuleById = async (req, res) => {
  const { id } = req.params;
  try {
    const module = await moduleServices.getModuleById(id);
    res.status(200).json(module);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch module" });
  }
};

// Controller to add a new module
const addModule = async (req, res) => {
  const { module_key, module_name } = req.body;
  try {
    const newModule = await moduleServices.addModule(module_key, module_name);
    res.status(201).json(newModule);
  } catch (error) {
    res.status(500).json({ error: "Failed to add module" });
  }
};

// Controller to update a module by ID
const updateModule = async (req, res) => {
  const { id } = req.params;
  const { module_key, module_name } = req.body;
  try {
    const updatedModule = await moduleServices.updateModule(id, module_key, module_name);
    res.status(200).json(updatedModule);
  } catch (error) {
    res.status(500).json({ error: "Failed to update module" });
  }
};

// Controller to delete a module by ID
const deleteModule = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedModule = await moduleServices.deleteModule(id);
    res.status(200).json(deletedModule);
  } catch (error) {
    res.status(500).json({ error: "Failed to delete module" });
  }
};

module.exports = {
  getAllModules,
  getModuleById,
  addModule,
  updateModule,
  deleteModule,
};