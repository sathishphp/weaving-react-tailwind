import { useEffect, useState } from "react";
import { notifyError, notifySuccess } from "../common/AppToaster";
import GenericCrudTable, { Column } from "../common/GenericCrudTable";
import PageMeta from "../common/PageMeta";
import { Link, useNavigate } from "react-router";
import { APPLICATION_NAME, ITEMS_PER_PAGE } from "../../constants";
import { SupplierAPI } from "../../api/supplierApi";

interface Supplier {
  id: number;
  supplier_code: string;
  supplier_name_eng: string;
  branch_name: string;
  department_name: string;
  warp_supplier: string;
  weft_supplier: string;
  sizing_supplier: string;
  flag: number;
}

function SupplierList() {
  const [items, setItems] = useState<Supplier[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadSupplierList();
  }, []);

  const loadSupplierList = async () => {
    try {
      const response = await SupplierAPI.getAll();
      setItems(response.data || []);
    } catch (error: any) {
      notifyError("Error loading supplier list: " + error.message, {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const columns: Column<Supplier>[] = [
    {
      key: "supplier_code",
      label: "Supplier Code",
      title: "Supplier Code",
    },
    {
      key: "supplier_name_eng",
      label: "Supplier Name",
      title: "Supplier Name",
    },
    { key: "warp_supplier", label: "Warp Supplier", title: "Warp Supplier" },
    { key: "weft_supplier", label: "Weft Supplier", title: "Weft Supplier" },
    { key: "sizing_supplier", label: "Sizing Supplier", title: "Sizing Supplier" },
  ];

  const handleEdit = (item: Supplier) => {
    navigate("/supplier/edit/" + item.id);
  };

  const handleDelete = async (item: Supplier) => {
    if (item && item.id > 0) {
      await SupplierAPI.delete(item.id)
        .then((response) => {
          if (response.status === 200) {
            notifySuccess(response.data.message, {
              duration: 4000,
              position: "top-right",
            });
            loadSupplierList();
          }
        })
        .catch(() => {
          notifyError("Error deleting supplier.", {
            duration: 4000,
            position: "top-right",
          });
        });
    }
  };

  const handleStatusChange = async (item: Supplier) => {
    const flag = { flag: 1 - item.flag };
    await SupplierAPI.updateStatus(item.id, flag)
      .then((response) => {
        if (response.status === 200) {
          notifySuccess(response.data.message, {
            duration: 4000,
            position: "top-right",
          });
          loadSupplierList();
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
          Manage Supplier
          <div className="text-right flex float-end">
            <span className="flex items-center gap-5">
              <Link
                to={"/supplier/create"}
                className="inline-flex items-center justify-center gap-2 rounded-lg transition  px-4 py-3 text-sm bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300 "
              >
                Add Supplier
              </Link>
            </span>
          </div>
        </h3>
        {items.length === 0 ? (
          <p>Loading ...</p>
        ) : (
          <GenericCrudTable<Supplier>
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

export default SupplierList;
