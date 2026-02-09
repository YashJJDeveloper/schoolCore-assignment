const db = require("../../db/db.js");

// Query to get all institute types.
const getAllInstituteTypes = async () => {
  const result = await db.query("SELECT * FROM institute_types");
  return result.rows;
}

// Query to get an institute type by ID
const getInstituteTypeById = async (type_id) => {
  const result = await db.query("SELECT * FROM institute_types WHERE type_id = $1", [type_id]);
  return result.rows[0];
}

// Query to add a new institute type
const addInstituteType = async (type_name) => {
  const result = await db.query(
    "INSERT INTO institute_types (type_name) VALUES ($1) RETURNING *",
    [type_name]
  );
  return result.rows[0];
};

// Query to update an institute type by ID
const updateInstituteType = async (type_id, type_name) => {
  const result = await db.query(
    "UPDATE institute_types SET type_name = $1  WHERE id = $2 RETURNING *",
    [type_name, type_id]
  );
  return result.rows[0];
};

// Query to delete an institute type by ID
const deleteInstituteType = async (type_id) => {
  const result = await db.query("DELETE FROM institute_type WHERE id = $1 RETURNING *", [type_id]);
  return result.rows[0];
};

module.exports = {
  getAllInstituteTypes,
  getInstituteTypeById,
  addInstituteType,
  updateInstituteType,
  deleteInstituteType,
};