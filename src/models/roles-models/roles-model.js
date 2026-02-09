const db = require("../../../src/db/db.js");

// Query to get all roles
const getAllRoles = async () => {
  const result = await db.query("SELECT * FROM school_roles");
  return result.rows;
};

//Query to get a role by ID
const getRoleById = async (id) => {
  const result = await db.query("SELECT * FROM school_roles WHERE role_id = $1", [
    id,
  ]);
  return result.rows[0];
};

// Query to add a new role
const addRole = async (role_key, role_name) => {
  const result = await db.query(
    "INSERT INTO school_roles (role_key, role_name) VALUES ($1, $2) RETURNING *",
    [role_key, role_name]
  );
  return result.rows[0];
};

// Query to update a role by ID
const updateRole = async (id, role_name) => {
  const result = await db.query(
    "UPDATE school_roles SET role_key = $1, role_name = $2 WHERE role_id = $3 RETURNING *",
    [role_key, role_name, id]
  );
  return result.rows[0];
};

// Query to delete a role by ID
const deleteRole = async (id) => {
  const result = await db.query("DELETE FROM school_roles WHERE role_id = $1 RETURNING *",
     [id]);
  return result.rows[0];
};

module.exports = {
  getAllRoles,
  getRoleById,
  addRole,
  updateRole,
  deleteRole,
};