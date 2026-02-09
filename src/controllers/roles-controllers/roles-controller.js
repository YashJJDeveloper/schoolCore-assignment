const rolesServices = require("../../../src/services/roles-services/roles-service.js");

// Controller to get all roles
const getAllRoles = async (req, res) => {
  try {
    const roles = await rolesServices.getAllRoles();
    res.status(200).json(roles);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch roles" });
  }
};

// Controller to get a role by ID
const getRoleById = async (req, res) => {
  const { id } = req.params;
  try {
    const role = await rolesServices.getRoleById(id);
    res.status(200).json(role);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch role" });
  }
};

// Controller to add a new role
const addRole = async (req, res) => {
  const { role_key, role_name } = req.body;
  try {
    const newRole = await rolesServices.addRole(role_key, role_name);
    res.status(201).json(newRole);
  } catch (error) {
    res.status(500).json({ error: "Failed to add role" });
  }
};

// Controller to update a role by ID
const updateRole = async (req, res) => {
  const { id } = req.params;
  const { role_key, role_name } = req.body;
  try {
    const updatedRole = await rolesServices.updateRole(id, role_key, role_name);
    res.status(200).json(updatedRole);
  } catch (error) {
    res.status(500).json({ error: "Failed to update role" });
  }
};

// Controller to delete a role by ID
const deleteRole = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedRole = await rolesServices.deleteRole(id);
    res.status(200).json(deletedRole);
  } catch (error) {
    res.status(500).json({ error: "Failed to delete role" });
  }
};

module.exports = {
  getAllRoles,
  getRoleById,
  addRole,
  updateRole,
  deleteRole
};