import { Outlet } from "react-router";
import Header from "./components/Header";

const AppLayout = () => {
  return (
    <div className="app-layout p-6 bg-[#ccc] min-h-screen">
      <Header />
      <Outlet />
    </div>
  );
};

export default AppLayout;
