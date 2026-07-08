import { useEffect, useState } from "react";
import { notifyError, notifySuccess } from "../common/AppToaster";
import GenericCrudTable, { Column } from "../common/GenericCrudTable";
import PageMeta from "../common/PageMeta";
import { Link, useNavigate } from "react-router";
import { APPLICATION_NAME, ITEMS_PER_PAGE } from "../../constants";
import { WeftCountAPI } from "../../api/weftCountApi";

interface WeftCount {
  id: number;
  weft_count_name: string;
  count_value: string;
  stock_qty: string;
  consumption_qty: string;
  flag: number;
}

function WeftCountList() {
  const [items, setItems] = useState<WeftCount[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadWeftCountList();
  }, []);

  const loadWeftCountList = async () => {
    try {
      const response = await WeftCountAPI.getAll();
      setItems(response.data || []);
    } catch (error: any) {
      notifyError("Error loading weft count list: " + error.message, {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const columns: Column<WeftCount>[] = [
    {
      key: "weft_count_name",
      label: "Count Name",
      title: "Count Name",
    },
    {
      key: "count_value",
      label: "Actual Count",
      title: "Actual Count",
    },
    { key: "stock_qty", label: "Stock Quantity(Kg)", title: "Stock Quantity(Kg)" },
  ];

  const handleEdit = (item: WeftCount) => {
    navigate("/weft-count/edit/" + item.id);
  };

  const handleDelete = async (item: WeftCount) => {
    if (item && item.id > 0) {
      await WeftCountAPI.delete(item.id)
        .then((response) => {
          if (response.status === 200) {
            notifySuccess(response.data.message, {
              duration: 4000,
              position: "top-right",
            });
            loadWeftCountList();
          }
        })
        .catch(() => {
          notifyError("Error deleting weft count.", {
            duration: 4000,
            position: "top-right",
          });
        });
    }
  };

  const handleStatusChange = async (item: WeftCount) => {
    const flag = { flag: 1 - item.flag };
    await WeftCountAPI.updateStatus(item.id, flag)
      .then((response) => {
        if (response.status === 200) {
          notifySuccess(response.data.message, {
            duration: 4000,
            position: "top-right",
          });
          loadWeftCountList();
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
        <PageMeta title={APPLICATION_NAME} description="Manage Supplier" />
        <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
          Manage Weft Count
          <div className="text-right flex float-end">
            <span className="flex items-center gap-5">
              <Link
                to={"/weft-count/create"}
                className="inline-flex items-center justify-center gap-2 rounded-lg transition  px-4 py-3 text-sm bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300 "
              >
                Add Weft Count
              </Link>
            </span>
          </div>
        </h3>
        {items.length === 0 ? (
          <p>Loading ...</p>
        ) : (
          <GenericCrudTable<WeftCount>
            data={items}
            columns={columns}
            hasFlag={false}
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

export default WeftCountList;
