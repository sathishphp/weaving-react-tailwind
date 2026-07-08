import { useEffect, useState } from "react";
import { notifyError, notifySuccess } from "../common/AppToaster";
import GenericCrudTable, { Column } from "../common/GenericCrudTable";
import PageMeta from "../common/PageMeta";
import { Link, useNavigate } from "react-router";
import { APPLICATION_NAME, ITEMS_PER_PAGE } from "../../constants";
import { MachineAPI } from "../../api/machineApi";

interface Machine {
  id: number;
  shed: string;
  machine_brand: string;
  machine_description: string;
  department: string;
  device_id: string;
  std_rpm: number;
  transceiver: string;
  par_type: string;
  flag: number;
}

function MachineList() {
  const [items, setItems] = useState<Machine[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadMachineList();
  }, []);

  const loadMachineList = async () => {
    try {
      const response = await MachineAPI.getAll();
      setItems(response.data || []);
    } catch (error: any) {
      notifyError("Error loading machine list: " + error.message, {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const columns: Column<Machine>[] = [
    {
      key: "shed",
      label: "Shed",
      title: "Shed",
    },
    {
      key: "machine_brand",
      label: "Machine Brand",
      title: "Machine Name",
    },
    { key: "machine_description", label: "Machine No.", title: "Machine No." },
    { key: "device_id", label: "Device ID", title: "Device ID" },
    { key: "std_rpm", label: "Std RPM", title: "Std RPM" },
    { key: "transceiver", label: "DCU Pair", title: "DCU Pair" },
    { key: "par_type", label: "Parameter", title: "Parameter" },
  ];

  const handleEdit = (item: Machine) => {
    navigate("/machine/edit/" + item.id);
  };

  const handleDelete = async (item: Machine) => {
    if (item && item.id > 0) {
      await MachineAPI.delete(item.id)
        .then((response) => {
          if (response.status === 200) {
            notifySuccess(response.data.message, {
              duration: 4000,
              position: "top-right",
            });
            loadMachineList();
          }
        })
        .catch(() => {
          notifyError("Error deleting machine.", {
            duration: 4000,
            position: "top-right",
          });
        });
    }
  };

  const handleStatusChange = async (item: Machine) => {
    const flag = { flag: 1 - item.flag };
    await MachineAPI.updateStatus(item.id, flag)
      .then((response) => {
        if (response.status === 200) {
          notifySuccess(response.data.message, {
            duration: 4000,
            position: "top-right",
          });
          loadMachineList();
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
        <PageMeta title={APPLICATION_NAME} description="Manage Machine" />
        <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
          Manage Machine
          <div className="text-right flex float-end">
            <span className="flex items-center gap-5">
              <Link
                to={"/machine/create"}
                className="inline-flex items-center justify-center gap-2 rounded-lg transition  px-4 py-3 text-sm bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300 "
              >
                Create Machine
              </Link>
            </span>
          </div>
        </h3>
        {items.length === 0 ? (
          <p>Loading ...</p>
        ) : (
          <GenericCrudTable<Machine>
            data={items}
            columns={columns}
            hasFlag={true}
            hasSearch={true}
            hasDelete={false}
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

export default MachineList;
