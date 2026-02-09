const db = require("../../../src/db/db.js");

// Query to get all modules
const getAllModules = async () => {
  const result = await db.query("SELECT * FROM modules");
  return result.rows;
};

// Query to get a module by ID
const getModuleById = async (id) => {
  const result = await db.query("SELECT * FROM modules WHERE module_id = $1", [
    id,
  ]);
  return result.rows[0];
};

// Query to add a new module
const addModule = async (module_key, module_name) => {
  const result = await db.query(
    "INSERT INTO modules (module_key, module_name) VALUES ($1, $2) RETURNING *",
    [module_key, module_name]
  );
  return result.rows[0];
};

// Query to update a module by ID
const updateModule = async (id, module_key, module_name) => {
  const result = await db.query(
    "UPDATE modules SET module_key = $1, module_name = $2 WHERE module_id = $3 RETURNING *",
    [module_key, module_name, id]
  );
  return result.rows[0];
};

// Query to delete a module by ID
const deleteModule = async (id) => {
  const result = await db.query("DELETE FROM modules WHERE module_id = $1 RETURNING *", [id]);
  return result.rows[0];
};

module.exports = {
  getAllModules,
  getModuleById,
  addModule,
  updateModule,
  deleteModule,
};