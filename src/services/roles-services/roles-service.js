const rolesModel = require("../../../src/models/roles-models/roles-model.js");

// Service to get all roles
const getAllRoles = async () => {
  return await rolesModel.getAllRoles();
};

// Service to get a role by ID
const getRoleById = async (id) => {
  return await rolesModel.getRoleById(id);
};

// Service to add a new role
const addRole = async (role_key, role_name) => {
  return await rolesModel.addRole(role_key, role_name);
};

// Service to update a role by ID
const updateRole = async (id, role_key, role_name) => {
  return await rolesModel.updateRole(id, role_key, role_name);
};

// Service to delete a role by ID
const deleteRole = async (id) => {
  return await rolesModel.deleteRole(id);
};

module.exports = {
  getAllRoles,
  getRoleById,
  addRole,
  updateRole,
  deleteRole
};