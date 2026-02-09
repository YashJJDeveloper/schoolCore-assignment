const rmaService = require('../../../src/services/roles-services/rma-services.js');

const getAllRolesModulesAccessByRoleName = async (req, res) => {
    try {
        const result = await rmaService.getAllRolesModulesAccessByRoleName(req, res);
        res.json(result);
    } catch (error) {
        console.error("Error fetching roles modules access:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = {
    getAllRolesModulesAccessByRoleName,
};