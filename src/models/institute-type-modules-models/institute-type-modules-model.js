const db = require("../../db/db.js");

// Query to get all institutes-type-modules.

const getAllInstituteTypeModules = async () => {
  const result = await db.query("SELECT * FROM institute_type_modules");
  return result.rows;
};

// Query to get an institute-type-module by Type_ID
const getAllInstituteTypeModulesTypeId = async (type_id) => {
  const result = await db.query("SELECT * FROM institute_type_modules WHERE type_id = $1", [type_id]);
    return result.rows[0];
};

// Query to get institute-type-modules by Module_ID
const getAllInstituteTypeModulesModuleId = async (module_id) => {
  const result = await db.query("SELECT * FROM institute_type_modules WHERE module_id = $1", [module_id]);
    return result.rows[0];
};


// Query to add a new institute-type-module
const addInstituteTypeModule = async (type_id, module_id, is_enabled) => {
  const result = await db.query(
    "INSERT INTO institute_type_modules (type_id, module_id, is_enabled) VALUES ($1, $2, $3) RETURNING *",
    [type_id, module_id, is_enabled]
  );
  return result.rows[0];
};

// Query to update an institute-type-module by Type_ID
const updateInstituteTypeModule = async (type_id, module_id, is_enabled) => {
  const result = await db.query(
    "UPDATE institute_type_modules SET module_id = $1, is_enabled = $2  WHERE type_id = $3 RETURNING *",
    [module_id, is_enabled, type_id]
  );
  return result.rows[0];
};

// Query to delete an institute-type-module by Type_ID
const deleteInstituteTypeModule = async (type_id) => {
  const result = await db.query("DELETE FROM institute_type_modules WHERE type_id = $1 RETURNING *", [type_id]);
  return result.rows[0];
};

module.exports = {
  getAllInstituteTypeModules,
  getAllInstituteTypeModulesTypeId,
  getAllInstituteTypeModulesModuleId,
  addInstituteTypeModule,
  updateInstituteTypeModule,
  deleteInstituteTypeModule
};