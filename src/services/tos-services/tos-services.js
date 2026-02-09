const tosModels = require("../../../src/models/tos-models/tos-model.js");

// Service to get the Terms of Service
const getTOS = async () => {
  return await tosModels.getTOS();
};

// Service to add new Terms of Service
const addTOS = async ( tos_name, tos_type, institute_type_id, tos_version, expiry_date, tos_status ) => {
  return await tosModels.addTOS( tos_name, tos_type, institute_type_id, tos_version, expiry_date, tos_status );
};

// Service to update Terms of Service by ID
const updateTOS = async ( tos_id, tos_name, tos_type, institute_type_id, tos_version, expiry_date, tos_status ) => {
  return await tosModels.updateTOS( tos_id, tos_name, tos_type, institute_type_id, tos_version, expiry_date, tos_status );
};

// Service to delete Terms of Service by ID
const deleteTOS = async (tos_id) => {
  return await tosModels.deleteTOS(tos_id);
};

module.exports = {
  getTOS,
  addTOS,
  updateTOS,
  deleteTOS,
};