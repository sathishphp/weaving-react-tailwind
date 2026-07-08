import { useEffect, useState } from "react";
import { notifyError, notifySuccess } from "../common/AppToaster";
import GenericCrudTable, { Column } from "../common/GenericCrudTable";
import PageMeta from "../common/PageMeta";
import { Link, useNavigate } from "react-router";
import { APPLICATION_NAME, ITEMS_PER_PAGE } from "../../constants";
import { StopcodeAPI } from "../../api/stopcodeApi";

interface Stopcode {
  stop_codes_id: number;
  branch_id: number;
  department_id: number;
  stop_code: string;
  stop_description: string;
  stop_description_lang: string;
  color: string;
  flag: boolean;
}

function StopcodeList() {
  const [items, setItems] = useState<Stopcode[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadStopcodeList();
  }, []);

  const loadStopcodeList = async () => {
    try {
      const response = await StopcodeAPI.getAll();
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

  const columns: Column<Stopcode>[] = [
    {
      key: "stop_code",
      label: "Stop Code",
      title: "Stop Code",
    },
    {
      key: "stop_description",
      label: "Stop Description",
      title: "Stop Description",
    },
    {
      key: "stop_description_lang",
      label: "Abbrevation",
      title: "Abbrevation",
    },
    { key: "color", label: "Color", title: "Color" },
  ];

  const handleEdit = (item: Stopcode) => {
    navigate("/stop-code/edit/" + item.stop_codes_id);
  };

  const handleDelete = async (item: Stopcode) => {
    if (item && item.stop_codes_id > 0) {
      await StopcodeAPI.delete(item.stop_codes_id)
        .then((response) => {
          if (response.status === 200) {
            notifySuccess(response.data.message, {
              duration: 4000,
              position: "top-right",
            });

            loadStopcodeList();
          }
        })
        .catch(() => {
          notifyError("Error deleting stopcode.", {
            duration: 4000,
            position: "top-right",
          });
        });
    }
  };

  const handleStatusChange = async (item: Stopcode) => {
    const flag = { flag: item.flag ? 0 : 1 };
    await StopcodeAPI.updateStatus(item.stop_codes_id, flag)
      .then((response) => {
        if (response.status === 200) {
          notifySuccess(response.data.message, {
            duration: 4000,
            position: "top-right",
          });
          loadStopcodeList();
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
        <PageMeta title={APPLICATION_NAME} description="Manage Stopcode" />
        <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
          Manage Stopcode
          {/* <div className="text-right flex float-end">
            <span className="flex items-center gap-5">
              <Link
                to={"/stop-code/create"}
                className="inline-flex items-center justify-center gap-2 rounded-lg transition  px-4 py-3 text-sm bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300 "
              >
                Add Stopcode
              </Link>
            </span>
          </div> */}
        </h3>
        {items.length === 0 ? (
          <p>Loading ...</p>
        ) : (
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                {columns.map((col) => (
                  <th
                    key={String(col.key)}
                    className="border p-2 cursor-pointer"
                  >
                    {col.label}
                  </th>
                ))}
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index + 1}>
                  {columns.map((col) => (
                    <td key={String(col.key)} className="border p-2 text-center">
                      {String(item[col.key] ?? "")}
                    </td>
                  ))}
                  <td className="border p-2 text-center">
                    {item.stop_codes_id > 10 && (
                      <button
                        onClick={() => handleEdit(item)}
                        className="bg-yellow-500 text-white px-2 py-1 rounded"
                      >
                        Edit
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default StopcodeList;
