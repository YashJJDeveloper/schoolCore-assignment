const instituteModels = require("../../../src/models/institute-models/institute-models.js");

// Service to get all institutions
const getAllInstitutes = async () => {
  return await instituteModels.getAllInstitutes();
};

// Service to get an institution by ID
const getInstituteById = async (id) => {
  return await instituteModels.getInstituteById(id);
};

// Service to get institutions and their enabled modules
const getInstitutesWithEnabledModules = async () => {
  return await instituteModels.getInstitutesWithEnabledModules();
};

// Service to get modules for an institution by name
const getModulesForInstitutionByName = async (name) => {
  return await instituteModels.getModulesForInstitutionByName(name);
};

// Service to get an institution and its enabled modules by ID
const getInstituteWithEnabledModulesById = async (id) => {
  return await instituteModels.getInstituteWithEnabledModulesById(id);
};

// Service to get an institution with its TOS by ID
const getInstituteWithTOSById = async (id) => {
  return await instituteModels.getInstituteWithTOSById(id);
};

// Sevevice to add an institution
const addInstitute = async (
  institution_type,
  name,
  status,
  institute_type_id
) => {
  return await instituteModels.addInstitute(
    institution_type,
    name,
    status,
    institute_type_id
  );
};

// Servce to update an institution by ID

const updateInstitute = async (
  id,
  institution_type,
  name,
  status,
  institute_type_id
) => {
  return await instituteModels.updateInstitute(
    id,
    institution_type,
    name,
    status,
    institute_type_id
  );
};

// Service to delete an institution by ID
const deleteInstitute = async (id) => {
  return await instituteModels.deleteInstitute(id);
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
