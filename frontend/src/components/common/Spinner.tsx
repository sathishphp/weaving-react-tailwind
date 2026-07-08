// Spinner.js
import { useLoading } from "../../context/LoadingContext";

const Spinner = () => {
  const loadingContext = useLoading();
  const loadingCount = loadingContext ? loadingContext.loadingCount : 0;

  if (loadingCount === 0) return null;

  return (
    <div className="spinner-overlay">
      <div className="spinner" />
    </div>
  );
};

export default Spinner;
