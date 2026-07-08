const db = require("../config/db");

// CREATE
exports.create = async (data) => {
    const {
        branch_id,
        department_id,
        stop_code,
        stop_description,
        stop_description_lang,
        color,
        is_productive,
        flag
    } = data;

    const [result] = await db.execute(
        `INSERT INTO STOP_CODES 
    (branch_id,department_id,stop_code,stop_description,stop_description_lang,color,is_productive,flag)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            branch_id,
            department_id,
            stop_code,
            stop_description,
            stop_description_lang,
            color,
            1,
            1 // flag
        ]
    );

    return result;
};

// GET ALL (Pagination + Search)
exports.getAll = async (page, limit, search, flag) => {
    const offset = (page - 1) * limit;
    let query = `SELECT stop_codes_id,stop_code,stop_description,stop_description_lang,color,flag FROM STOP_CODES WHERE stop_description_lang LIKE ? ORDER BY stop_codes_id ASC`;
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
        "SELECT a.*,b.branch_name_eng as branch_name,c.department_name_eng as department_name FROM STOP_CODES a, BRANCH b, DEPARTMENT c WHERE a.branch_id=b.branch_id and a.department_id=c.department_id and stop_codes_id=?",
        [id]
    );
    return rows;
};

// UPDATE
exports.update = async (req) => {

    const { branch_id, department_id, stop_code, stop_description, stop_description_lang, color } = req.body;
    const id = req.params.id;

    const [result] = await db.execute(
        `UPDATE STOP_CODES SET 
    branch_id=?, department_id=?, stop_code=?, stop_description=?, stop_description_lang=?, color=?
    WHERE stop_codes_id=?`,
        [
            branch_id,
            department_id,
            stop_code,
            stop_description,
            stop_description_lang,
            color,
            id,
        ]
    );
    return result;
};

// DELETE
exports.delete = async (id) => {
    await db.execute(
        "DELETE FROM STOP_CODES WHERE stop_codes_id=?",
        [id]
    );
};

// CHECK BY BRANCH CODE
exports.findByCode = async (stop_code) => {
    const [rows] = await db.execute(
        "SELECT * FROM STOP_CODES WHERE stop_code=?",
        [stop_code]
    );

    return rows[0];
};

exports.updateStatus = async (id, flag) => {
    await db.execute(
        "UPDATE STOP_CODES SET flag=? WHERE stop_codes_id=?",
        [flag, id]
    );
};
