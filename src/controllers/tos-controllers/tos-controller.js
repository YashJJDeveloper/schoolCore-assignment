const tosServices =  require("../../../src/services/tos-services/tos-services.js");

// Controller to get the Terms of Service
const getTOS = async (req, res) => {
  try {
    const tos = await tosServices.getTOS();
    res.status(200).json(tos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Controller to add new Terms of Service
const addTOS = async (req, res) => {
  try {
    const { tos_name, tos_type, institute_type_id, tos_version, expiry_date, tos_status } = req.body;
    const newTOS = await tosServices.addTOS( tos_name, tos_type, institute_type_id, tos_version, expiry_date, tos_status );
    res.status(201).json(newTOS);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Controller to update Terms of Service by ID
const updateTOS = async (req, res) => {
  try {
    const { tos_id } = req.params;
    const { tos_name, tos_type, institute_type_id, tos_version, expiry_date, tos_status } = req.body;
    const updatedTOS = await tosServices.updateTOS( tos_id, tos_name, tos_type, institute_type_id, tos_version, expiry_date, tos_status );
    res.status(200).json(updatedTOS);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Controller to delete Terms of Service by ID
const deleteTOS = async (req, res) => {
  try {
    const { tos_id } = req.params;
    const deletedTOS = await tosServices.deleteTOS(tos_id);
    res.status(200).json(deletedTOS);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getTOS,
  addTOS,
  updateTOS,
  deleteTOS,
};