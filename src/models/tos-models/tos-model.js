const db = require("../../db/db.js");

// Query to get the Terms of Service
const getTOS = async () => {
  const result = await db.query("SELECT * FROM terms_of_service");
  return result.rows[0];
};

// Query to add new Terms of Service
const addTOS = async ( tos_name, tos_type, institute_type_id, tos_version, expiry_date, tos_status ) => {
  const result = await db.query(
    "INSERT INTO terms_of_service (tos_name, tos_type, institute_type_id, tos_version, expiry_date, tos_status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
    [ tos_name, tos_type, institute_type_id, tos_version, expiry_date, tos_status]
  );
  return result.rows[0];
};

// Query to update Terms of Service by ID
const updateTOS = async ( tos_id, tos_name, tos_type, institute_type_id, tos_version, expiry_date, tos_status ) => {
  const result = await db.query(
    "UPDATE terms_of_service SET tos_name = $1, tos_type = $2, institute_type_id = $3, tos_version = $4, expiry_date = $5, tos_status = $6 WHERE tos_id = $7 RETURNING *",
    [ tos_name, tos_type, institute_type_id, tos_version, expiry_date, tos_status, tos_id ]
  );
  return result.rows[0];
};

// Query to delete Terms of Service by ID
const deleteTOS = async (tos_id) => {
  const result = await db.query("DELETE FROM terms_of_service WHERE tos_id = $1 RETURNING *", [tos_id]);
  return result.rows[0];
};

module.exports = {
  getTOS,
  addTOS,
  updateTOS,
  deleteTOS,
};