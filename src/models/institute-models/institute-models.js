const db = require("../../../src/db/db.js");

// Query to get all institutions

const getAllInstitutes = async () => {
  const result = await db.query("SELECT * FROM institution");
  return result.rows;
};

// Query to get an institution by ID
const getInstituteById = async (id) => {
  const result = await db.query("SELECT * FROM institution WHERE id = $1", [
    id,
  ]);
  return result.rows[0];
};

// Query to get intitutions and their enabled modules by joining institution, institute_types, and institute_type_modules tables
const getInstitutesWithEnabledModules = async () => {
  const result = await db.query(
    `SELECT
   institution.id,
	institute_types.type_name,
   institution.name,
   modules.module_key,
   modules.module_name,
   institute_type_modules.is_enabled AS is_enabled
FROM institution 
JOIN institute_types 
   ON institute_types.type_id = institution.institute_type_id
JOIN institute_type_modules 
   ON institute_type_modules.type_id = institute_types.type_id
JOIN modules 
   ON modules.module_id = institute_type_modules.module_id
ORDER BY institution.name, modules.module_key;`
  );
  return result.rows;
};

// Query to get institutions and their enabled modules by institution ID
const getInstituteWithEnabledModulesById = async (id) => {
  const result = await db.query(
    `SELECT
   institution.id,
    institute_types.type_name,
   institution.name,
    modules.module_key,
    modules.module_name,
    institute_type_modules.is_enabled AS is_enabled
FROM institution 
JOIN institute_types 
   ON institute_types.type_id = institution.institute_type_id
JOIN institute_type_modules 
   ON institute_type_modules.type_id = institute_types.type_id
JOIN modules 
   ON modules.module_id = institute_type_modules.module_id
WHERE institution.institute_type_id = $1
ORDER BY institution.name, modules.module_key;`,
    [id]
  );
  return result.rows;
};

// Query to get modules that can be enabled for an institution by institution name
const getModulesForInstitutionByName = async (name) => {
  const result = await db.query(
    `SELECT
    institution.name,
   modules.module_key,
   modules.module_name,
   institute_type_modules.is_enabled AS is_enabled
FROM institution 
JOIN institute_types 
   ON institute_types.type_id = institution.institute_type_id
JOIN institute_type_modules 
   ON institute_type_modules.type_id = institute_types.type_id
JOIN modules 
   ON modules.module_id = institute_type_modules.module_id
AND institute_type_modules.is_enabled<> 'lock_disabled'
WHERE institution.name = $1
ORDER BY institution.name, modules.module_key`,
    [name]
  );
  return result.rows;
};

//Query to get institutions and terms of service by institution ID
const getInstituteWithTOSById = async (id) => {
  const result = await db.query(
    `SELECT
   institution.id,
    institute_types.type_name,
   institution.name,
   terms_of_service.tos_name,
   terms_of_service.tos_type,
   terms_of_service.tos_version,
   terms_of_service.expiry_date,
   terms_of_service.tos_status
FROM institution
JOIN institute_types 
   ON institute_types.type_id = institution.institute_type_id
JOIN terms_of_service
   ON terms_of_service.institute_type_id = institute_types.type_id
WHERE institution.institute_type_id = $1
ORDER BY institution.name;`,
    [id]
   
  );
  return result.rows;
};

// Query to add a new institution
const addInstitute = async (
  institution_type,
  name,
  status,
  
  institute_type_id
) => {
  const result = await db.query(
    "INSERT INTO institution ( institution_type, name, status,  institute_type_id) VALUES ($1, $2, $3, $4) RETURNING *",
    [institution_type, name, status,  institute_type_id]
  );
  return result.rows[0];
};

// Query to update an institution by ID
const updateInstitute = async (
  id,
  institution_type,
  name,
  status,
  
  institute_type_id
) => {
  const result = await db.query(
    "UPDATE institution SET institution_type = $1, name = $2, status = $3,  institute_type_id = $4 WHERE id = $5 RETURNING *",
    [institution_type, name, status,  institute_type_id, id]
  );
  return result.rows[0];
};

// Query to delete an institution by ID
const deleteInstitute = async (id) => {
  const result = await db.query(
    "DELETE FROM institution WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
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
