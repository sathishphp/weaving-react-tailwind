const db = require("../config/db");

// CREATE
exports.create = async (data) => {
    const {
        branch_id,
        department_id,
        design_name_eng,
        description,
        shade,
        picks_inch,
        cpicks_inch,
        ends_inch,
        total_ends,
        reed_space,
        reed_count,
        gsm,
        flag
    } = data;

    const [result] = await db.execute(
        `INSERT INTO design 
    (branch_id,department_id,design_name_eng,description,shade,picks_inch,cpicks_inch,ends_inch,total_ends,reed_space,reed_count,gsm,flag)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            branch_id,
            department_id,
            design_name_eng,
            description,
            shade,
            picks_inch,
            cpicks_inch,
            ends_inch,
            total_ends,
            reed_space,
            reed_count,
            gsm,
            flag
        ]
    );

    return result;
};

// GET ALL (Pagination + Search)
exports.getAll = async (page, limit, search, flag) => {
    const offset = (page - 1) * limit;
    let query = `SELECT * FROM DESIGN WHERE design_name_eng LIKE ? ORDER BY design_id ASC`;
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
        "SELECT * FROM DESIGN WHERE design_id=?",
        [id]
    );
    return rows;
};

// UPDATE
exports.update = async (req) => {

    const { branch_id, department_id, design_name_eng, description, shade, picks_inch, cpicks_inch, ends_inch, total_ends, reed_space, reed_count, gsm, flag } = req.body;
    const id = req.params.id;

    const [result] = await db.execute(
        `UPDATE DESIGN SET 
    branch_id=?, department_id=?, design_name_eng=?, description=?, shade=?, picks_inch=?, cpicks_inch=?, ends_inch=?, total_ends=?, reed_space=?, reed_count=?, gsm=?, flag=?
    WHERE design_id=?`,
        [
            branch_id,
            department_id,
            design_name_eng,
            description,
            shade,
            picks_inch,
            cpicks_inch,
            ends_inch,
            total_ends,
            reed_space,
            reed_count,
            gsm,
            flag,
            id,
        ]
    );
    return result;
};

// DELETE
exports.delete = async (id) => {
    await db.execute(
        "DELETE FROM DESIGN WHERE design_id=?",
        [id]
    );
};

// CHECK BY BRANCH CODE
exports.findByCode = async (design_name_eng) => {
    const [rows] = await db.execute(
        "SELECT * FROM DESIGN WHERE design_name_eng=?",
        [design_name_eng]
    );

    return rows[0];
};

exports.updateStatus = async (id, flag) => {
    await db.execute(
        "UPDATE DESIGN SET flag=? WHERE design_id=?",
        [flag, id]
    );
};
