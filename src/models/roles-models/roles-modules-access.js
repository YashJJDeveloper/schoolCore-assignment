const db = require("../../../src/db/db.js");

const getAllRolesModulesAccessByRoleName = async (name) => {
 const result = await db.query(
   `SELECT DISTINCT
    i.name        AS institution_name,
    r.role_name,
    m.module_key
FROM institution i

JOIN institute_types it
    ON it.type_id = i.institute_type_id

JOIN institute_type_modules itm
    ON itm.type_id = it.type_id
  AND itm.is_enabled IN ('lock_enabled', 'can_enable')

JOIN modules m
    ON m.module_id = itm.module_id

JOIN role_module_access rma
    ON rma.module_id = m.module_id
   AND rma.can_access = true

JOIN school_roles r
    ON r.role_id = rma.role_id

WHERE i.name = $1
ORDER BY r.role_name, m.module_key;`,
   [name]
 );
 return result.rows;
};

module.exports = {
    getAllRolesModulesAccessByRoleName,
};