import { useEffect, useState } from "react";
import { notifyError, notifySuccess } from "../common/AppToaster";
import GenericCrudTable, { Column } from "../common/GenericCrudTable";
import PageMeta from "../common/PageMeta";
import { Link, useNavigate } from "react-router";
import { APPLICATION_NAME, ITEMS_PER_PAGE } from "../../constants";
import { EmployeeAPI } from "../../api/employeeApi";
import { useAuth } from "../../context/AuthContext";
import { DesignationAPI } from "../../api/designationApi";

interface Employee {
  id: number;
  employee_id: number;
  branch_id: string;
  department_id: string;
  department: string;
  employee_code: string;
  employee_name_eng: string;
  employee_name_lang: string;
  designation_id: string;
  designation: string;
  user_level: string;
  salary: string;
  password: string;
  confirm_password: string;
  flag: number;
}

function EmployeeList() {
  const [items, setItems] = useState<Employee[]>([]);
  const navigate = useNavigate();
  const { user } = useAuth();
  const ename = user?.employee_name_eng;
  const [employeeId, setEmployeeId] = useState<any>(0);
  const [designationId, setDesignationId] = useState<any>(0);
  useEffect(() => {
    if (user?.employee_name_eng) {
      loadEmployeeList();
      getEmployeeId();
    }
  }, [user]);

  const getEmployeeId = async () => {
    try {
      const response = await EmployeeAPI.getEmployeeDetails(ename);
      setEmployeeId(response.data.employee_id);
      setDesignationId(response.data.designation_id);
    } catch (error: any) {
      notifyError("Error loading employee ID: " + error.message, {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const loadEmployeeList = async () => {
    try {
      const response = await EmployeeAPI.getAll();
      setItems(response.data || []);
    } catch (error: any) {
      notifyError("Error loading employee list: " + error.message, {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  /*const loadDesignationByName = async () => {
    try {
      const response = await EmployeeAPI.getDesignationByName(ename);
      const designation = response.data[0];
      console.log(designation);
    } catch (error: any) {
      notifyError("Error loading designation: " + error.message, {
        duration: 4000,
        position: "top-right",
      });
    }
  };
*/

  const columns: Column<Employee>[] = [
    {
      key: "employee_code",
      label: "Employee Code",
      title: "Employee Code",
    },
    {
      key: "employee_name_eng",
      label: "Employee Name",
      title: "Employee Name",
    },
    { key: "designation", label: "Designation", title: "Designation" },
    { key: "department", label: "Department", title: "Department" },
    //{ key: "user_level", label: "User Level", title: "User Level" },
  ];

  const handleEdit = (item: Employee) => {
    navigate("/employee/edit/" + item.id);
  };

  const handleDelete = async (item: Employee) => {
    if (item && item.id > 0) {
      await EmployeeAPI.delete(item.id)
        .then((response) => {
          if (response.status === 200) {
            notifySuccess(response.data.message, {
              duration: 4000,
              position: "top-right",
            });
            loadEmployeeList();
          }
        })
        .catch(() => {
          notifyError("Error deleting employee.", {
            duration: 4000,
            position: "top-right",
          });
        });
    }
  };

  const handleStatusChange = async (item: Employee) => {
    const flag = { flag: 1 - item.flag };
    await EmployeeAPI.updateStatus(item.id, flag)
      .then((response) => {
        if (response.status === 200) {
          notifySuccess(response.data.message, {
            duration: 4000,
            position: "top-right",
          });
          loadEmployeeList();
        }
      })
      .catch(() => {
        notifyError("Error updating status.", {
          duration: 4000,
          position: "top-right",
        });
      });
  };

  return (
    <div className="container mx-auto">
      <div>
        <PageMeta title={APPLICATION_NAME} description="Manage Employee" />
        <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
          Manage Employee
          <div className="text-right flex float-end">
            <span className="flex items-center gap-5">
              <Link
                to={"/employee/create"}
                className="inline-flex items-center justify-center gap-2 rounded-lg transition  px-4 py-3 text-sm bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300 "
              >
                Add Employee
              </Link>
            </span>
          </div>
        </h3>
        {items.length === 0 ? (
          <p>Loading ...</p>
        ) : (
          <GenericCrudTable<Employee>
            data={items}
            columns={columns}
            hasFlag={false}
            hasSearch={true}
            itemsPerPage={ITEMS_PER_PAGE}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
            // Custom conditions for each row:
            hasEdit={(row) => (row.employee_id > 4 && (row.employee_id == employeeId || row.designation_id < designationId))}  // Only non-admin rows can be edited
            hasDelete={(row) => (row.employee_id > 4 && (row.employee_id == employeeId || row.designation_id < designationId))}               // Only inactive rows can be deleted
          />
        )}
      </div>
    </div>
  );
}

export default EmployeeList;
