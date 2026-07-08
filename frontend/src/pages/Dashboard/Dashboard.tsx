import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <div>
      <h1>Welcome {user?.employee_name_eng}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
