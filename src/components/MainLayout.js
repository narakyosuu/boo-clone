import StaticNavbar from "./StaticNavbar";
import StaticSidebar from "./StaticSidebar";

export default function MainLayout({ children }) {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Navbar */}
      <StaticNavbar />

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        <StaticSidebar />

        {/* Main Content Area */}
        <div className="flex-1 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
