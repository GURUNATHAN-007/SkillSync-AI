import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";
import "../pages/Dashboard/Dashboard.css";

export default function DashboardLayout({ children }) {
  return (
    <div className="pro-app">
      <Sidebar />
      <div className="pro-main">
        <Navbar />
        <main className="pro-content">{children}</main>
      </div>
    </div>
  );
}
