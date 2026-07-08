import { useEffect, useState } from "react";
import { BranchAPI } from "../../api/branchApi";
import { notifyError, notifySuccess } from "../common/AppToaster";
import GenericCrudTable, { Column } from "../common/GenericCrudTable";
import PageMeta from "../common/PageMeta";
import { Link, useNavigate } from "react-router";
import { APPLICATION_NAME, ITEMS_PER_PAGE } from "../../constants";

interface Branch {
  id: number;
  branch_id: number;
  branch_code: string;
  branch_name_eng: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
  email: string;
  phone: string;
  flag: number;
}

function BranchList() {
  const [items, setItems] = useState<Branch[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadBranchList();
  }, []);

  const loadBranchList = async () => {
    try {
      const response = await BranchAPI.getAll();
      const mappedData = (response.data || []).map((branch: any) => ({
        ...branch,
        id: branch.branch_id,
      }));
      setItems(mappedData);
    } catch (error: any) {
      notifyError("Error loading branch list: " + error.message, {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const columns: Column<Branch>[] = [
    {
      key: "branch_code",
      label: "Branch Code",
      title: "Branch Code",
    },
    {
      key: "branch_name_eng",
      label: "Branch Name",
      title: "Branch Name",
    },
    { key: "email", label: "Email", title: "Email" },
    { key: "city", label: "City", title: "City" },
  ];

  const handleEdit = (item: Branch) => {
    navigate("/branch/edit/" + item.branch_id);
  };

  const handleDelete = async (item: Branch) => {
    if (item && item.branch_id > 0) {
      await BranchAPI.delete(item.branch_id)
        .then((response) => {
          if (response.status === 200) {
            notifySuccess(response.data.message, {
              duration: 4000,
              position: "top-right",
            });

            loadBranchList();
          }
        })
        .catch(() => {
          notifyError("Error deleting branch.", {
            duration: 4000,
            position: "top-right",
          });
        });
    }
  };

  const handleStatusChange = async (item: Branch) => {
    const flag = { flag: 1 - item.flag };
    await BranchAPI.updateStatus(item.branch_id, flag)
      .then((response) => {
        if (response.status === 200) {
          notifySuccess(response.data.message, {
            duration: 4000,
            position: "top-right",
          });
          loadBranchList();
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
        <PageMeta title={APPLICATION_NAME} description="Manage Branch" />
        <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
          Manage Branch
          <div className="text-right flex float-end">
            <span className="flex items-center gap-5">
              <Link
                to={"/branch/create"}
                className="inline-flex items-center justify-center gap-2 rounded-lg transition  px-4 py-3 text-sm bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300 "
              >
                Add Branch
              </Link>
            </span>
          </div>
        </h3>
        {items.length === 0 ? (
          <p>Loading ...</p>
        ) : (
          <GenericCrudTable<Branch>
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

export default BranchList;
