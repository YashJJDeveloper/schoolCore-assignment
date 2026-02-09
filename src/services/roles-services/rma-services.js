const rmaModel = require("../../../src/models/roles-models/roles-model.js");

const getAllRolesModulesAccessByRoleName = async (name) => {
   return await rmaModel.getAllRolesModulesAccessByRoleName(name);
};

module.exports = {
    getAllRolesModulesAccessByRoleName,
};