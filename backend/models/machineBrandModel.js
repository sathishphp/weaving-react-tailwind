const db = require("../config/db");

// CREATE
exports.create = async (data) => {
    const {
        machine_brand_code,
        machine_brand_name_eng,
        department_id,
    } = data;
    console.log(data);
    const [result] = await db.execute(
        `INSERT INTO machine_brand 
    (machine_brand_code,machine_brand_name_eng,machine_brand_name_lang,department_id,flag)
    VALUES (?, ?, ?, ?, ?)`,
        [
            machine_brand_code,
            machine_brand_name_eng,
            machine_brand_name_eng,
            department_id,
            1 // flag
        ]
    );

    return result;
};

// GET ALL (Pagination + Search)
exports.getAll = async (page, limit, search, flag) => {
    const offset = (page - 1) * limit;
    let query = `SELECT a.machine_brand_id as id,a.machine_brand_code,a.machine_brand_name_eng,a.machine_brand_name_lang,b.department_name_eng as department_name,b.department_id,a.flag FROM machine_brand a JOIN department b on a.department_id = b.department_id WHERE machine_brand_code LIKE ? ORDER BY machine_brand_id DESC`;
    let params = [`%${search}%`];
    if (flag !== undefined) {
        query += " AND flag=?";
        params.push(flag);
    }
    query += " LIMIT ? OFFSET ?";
    params.push(parseInt(limit), parseInt(offset));

    const [rows] = await db.execute(query, params)
    return rows;
};

// GET ONE
exports.getById = async (id) => {
    const [rows] = await db.execute(
        "SELECT a.machine_brand_id as id,a.machine_brand_code,a.machine_brand_name_eng,a.machine_brand_name_lang,b.department_name_eng as department_name,b.department_id,a.flag FROM machine_brand a JOIN department b on a.department_id = b.department_id WHERE machine_brand_id =?",
        [id]
    );
    return rows;
};

// UPDATE
exports.update = async (req) => {

    const { machine_brand_code, machine_brand_name_eng, department_id } = req.body;
    const id = req.params.id;

    const [result] = await db.execute(
        `UPDATE machine_brand SET 
    machine_brand_code=?, machine_brand_name_eng=?, machine_brand_name_lang=?, department_id=?
    WHERE machine_brand_id=?`,
        [
            machine_brand_code,
            machine_brand_name_eng,
            machine_brand_name_eng,
            department_id,
            id,
        ]
    );
    return result;
};

// DELETE
exports.delete = async (id) => {
    await db.execute(
        "DELETE FROM machine_brand WHERE machine_brand_id=?",
        [id]
    );
};

// CHECK BY SHED CODE
exports.findByCode = async (machine_brand_code) => {
    const [rows] = await db.execute(
        "SELECT * FROM machine_brand WHERE machine_brand_code=?",
        [machine_brand_code]
    );

    return rows[0];
};

exports.updateStatus = async (id, flag) => {
    await db.execute(
        "UPDATE machine_brand SET flag=? WHERE machine_brand_id=?",
        [flag, id]
    );
};
