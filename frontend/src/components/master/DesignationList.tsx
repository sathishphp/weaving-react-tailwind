import { useEffect, useState } from "react";
import { notifyError, notifySuccess } from "../common/AppToaster";
import GenericCrudTable, { Column } from "../common/GenericCrudTable";
import PageMeta from "../common/PageMeta";
import { Link, useNavigate } from "react-router";
import { APPLICATION_NAME, ITEMS_PER_PAGE } from "../../constants";
import { DesignationAPI } from "../../api/designationApi";

interface Designation {
  id: number;
  designation_id?: number;
  branch: string;
  branch_id: number;
  department: string;
  department_id: number;
  designation_code: string;
  designation_name_eng: string;
  designation_name_lang: string;
  flag: number;
}

function DesignationList() {
  const [items, setItems] = useState<Designation[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadDesignationList();
  }, []);

  const loadDesignationList = async () => {
    try {
      const response = await DesignationAPI.getAll();
      setItems(response.data || []);
    } catch (error: any) {
      notifyError("Error loading designation list: " + error.message, {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const columns: Column<Designation>[] = [
    { key: "branch", label: "Branch", title: "Branch" },
    { key: "department", label: "Department", title: "Department" },
    {
      key: "designation_code",
      label: "Designation Code",
      title: "Designation Code",
    },
    {
      key: "designation_name_eng",
      label: "Designation Name",
      title: "Designation Name",
    },
  ];

  const handleEdit = (item: Designation) => {
    navigate("/designation/edit/" + item.id);
  };

  const handleDelete = async (item: Designation) => {
    const id = item.id;
    if (item && id > 0) {
      await DesignationAPI.delete(id)
        .then((response) => {
          if (response.status === 200) {
            notifySuccess(response.data.message, {
              duration: 4000,
              position: "top-right",
            });
            loadDesignationList();
          }
        })
        .catch(() => {
          notifyError("Error deleting designation.", {
            duration: 4000,
            position: "top-right",
          });
        });
    }
  };

  const handleStatusChange = async (item: Designation) => {
    const id = item.designation_id ? item.designation_id : item.id;
    const flag = { flag: 1 - item.flag };
    await DesignationAPI.updateStatus(id, flag)
      .then((response) => {
        if (response.status === 200) {
          notifySuccess(response.data.message, {
            duration: 4000,
            position: "top-right",
          });
          loadDesignationList();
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
        <PageMeta title={APPLICATION_NAME} description="Manage Designation" />
        <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
          Manage Designation
          <div className="text-right flex float-end">
            <span className="flex items-center gap-5">
              <Link
                to={"/designation/create"}
                className="inline-flex items-center justify-center gap-2 rounded-lg transition  px-4 py-3 text-sm bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300 "
              >
                Add Designation
              </Link>
            </span>
          </div>
        </h3>
        {items.length === 0 ? (
          <p>Loading ...</p>
        ) : (
          <GenericCrudTable<Designation>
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

export default DesignationList;
