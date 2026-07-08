import { useEffect, useState } from "react";
import axios from "axios";
import SearchableDropdown, {
  OptionType,
} from "../../components/form/form-elements/SearchableDropdown";
//import SearchableDropdown, { OptionType } from "./SearchableDropdown";

interface ErrorType {
  department?: string;
}

const Employee: React.FC = () => {
  const [options, setOptions] = useState<OptionType[]>([]);
  const [selected, setSelected] = useState<OptionType | null>(null);
  const [errors, setErrors] = useState<ErrorType>({});
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async (): Promise<void> => {
    try {
      setLoading(true);

      const res = await axios.get("https://jsonplaceholder.typicode.com/users");

      const formatted: OptionType[] = res.data.map((item: any) => ({
        label: item.name,
        value: item.id,
      }));

      setOptions(formatted);
    } catch (err) {
      console.error("API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const validate = (): boolean => {
    let newErrors: ErrorType = {};

    if (!selected) {
      newErrors.department = "Please select a department";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (): void => {
    if (!validate()) return;

    console.log("Selected:", selected);
    alert("Form submitted successfully!");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-5 border rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Employee Form</h2>

      <SearchableDropdown
        label="Department"
        options={options}
        value={selected}
        onChange={setSelected}
        error={errors.department}
        placeholder={loading ? "Loading..." : "Select Department"}
      />

      <button
        onClick={handleSubmit}
        className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
      >
        Submit
      </button>
    </div>
  );
};

export default EmployeeForm;
