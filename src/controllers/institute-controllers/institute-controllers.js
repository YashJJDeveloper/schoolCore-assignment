const instituteService = require("../../../src/services/institute-services/institute-services.js");

// Controller to get all institutions
const getAllInstitutes = async (req, res) => {
  try {
    const institutes = await instituteService.getAllInstitutes();
    res.status(200).json(institutes);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch institutes" });
  }
};

// Controller to get an institution by ID
const getInstituteById = async (req, res) => {
  const { id } = req.params;
  try {
    const institute = await instituteService.getInstituteById(id);
    res.status(200).json(institute);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch institute" });
  }
};

// Controller to get institutions with their enabled modules
const getInstitutesWithEnabledModules = async (req, res) => {
  try {
    const institutes = await instituteService.getInstitutesWithEnabledModules();
    res.status(200).json(institutes);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch institutes with enabled modules" });
  }
};

// Controller to get an institution with its enabled modules by ID
const getInstituteWithEnabledModulesById = async (req, res) => {
  const { id } = req.params;
  try {
    const institute = await instituteService.getInstituteWithEnabledModulesById(id);
    res.status(200).json(institute);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch institute with enabled modules" });
  }
};

// Controller to get modules for an institution by name
const getModulesForInstitutionByName = async (req, res) => {
  const { name } = req.params;
  try {
    const modules = await instituteService.getModulesForInstitutionByName(name);
    res.status(200).json(modules);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch modules for institution" });
  }
};

//Controller to get an institution with its TOS by ID
const getInstituteWithTOSById = async (req, res) => {
  const { id } = req.params;
  try {
    const institute = await instituteService.getInstituteWithTOSById(id);
    res.status(200).json(institute);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch institute with TOS" });
  }
};

// Controller to add a new institution
const addInstitute = async (req, res) => {
  const { institution_type,
    name,
    status,
    institute_type_id } = req.body;
  try {
    const newInstitute = await instituteService.addInstitute(institution_type,
      name,
      status,

      institute_type_id);
    res.status(201).json(newInstitute);
  } catch (error) {
    res.status(500).json({ error: "Failed to add institute" });
  }
};

// Controller to update an institution by ID
const updateInstitute = async (req, res) => {
  const { id } = req.params;
  const { institution_type,
    name,
    status,
    institute_type_id } = req.body;
  try {
    const updatedInstitute = await instituteService.updateInstitute(id, institution_type,
      name,
      status,

      institute_type_id);
    res.status(200).json(updatedInstitute);
  } catch (error) {
    res.status(500).json({ error: "Failed to update institute" });
  }
};

// Controller to delete an institution by ID
const deleteInstitute = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedInstitute = await instituteService.deleteInstitute(id);
    res.status(200).json(deletedInstitute);
  } catch (error) {
    res.status(500).json({ error: "Failed to delete institute" });
  }
};

module.exports = {
  getAllInstitutes,
  getInstituteById,
  getInstitutesWithEnabledModules,
  getInstituteWithEnabledModulesById,
  getModulesForInstitutionByName,
  addInstitute,
  updateInstitute,
  deleteInstitute,
  getInstituteWithTOSById
};