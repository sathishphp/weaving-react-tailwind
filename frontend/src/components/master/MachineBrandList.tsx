import { useEffect, useState } from "react";
import { notifyError, notifySuccess } from "../common/AppToaster";
import GenericCrudTable, { Column } from "../common/GenericCrudTable";
import PageMeta from "../common/PageMeta";
import { Link, useNavigate } from "react-router";
import { APPLICATION_NAME, ITEMS_PER_PAGE } from "../../constants";
import { MachineBrandAPI } from "../../api/machineBrandApi";

interface MachineBrand {
  id: number;
  machine_brand_code: string;
  machine_brand_name_eng: string;
  department_name: string;
  flag: number;
}

function MachineBrandList() {
  const [items, setItems] = useState<MachineBrand[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadMachineBrandList();
  }, []);

  const loadMachineBrandList = async () => {
    try {
      const response = await MachineBrandAPI.getAll();
      setItems(response.data || []);
    } catch (error: any) {
      notifyError("Error loading machine brand list: " + error.message, {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const columns: Column<MachineBrand>[] = [
    {
      key: "machine_brand_code",
      label: "Machine Brand Code",
      title: "Machine Brand Code",
    },
    {
      key: "machine_brand_name_eng",
      label: "Machine Brand Name",
      title: "Machine Brand Name",
    },
    { key: "department_name", label: "Department Name", title: "Department Name" },
  ];

  const handleEdit = (item: MachineBrand) => {
    navigate("/machine-brand/edit/" + item.id);
  };

  const handleDelete = async (item: MachineBrand) => {
    if (item && item.id > 0) {
      await MachineBrandAPI.delete(item.id)
        .then((response) => {
          if (response.status === 200) {
            notifySuccess(response.data.message, {
              duration: 4000,
              position: "top-right",
            });
            loadMachineBrandList();
          }
        })
        .catch(() => {
          notifyError("Error deleting machine brand.", {
            duration: 4000,
            position: "top-right",
          });
        });
    }
  };

  const handleStatusChange = async (item: MachineBrand) => {
    const flag = { flag: 1 - item.flag };
    await MachineBrandAPI.updateStatus(item.id, flag)
      .then((response) => {
        if (response.status === 200) {
          notifySuccess(response.data.message, {
            duration: 4000,
            position: "top-right",
          });
          loadMachineBrandList();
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
        <PageMeta title={APPLICATION_NAME} description="Manage Machine Brand" />
        <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
          Manage Machine Brand
          <div className="text-right flex float-end">
            <span className="flex items-center gap-5">
              <Link
                to={"/machine-brand/create"}
                className="inline-flex items-center justify-center gap-2 rounded-lg transition  px-4 py-3 text-sm bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300 "
              >
                Add Machine Brand
              </Link>
            </span>
          </div>
        </h3>
        {items.length === 0 ? (
          <p>Loading ...</p>
        ) : (
          <GenericCrudTable<MachineBrand>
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

export default MachineBrandList;
