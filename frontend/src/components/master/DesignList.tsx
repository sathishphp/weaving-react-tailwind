import { useEffect, useState } from "react";
import { notifyError, notifySuccess } from "../common/AppToaster";
import GenericCrudTable, { Column } from "../common/GenericCrudTable";
import PageMeta from "../common/PageMeta";
import { Link, useNavigate } from "react-router";
import { APPLICATION_NAME, ITEMS_PER_PAGE } from "../../constants";
import { DesignAPI } from "../../api/designApi";
import PageBreadcrumb from "../common/PageBreadCrumb";

interface Design {
  id: number;
  design_id: number;
  branch_id: number;
  department_id: number;
  design_name_eng: string;
  description: string;
  shade: string;
  picks_inch: number;
  cpicks_inch: number;
  ends_inch: number;
  total_ends: number;
  reed_space: number;
  reed_count: number;
  gsm: number;
  warp_count: string;
  weft_count: string;
  color: string;
  flag: boolean;
  no_of_fabric: number;
  warp_shrinkage: number;
  weft_shrinkage: number;
}

function DesignList() {
  const [items, setItems] = useState<Design[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadDesignList();
  }, []);

  const loadDesignList = async () => {
    try {
      const response = await DesignAPI.getAll();
      const mappedData = (response.data || []).map((branch: any) => ({
        ...branch,
        id: branch.branch_id,
      }));
      setItems(mappedData);
    } catch (error: any) {
      notifyError("Error loading design list: " + error.message, {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const columns: Column<Design>[] = [
    {
      key: "design_name_eng",
      label: "Style Name",
      title: "Style Name",
    },
    {
      key: "description",
      label: "Description",
      title: "Description",
    },
    {
      key: "picks_inch",
      label: "PPI",
      title: "PPI",
    },
    { key: "ends_inch", label: "EPI", title: "EPI" },
    { key: "total_ends", label: "T.Ends", title: "T.Ends" },
    { key: "warp_count", label: "Wp Cnt", title: "Wp Cnt" },
    { key: "weft_count", label: "Wf Cnt", title: "Wf Cnt" },
    { key: "reed_count", label: "Reed Count", title: "Reed Count" },
    { key: "no_of_fabric", label: "No of Width", title: "No of Width" },
    { key: "warp_shrinkage", label: "Crimp (%)", title: "Crimp (%)" },
  ];

  const handleEdit = (item: Design) => {
    navigate("/design/edit/" + item.design_id);
  };

  const handleDelete = async (item: Design) => {
    if (item && item.design_id > 0) {
      await DesignAPI.delete(item.design_id)
        .then((response) => {
          if (response.status === 200) {
            notifySuccess(response.data.message, {
              duration: 4000,
              position: "top-right",
            });

            loadDesignList();
          }
        })
        .catch(() => {
          notifyError("Error deleting design.", {
            duration: 4000,
            position: "top-right",
          });
        });
    }
  };

  const handleStatusChange = async (item: Design) => {
    const flag = { flag: item.flag ? 0 : 1 };
    await DesignAPI.updateStatus(item.design_id, flag)
      .then((response) => {
        if (response.status === 200) {
          notifySuccess(response.data.message, {
            duration: 4000,
            position: "top-right",
          });
          loadDesignList();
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
        <PageMeta title={APPLICATION_NAME} description="Manage Styles" />
        {/* <PageBreadcrumb pageTitle="Manage Styles" /> */}
        <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
          Manage Styles
          <div className="text-right flex float-end">
            <span className="flex items-center gap-5">
              <Link
                to={"/design/create"}
                className="inline-flex items-center justify-center gap-2 rounded-lg transition  px-4 py-3 text-sm bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300 "
              >
                Add Style
              </Link>
            </span>
          </div>
        </h3>
        {items.length === 0 ? (
          <p>Loading ...</p>
        ) : (
          <GenericCrudTable<Design>
            data={items}
            columns={columns}
            hasFlag={false}
            hasSearch={true}
            itemsPerPage={ITEMS_PER_PAGE}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}

export default DesignList;
