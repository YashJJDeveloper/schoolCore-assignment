const instituteTypeandModuleService = require("../../../src/services/institute-type-module-services/institute-type-module-services.js")


// Controller to get all institute types with their modules
const getAllInstituteTypeModules = async (req, res) => {
  try {
    const instituteTypeandModule = await instituteTypeandModuleService.getAllInstituteTypeModules();
    res.status(200).json(instituteTypeandModule);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch institute types with modules" });
  }
};

// Controller to get institute type with modules by ID
const getAllInstituteTypeModulesById = async (req, res) => {
  const { id } = req.params;
  try {
    const instituteTypeandModule = await instituteTypeandModuleService.getAllInstituteTypeModulesById(id);
    res.status(200).json(instituteTypeandModule);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch institute type with modules" });
  }
};

//Controller to add institute type with modules
 const addInstituteTypeModule = async (req, res) => {
   const { type_id, module_id, is_enabled } = req.body;
   try {
     const newInstituteTypeModule = await instituteTypeandModuleService.addInstituteTypeModule(type_id, module_id, is_enabled);
     res.status(201).json(newInstituteTypeModule);
   } catch (error) {
     res.status(500).json({ error: "Failed to add institute type with modules" });
   }
 };

// Controller to update institute type with modules
 const updateInstituteTypeModule = async (req, res) => {
   const { id } = req.params;
   const { module_id, is_enabled } = req.body;
   try {
     const updatedInstituteTypeModule = await instituteTypeandModuleService.updateInstituteTypeModule(id, module_id, is_enabled);
     res.status(200).json(updatedInstituteTypeModule);
   } catch (error) {
     res.status(500).json({ error: "Failed to update institute type with modules" });
   }
 };

// Controller to delete institute type with modules
 const deleteInstituteTypeModule = async (req, res) => {
   const { id } = req.params;
   try {
     const deletedInstituteTypeModule = await instituteTypeandModuleService.deleteInstituteTypeModule(id);
     res.status(200).json(deletedInstituteTypeModule);
   } catch (error) {
     res.status(500).json({ error: "Failed to delete institute type with modules" });
   }
 }

module.exports = {
  getAllInstituteTypeModules,
  getAllInstituteTypeModulesById,
  addInstituteTypeModule,
  updateInstituteTypeModule,
  deleteInstituteTypeModule
};
      