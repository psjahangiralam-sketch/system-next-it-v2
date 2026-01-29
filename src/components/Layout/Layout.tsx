import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";

const mainMenuItems = [
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/dashboard-square-01.svg",
    label: "Dashboard",
    path: "/",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/invoice.svg",
    label: "Orders",
    path: "/orders",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/icon-park-ad-product.svg",
    label: "Products",
    path: "/products",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/hugeicons-catalogue.svg",
    label: "Catalog",
    path: "/catalog",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/note.svg",
    label: "Inventory",
    path: "/inventory",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/user-group.svg",
    label: "Customers & review",
    path: "/customers",
  },
];

const configurationItems = [
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/arcticons-galaxy-themes.svg",
    label: "Customization",
    path: "/customization",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/streamline-ultimate-color-website-build.svg",
    label: "Landing Page",
    path: "/landing-page",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/streamline-ultimate-color-website-build.svg",
    label: "Popups",
    path: "/popups",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/solar-gallery-linear.svg",
    label: "Gallery",
    path: "/gallery",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/icon-park-table-report.svg",
    label: "Business Report",
    path: "/business-report",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/icon-park-table-report.svg",
    label: "Expenses",
    path: "/expenses",
  },
];

const systemItems = [
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/ci-settings.svg",
    label: "Settings",
    path: "/settings",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/hugeicons-microsoft-admin.svg",
    label: "Admin Control",
    path: "/admin-control",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/ci-settings.svg",
    label: "Activity Log",
    path: "/activity-log",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/ci-settings.svg",
    label: "Billing & Subscription",
    path: "/billing",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/material-symbols-light-contact-support-rounded.svg",
    label: "Support",
    path: "/support",
  },
  {
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/ci-settings.svg",
    label: "Tutorial",
    path: "/tutorial",
  },
];

export const Layout = (): JSX.Element => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path: string) => {
    navigate(path);
    setSidebarOpen(false);
  };

  return (
    <div className="bg-[#f8f8f8] w-full min-h-screen flex flex-col lg:flex-row relative">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg hover:bg-gray-50 active:bg-gray-100 transition-colors"
        aria-label="Toggle menu"
        type="button"
      >
        {sidebarOpen ? (
          <X className="w-6 h-6 text-black" />
        ) : (
          <Menu className="w-6 h-6 text-black" />
        )}
      </button>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setSidebarOpen(false)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Escape' || e.key === 'Enter') {
              setSidebarOpen(false);
            }
          }}
          aria-label="Close menu"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 h-screen
          w-64 sm:w-72 lg:w-60 xl:w-64
          bg-white flex-shrink-0 
          p-4 sm:p-6 lg:p-5 xl:p-7
          flex flex-col gap-4 sm:gap-6
          overflow-y-auto
          transition-transform duration-300 ease-in-out
          z-40
          ${sidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full lg:translate-x-0 lg:shadow-none"}
        `}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <div className="flex-shrink-0">
          <img
            className="w-full max-w-[198px] h-auto cursor-pointer"
            alt="Logo"
            src="https://c.animaapp.com/mktdxbelSlx7Q6/img/-------------1.png"
            onClick={() => handleNavigation("/")}
          />
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-4 sm:gap-6 flex-1 overflow-y-auto">
          {/* Main Menu */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <h3 className="[font-family:'Poppins',Helvetica] font-medium text-[#777777] text-sm sm:text-base tracking-[0] leading-[normal]">
              Main Menu
            </h3>
            <div className="flex flex-col gap-3 sm:gap-5 pl-2">
              {mainMenuItems.map((item, index) => {
                const isActive = location.pathname === item.path;
                
                return (
                  <button
                    key={index}
                    onClick={() => handleNavigation(item.path)}
                    className={`flex items-center gap-3 sm:gap-4 w-full text-left transition-colors relative ${
                      isActive ? "relative" : ""
                    }`}
                    type="button"
                  >
                    {isActive && (
                      <div className="absolute -left-2 -right-2 h-8 sm:h-9 rounded-[5px] bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] opacity-20" />
                    )}
                    <img
                      className="relative w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0"
                      alt={item.label}
                      src={item.icon}
                    />
                    <span
                      className={`relative flex-1 [font-family:'Poppins',Helvetica] font-normal tracking-[0] leading-[normal] text-sm sm:text-base ${
                        isActive
                          ? "bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent]"
                          : "text-[#131313]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Configuration */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <h3 className="[font-family:'Poppins',Helvetica] font-medium text-[#777777] text-sm sm:text-base tracking-[0] leading-[normal]">
              Configuration
            </h3>
            <div className="flex flex-col gap-3 sm:gap-5 pl-2">
              {configurationItems.map((item, index) => {
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={index}
                    onClick={() => handleNavigation(item.path)}
                    className="flex items-center gap-3 sm:gap-4 w-full text-left transition-colors"
                    type="button"
                  >
                    <img
                      className="relative w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0"
                      alt={item.label}
                      src={item.icon}
                    />
                    <span
                      className={`relative flex-1 [font-family:'Poppins',Helvetica] font-normal text-sm sm:text-base tracking-[0] leading-[normal] ${
                        isActive
                          ? "bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent]"
                          : "text-[#131313]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* System */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <h3 className="[font-family:'Poppins',Helvetica] font-medium text-[#777777] text-sm sm:text-base tracking-[0] leading-[normal]">
              System
            </h3>
            <div className="flex flex-col gap-3 sm:gap-5 pl-2">
              {systemItems.map((item, index) => {
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={index}
                    onClick={() => handleNavigation(item.path)}
                    className="flex items-center gap-3 sm:gap-4 w-full text-left transition-colors"
                    type="button"
                  >
                    <img
                      className="relative w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0"
                      alt={item.label}
                      src={item.icon}
                    />
                    <span
                      className={`relative flex-1 [font-family:'Poppins',Helvetica] font-normal text-sm sm:text-base tracking-[0] leading-[normal] ${
                        isActive
                          ? "bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent]"
                          : "text-[#131313]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <Outlet />
      </main>
    </div>
  );
};
