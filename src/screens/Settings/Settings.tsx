import { ArrowRight, Camera, RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";

type TabType = "profile" | "website" | "chat" | "popups" | "shop";

const tabs = [
  { id: "profile" as TabType, label: "Profile Details", icon: "👤" },
  { id: "website" as TabType, label: "Website Information", icon: "🌐" },
  { id: "chat" as TabType, label: "Chat Settings", icon: "💬" },
  { id: "popups" as TabType, label: "Popups", icon: "📋" },
  { id: "shop" as TabType, label: "Manage Shop", icon: "🏪" },
];

export const Settings = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState<TabType>("profile");

  return (
    <div className="w-full min-h-screen bg-[#f8f8f8] p-3 sm:p-4 lg:p-6">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Header */}
        <div>
          <h1 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl tracking-[0] leading-[normal]">
            Settings
          </h1>
        </div>

        {/* Tabs */}
        <Card className="bg-white rounded-lg border-0 shadow-sm">
          <CardContent className="p-0">
            <div className="flex items-center border-b border-[#e0e0e0] overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-4 [font-family:'Lato',Helvetica] font-medium text-sm whitespace-nowrap transition-colors relative ${
                    activeTab === tab.id
                      ? "text-[#38bdf8]"
                      : "text-[#8b909a] hover:text-[#23272e]"
                  }`}
                >
                  <span className="text-base">{tab.icon}</span>
                  {tab.label}
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#38bdf8]" />
                  )}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Profile Details Content */}
        {activeTab === "profile" && (
          <Card className="bg-white rounded-lg border-0 shadow-sm">
            <CardContent className="p-4 sm:p-5 lg:p-6">
              {/* Header with Actions */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
                <h2 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-base sm:text-lg">
                  Profile Details
                </h2>

                <div className="flex items-center gap-2 sm:gap-3">
                  <Button
                    variant="outline"
                    className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>

                  <Button className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] text-white hover:opacity-90 text-sm">
                    💾 Save Changes
                  </Button>
                </div>
              </div>

              {/* Profile Picture and Info */}
              <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
                {/* Avatar */}
                <div className="relative">
                  <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#f0f0f0] flex items-center justify-center overflow-hidden">
                    <img
                      src="https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4422.svg"
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    className="absolute bottom-2 right-2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors border border-[#e0e0e0]"
                    type="button"
                    aria-label="Change profile picture"
                  >
                    <Camera className="w-5 h-5 text-[#8b909a]" />
                  </button>
                </div>

                {/* Name and Role */}
                <div className="flex flex-col justify-center">
                  <h3 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl mb-1">
                    Imam Hoshen Ornob
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm">
                      Owner
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#fff3e0] text-[#ff9f43] [font-family:'Lato',Helvetica] font-normal text-xs">
                      Since 5 Jan 2020
                    </span>
                  </div>
                </div>
              </div>

              {/* Form Fields */}
              <div className="space-y-6">
                {/* Row 1: Name, Username, Address */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  <div>
                    <Label
                      htmlFor="name"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Name
                    </Label>
                    <Input
                      id="name"
                      defaultValue="Imam Hoshen Ornob"
                      className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="username"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Username
                    </Label>
                    <Input
                      id="username"
                      defaultValue="ornob423"
                      className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                    />
                  </div>

                  <div className="md:col-span-2 lg:col-span-1">
                    <Label
                      htmlFor="address"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Address
                    </Label>
                    <Input
                      id="address"
                      defaultValue="Plot No. 23, Sector 7, Uttara Dhaka - 1230 BANGLADESH"
                      className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                    />
                  </div>
                </div>

                {/* Row 2: Phone, Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <Label
                      htmlFor="phone"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Phone
                    </Label>
                    <Input
                      id="phone"
                      defaultValue="+88 017XX XXXXXX"
                      className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="email"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      defaultValue="ornob423@gmail.com"
                      className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                    />
                  </div>
                </div>

                {/* Change Password Button */}
                <div>
                  <button
                    className="flex items-center justify-between w-full sm:w-auto min-w-[300px] px-4 py-3 rounded-lg bg-[#f8f8f8] hover:bg-[#ececec] transition-colors group"
                    type="button"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                        <svg
                          className="w-5 h-5 text-[#23272e]"
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="M10 2C7.79086 2 6 3.79086 6 6V8H5C3.89543 8 3 8.89543 3 10V16C3 17.1046 3.89543 18 5 18H15C16.1046 18 17 17.1046 17 16V10C17 8.89543 16.1046 8 15 8H14V6C14 3.79086 12.2091 2 10 2ZM12 8V6C12 4.89543 11.1046 4 10 4C8.89543 4 8 4.89543 8 6V8H12Z"
                            fill="currentColor"
                          />
                        </svg>
                      </div>
                      <span className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm">
                        Change Password
                      </span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#8b909a] group-hover:text-[#23272e] transition-colors" />
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Other Tabs Content (Placeholder) */}
        {activeTab !== "profile" && (
          <Card className="bg-white rounded-lg border-0 shadow-sm">
            <CardContent className="p-4 sm:p-5 lg:p-6">
              <div className="text-center py-12">
                <div className="text-6xl mb-4">
                  {tabs.find((t) => t.id === activeTab)?.icon}
                </div>
                <h3 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-lg mb-2">
                  {tabs.find((t) => t.id === activeTab)?.label}
                </h3>
                <p className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm">
                  This section is under development
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};
