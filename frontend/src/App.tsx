import { BrowserRouter as Router, Routes, Route } from "react-router";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/UserProfiles";
import Videos from "./pages/UiElements/Videos";
import Images from "./pages/UiElements/Images";
import Alerts from "./pages/UiElements/Alerts";
import Badges from "./pages/UiElements/Badges";
import Avatars from "./pages/UiElements/Avatars";
import Buttons from "./pages/UiElements/Buttons";
import LineChart from "./pages/Charts/LineChart";
import BarChart from "./pages/Charts/BarChart";
import Calendar from "./pages/Calendar";
import BasicTables from "./pages/Tables/BasicTables";
import FormElements from "./pages/Forms/FormElements";
import Blank from "./pages/Blank";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/Home";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import AppToaster from "./utils/AppToaster";
import { PrivateRoute } from "./routes/PrivateRoute";
import Dashboard from "./pages/Dashboard/Dashboard";
import CompanyList from "./components/master/CompanyList";
import CompanyForm from "./components/master/CompanyForm";
import GlobalSpinner from "./components/common/GlobalSpinner";
import { useEffect } from "react";
import { LoaderProvider, useLoader } from "./context/LoaderContext";
import { injectLoader } from "./api/api";
import BranchList from "./components/master/BranchList";
import BranchForm from "./components/master/BranchForm";
import ShedList from "./components/master/ShedList";
import ShedForm from "./components/master/ShedForm";
import DepartmentList from "./components/master/DepartmentList";
import DepartmentForm from "./components/master/DepartmentForm";
import DesignationList from "./components/master/DesignationList";
import DesignationForm from "./components/master/DesignationForm";
import MachineBrandList from "./components/master/MachineBrandList";
import MachineBrandForm from "./components/master/MachineBrandForm";
import MachineList from "./components/master/MachineList";
import StopcodeList from "./components/master/StopcodeList";
import StopcodeForm from "./components/master/StopcodeForm";
import SupplierList from "./components/master/SupplierList";
import SupplierForm from "./components/master/SupplierForm";
import WeftCountList from "./components/master/WeftCountList";
import WeftCountForm from "./components/master/WeftCountForm";
import MachineForm from "./components/master/MachineForm";
import EmployeeList from "./components/master/EmployeeList";
import EmployeeForm from "./components/master/EmployeeForm";
import DesignList from "./components/master/DesignList";
import DesignForm from "./components/master/DesignForm";

const AppContent = () => {
  const { showLoader, hideLoader } = useLoader();

  useEffect(() => {
    injectLoader(showLoader, hideLoader);
  }, [showLoader, hideLoader]);

  return (
    <>
      <GlobalSpinner />
    </>
  );
};

export default function App() {
  return (
    <>
      <AuthProvider>
        <LoaderProvider>
          <AppContent />
          <Router>
            <ScrollToTop />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
              }}
            />
            <Routes>
              {/* Dashboard Layout */}
              {/* Protected “VIP” routes */}
              <Route element={<AppLayout />}>
                <Route index path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                {/* Others Page */}
                <Route path="/profile" element={<UserProfiles />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/blank" element={<Blank />} />

                {/* Company */}
                <Route path="/company/list" element={<CompanyList />} />
                <Route path="/company/create" element={<CompanyForm />} />
                <Route path="/company/edit/:id" element={<CompanyForm />} />

                {/* Branch */}
                <Route path="/branch/list" element={<BranchList />} />
                <Route path="/branch/create" element={<BranchForm />} />
                <Route path="/branch/edit/:id" element={<BranchForm />} />

                {/* Shed */}
                <Route path="/shed/list" element={<ShedList />} />
                <Route path="/shed/create" element={<ShedForm />} />
                <Route path="/shed/edit/:id" element={<ShedForm />} />

                {/* Department */}
                <Route path="/department/list" element={<DepartmentList />} />
                <Route path="/department/create" element={<DepartmentForm />} />
                <Route path="/department/edit/:id" element={<DepartmentForm />} />

                {/* Designation */}
                <Route path="/designation/list" element={<DesignationList />} />
                <Route path="/designation/create" element={<DesignationForm />} />
                <Route path="/designation/edit/:id" element={<DesignationForm />} />

                {/* Machine Brand */}
                <Route path="/machine-brand/list" element={<MachineBrandList />} />
                <Route path="/machine-brand/create" element={<MachineBrandForm />} />
                <Route path="/machine-brand/edit/:id" element={<MachineBrandForm />} />

                {/* Supplier */}
                <Route path="/supplier/list" element={<SupplierList />} />
                <Route path="/supplier/create" element={<SupplierForm />} />
                <Route path="/supplier/edit/:id" element={<SupplierForm />} />

                {/* Stop Code */}
                <Route path="/stop-code/list" element={<StopcodeList />} />
                <Route path="/stop-code/create" element={<StopcodeForm />} />
                <Route path="/stop-code/edit/:id" element={<StopcodeForm />} />

                {/* Weft Count */}
                <Route path="/weft-count/list" element={<WeftCountList />} />
                <Route path="/weft-count/create" element={<WeftCountForm />} />
                <Route path="/weft-count/edit/:id" element={<WeftCountForm />} />

                {/* Employee */}
                <Route path="/employee/list" element={<EmployeeList />} />
                <Route path="/employee/create" element={<EmployeeForm />} />
                <Route path="/employee/edit/:id" element={<EmployeeForm />} />

                {/* Design */}
                <Route path="/design/list" element={<DesignList />} />
                <Route path="/design/create" element={<DesignForm />} />
                <Route path="/design/edit/:id" element={<DesignForm />} />

                {/* Machine */}
                <Route path="/machine/list" element={<MachineList />} />
                <Route path="/machine/create" element={<MachineForm />} />
                <Route path="/machine/edit/:id" element={<MachineForm />} />

                {/* Forms */}
                <Route path="/form-elements" element={<FormElements />} />

                {/* Tables */}
                <Route path="/basic-tables" element={<BasicTables />} />

                {/* Ui Elements */}
                <Route path="/alerts" element={<Alerts />} />
                <Route path="/avatars" element={<Avatars />} />
                <Route path="/badge" element={<Badges />} />
                <Route path="/buttons" element={<Buttons />} />
                <Route path="/images" element={<Images />} />
                <Route path="/videos" element={<Videos />} />

                {/* Charts */}
                <Route path="/line-chart" element={<LineChart />} />
                <Route path="/bar-chart" element={<BarChart />} />
                <Route element={<PrivateRoute />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                </Route>
              </Route>

              {/* Auth Layout */}
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />

              {/* Fallback Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Router>
        </LoaderProvider>
      </AuthProvider>
      <AppToaster />
    </>
  );
}
