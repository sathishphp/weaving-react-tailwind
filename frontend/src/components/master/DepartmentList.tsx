import { useEffect, useState } from "react";
import { notifyError, notifySuccess } from "../common/AppToaster";
import GenericCrudTable, { Column } from "../common/GenericCrudTable";
import PageMeta from "../common/PageMeta";
import { Link, useNavigate } from "react-router";
import { APPLICATION_NAME, ITEMS_PER_PAGE } from "../../constants";
import { DepartmentAPI } from "../../api/departmentApi";

interface Department {
  id: number;
  department_code: string;
  department_name_eng: string;
  department_name_lang: string;
  flag: number;
}

function DepartmentList() {
  const [items, setItems] = useState<Department[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadDepartmentList();
  }, []);

  const loadDepartmentList = async () => {
    try {
      const response = await DepartmentAPI.getAll();
      setItems(response.data || []);
    } catch (error: any) {
      notifyError("Error loading shed list: " + error.message, {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const columns: Column<Department>[] = [
    {
      key: "department_code",
      label: "Department Code",
      title: "Department Code",
    },
    {
      key: "department_name_eng",
      label: "Department Name",
      title: "Department Name",
    },
    { key: "department_name_lang", label: "Department Name (Lang)", title: "Department Name (Lang)" },
  ];

  const handleEdit = (item: Department) => {
    navigate("/department/edit/" + item.id);
  };

  const handleDelete = async (item: Department) => {
    if (item && item.id > 0) {
      await DepartmentAPI.delete(item.id)
        .then((response) => {
          if (response.status === 200) {
            notifySuccess(response.data.message, {
              duration: 4000,
              position: "top-right",
            });
            loadDepartmentList();
          }
        })
        .catch(() => {
          notifyError("Error deleting department.", {
            duration: 4000,
            position: "top-right",
          });
        });
    }
  };

  const handleStatusChange = async (item: Department) => {
    const flag = { flag: 1 - item.flag };
    await DepartmentAPI.updateStatus(item.id, flag)
      .then((response) => {
        if (response.status === 200) {
          notifySuccess(response.data.message, {
            duration: 4000,
            position: "top-right",
          });
          loadDepartmentList();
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
        <PageMeta title={APPLICATION_NAME} description="Manage Department" />
        <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
          Manage Department
          <div className="text-right flex float-end">
            <span className="flex items-center gap-5">
              <Link
                to={"/department/create"}
                className="inline-flex items-center justify-center gap-2 rounded-lg transition  px-4 py-3 text-sm bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300 "
              >
                Add Department
              </Link>
            </span>
          </div>
        </h3>
        {items.length === 0 ? (
          <p>Loading ...</p>
        ) : (
          <GenericCrudTable<Department>
            data={items}
            columns={columns}
            hasFlag={true}
            hasSearch={true}
            itemsPerPage={ITEMS_PER_PAGE}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        )}
      </div>
    </div>
  );
}

export default DepartmentList;
