const db = require("../config/db");

exports.create = async (employee) => {
    const [result] = await db.execute(
        `INSERT INTO employee 
        (branch_id,department_id,employee_code,employee_name_eng,employee_name_lang,designation_id,user_level,password,confirm_password,salary,flag)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            employee.branch_id,
            employee.department_id,
            employee.employee_code,
            employee.employee_name_eng,
            employee.employee_name_eng,
            employee.designation_id,
            employee.user_level,
            employee.password,
            employee.confirm_password,
            employee.salary,
            1 // flag
        ]
    );
    return result;
};

exports.login = async (employee_code, password) => {
    const [rows] = await db.execute(
        "select a.employee_id,a.branch_id,a.employee_code,a.employee_name_eng,a.designation_id,b.branch_name_eng as branch_name,d.designation_name_eng as designation from `employee` as a join branch as b on a.branch_id = b.branch_id join designation as d on a.designation_id = d.designation_id WHERE employee_code = ? and password = ?",
        [employee_code, password]
    );
    return rows[0];
};

exports.findByEmployeeCode = async (employee_code) => {
    const [rows] = await db.execute(
        "SELECT * FROM employee WHERE employee_code=?",
        [employee_code]
    );
    return rows[0];
};

exports.findEmployeeDetails = async (employee_name) => {
    const [rows] = await db.execute(
        "SELECT employee_id,designation_id FROM employee WHERE employee_name_eng=?",
        [employee_name]
    );
    return rows[0];
};

/* exports.findDesignationByName = async (employee_name) => {
    const [rows] = await db.execute(
        "SELECT designation_id FROM employee WHERE employee_name_eng=?",
        [employee_name]
    );
    return rows[0];
}; */

exports.getAll = async () => {
    const [rows] = await db.execute("SELECT branch.branch_name_eng as branch,department.department_name_eng as department,designation.designation_name_eng as designation,CONCAT(employee_code,' - ',employee_name_eng) AS display,employee.employee_id as id,employee.* FROM employee JOIN branch ON branch.branch_id = employee.branch_id JOIN department ON department.department_id = employee.department_id JOIN designation ON designation.designation_id = employee.designation_id  ORDER BY employee_id ASC");
    return rows;
}

exports.findById = async (id) => {
    const [rows] = await db.execute(
        `select 
        a.employee_id,
        a.branch_id,
        a.user_level,
        a.password,
        a.confirm_password,
        a.salary,
        b.branch_name_eng as branch_name,
        a.employee_code,
        a.employee_name_eng,
        a.designation_id,
        d.designation_name_eng as designation,
        a.department_id,
        c.department_name_eng as department_name	 
        from employee as a 
        join branch as b on a.branch_id = b.branch_id 
        join department as c on a.department_id = c.department_id 
        join designation as d on a.designation_id = d.designation_id 
        WHERE a.employee_id=?`,
        [id]
    );
    return rows;
};

exports.delete = async (id) => {
    const [rows] = await db.execute(
        "DELETE FROM employee WHERE employee_id=?",
        [id]
    );
    return rows;
};

exports.update = async (req) => {

    const { branch_id, department_id, employee_code, employee_name_eng, designation_id, user_level, salary, password, confirm_password } = req.body;
    const id = req.params.id;

    const [result] = await db.execute(
        `UPDATE employee SET 
    branch_id=?, department_id=?, employee_code=?, employee_name_eng=?, designation_id=?, user_level=?, salary=?, password=?, confirm_password=?
    WHERE employee_id=?`,
        [
            branch_id,
            department_id,
            employee_code,
            employee_name_eng,
            designation_id,
            user_level,
            salary,
            password,
            confirm_password,
            id,
        ]
    );
    return result;
};