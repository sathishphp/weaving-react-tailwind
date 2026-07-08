import { useEffect, useState } from "react";
import { CompanyAPI } from "../../api/companyApi";
import { notifyError, notifySuccess } from "../common/AppToaster";
import GenericCrudTable, { Column } from "../common/GenericCrudTable";
import PageMeta from "../common/PageMeta";
import { Link, useNavigate } from "react-router";
import { APPLICATION_NAME, ITEMS_PER_PAGE } from "../../constants";

interface Company {
  id: number;
  company_code: string;
  company_name_eng: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
  email: string;
  phone: string;
  flag: number;
}

function CompanyList() {
  const [items, setItems] = useState<Company[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadCompanyList();
  }, []);

  const loadCompanyList = async () => {
    try {
      const response = await CompanyAPI.getAll();
      setItems(response.data || []);
    } catch (error: any) {
      notifyError("Error loading company list: " + error.message, {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const columns: Column<Company>[] = [
    {
      key: "company_code",
      label: "Company Code",
      title: "Company Code",
      exportable: true,
    },
    {
      key: "company_name_eng",
      label: "Company Name (English)",
      title: "Company Name (English)",
    },
    { key: "email", label: "Email", title: "Email" },
    { key: "city", label: "City", title: "City" },
  ];

  const handleEdit = (item: Company) => {
    navigate("/company/edit/" + item.id);
  };

  const handleDelete = async (item: Company) => {
    if (item && item.id > 0) {
      await CompanyAPI.delete(item.id)
        .then((response) => {
          if (response.status === 200) {
            notifySuccess(response.data.message, {
              duration: 4000,
              position: "top-right",
            });

            loadCompanyList();
          }
        })
        .catch(() => {
          notifyError("Error deleting company.", {
            duration: 4000,
            position: "top-right",
          });
        });
    }
  };

  const handleStatusChange = async (item: Company) => {
    const flag = { flag: 1 - item.flag };
    await CompanyAPI.updateStatus(item.id, flag)
      .then((response) => {
        if (response.status === 200) {
          notifySuccess(response.data.message, {
            duration: 4000,
            position: "top-right",
          });
          loadCompanyList();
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
        <PageMeta title={APPLICATION_NAME} description="Manage Company" />
        <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
          Manage Company
          <div className="text-right flex float-end">
            <span className="flex items-center gap-5">
              <Link
                to={"/company/create"}
                className="inline-flex items-center justify-center gap-2 rounded-lg transition  px-4 py-3 text-sm bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300 "
              >
                Add Company
              </Link>
            </span>
          </div>
        </h3>
        {items.length === 0 ? (
          <p>Loading ...</p>
        ) : (
          <GenericCrudTable<Company>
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

export default CompanyList;
