import { useEffect, useState } from "react";
import { notifyError, notifySuccess } from "../common/AppToaster";
import GenericCrudTable, { Column } from "../common/GenericCrudTable";
import PageMeta from "../common/PageMeta";
import { Link, useNavigate } from "react-router";
import { APPLICATION_NAME, ITEMS_PER_PAGE } from "../../constants";
import { ShedAPI } from "../../api/shedApi";

interface Shed {
  id: number;
  shed_code: string;
  shed_name_eng: string;
  branch_name: string;
  flag: number;
}

function ShedList() {
  const [items, setItems] = useState<Shed[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadShedList();
  }, []);

  const loadShedList = async () => {
    try {
      const response = await ShedAPI.getAll();
      setItems(response.data || []);
    } catch (error: any) {
      notifyError("Error loading shed list: " + error.message, {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const columns: Column<Shed>[] = [
    {
      key: "shed_code",
      label: "Shed Code",
      title: "Shed Code",
    },
    {
      key: "shed_name_eng",
      label: "Shed Name",
      title: "Shed Name",
    },
    { key: "branch_name", label: "Branch Name", title: "Branch Name" },
  ];

  const handleEdit = (item: Shed) => {
    navigate("/shed/edit/" + item.id);
  };

  const handleDelete = async (item: Shed) => {
    if (item && item.id > 0) {
      await ShedAPI.delete(item.id)
        .then((response) => {
          if (response.status === 200) {
            notifySuccess(response.data.message, {
              duration: 4000,
              position: "top-right",
            });
            loadShedList();
          }
        })
        .catch(() => {
          notifyError("Error deleting shed.", {
            duration: 4000,
            position: "top-right",
          });
        });
    }
  };

  const handleStatusChange = async (item: Shed) => {
    const flag = { flag: 1 - item.flag };
    await ShedAPI.updateStatus(item.id, flag)
      .then((response) => {
        if (response.status === 200) {
          notifySuccess(response.data.message, {
            duration: 4000,
            position: "top-right",
          });
          loadShedList();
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
        <PageMeta title={APPLICATION_NAME} description="Manage Shed" />
        <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
          Manage Shed
          <div className="text-right flex float-end">
            <span className="flex items-center gap-5">
              <Link
                to={"/shed/create"}
                className="inline-flex items-center justify-center gap-2 rounded-lg transition  px-4 py-3 text-sm bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300 "
              >
                Add Shed
              </Link>
            </span>
          </div>
        </h3>
        {items.length === 0 ? (
          <p>Loading ...</p>
        ) : (
          <GenericCrudTable<Shed>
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

export default ShedList;
