const db = require("../config/db");

// CREATE
exports.create = async (data) => {
    const {
        branch_id,
        department_id,
        supplier_code,
        supplier_name_eng,
        warp_supplier,
        weft_supplier,
        sizing_supplier
    } = data;

    const [result] = await db.execute(
        `INSERT INTO SUPPLIER 
    (branch_id,department_id,supplier_code,supplier_name_eng,supplier_name_lang,warp_supplier,weft_supplier,sizing_supplier,flag)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?,?)`,
        [
            branch_id,
            department_id,
            supplier_code,
            supplier_name_eng,
            supplier_name_eng,
            warp_supplier,
            weft_supplier,
            sizing_supplier,
            1 // flag
        ]
    );

    return result;
};

// GET ALL (Pagination + Search)
exports.getAll = async (page, limit, search, flag) => {
    const offset = (page - 1) * limit;
    let query = `SELECT a.supplier_id as id,a.branch_id,a.department_id,b.branch_name_eng as branch_name,c.department_name_eng as department_name,supplier_code,supplier_name_eng,warp_supplier,weft_supplier,sizing_supplier,a.flag FROM SUPPLIER a,BRANCH b,DEPARTMENT c WHERE a.branch_id=b.branch_id and a.department_id=c.department_id and supplier_code LIKE ? ORDER BY supplier_id ASC`;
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
        "SELECT a.*,b.branch_name_eng as branch_name,c.department_name_eng as department_name FROM SUPPLIER a, BRANCH b, DEPARTMENT c WHERE a.branch_id=b.branch_id and a.department_id=c.department_id and supplier_id=?",
        [id]
    );
    return rows;
};

// UPDATE
exports.update = async (req) => {

    const { branch_id, department_id, supplier_code, supplier_name_eng, warp_supplier, weft_supplier, sizing_supplier } = req.body;
    const id = req.params.id;

    const [result] = await db.execute(
        `UPDATE SUPPLIER SET 
    branch_id=?, department_id=?, supplier_code=?, supplier_name_eng=?, warp_supplier=?, weft_supplier=?, sizing_supplier=?
    WHERE supplier_id=?`,
        [
            branch_id,
            department_id,
            supplier_code,
            supplier_name_eng,
            warp_supplier,
            weft_supplier,
            sizing_supplier,
            id,
        ]
    );
    return result;
};

// DELETE
exports.delete = async (id) => {
    await db.execute(
        "DELETE FROM SUPPLIER WHERE supplier_id=?",
        [id]
    );
};

// CHECK BY BRANCH CODE
exports.findByCode = async (supplier_code) => {
    const [rows] = await db.execute(
        "SELECT * FROM SUPPLIER WHERE supplier_code=?",
        [supplier_code]
    );

    return rows[0];
};

exports.updateStatus = async (id, flag) => {
    await db.execute(
        "UPDATE SUPPLIER SET flag=? WHERE supplier_id=?",
        [flag, id]
    );
};
