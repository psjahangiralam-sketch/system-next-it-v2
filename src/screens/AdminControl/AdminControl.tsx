import { ChevronDown, MoreVertical, Plus, SearchIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

const adminData = [
  {
    sl: 100,
    picture: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4422.svg",
    name: "Imam Hoshen Ornob",
    username: "Ornob132",
    role: "Owner",
    lastLogin: "14/01/2026",
    registrationAt: "14/01/2026",
    status: "Publish",
  },
  {
    sl: 100,
    picture: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4422.svg",
    name: "Imam Hoshen Ornob",
    username: "Ornob132",
    role: "Owner",
    lastLogin: "14/01/2026",
    registrationAt: "14/01/2026",
    status: "Publish",
  },
  {
    sl: 100,
    picture: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4422.svg",
    name: "Imam Hoshen Ornob",
    username: "Ornob132",
    role: "Owner",
    lastLogin: "14/01/2026",
    registrationAt: "14/01/2026",
    status: "Publish",
  },
  {
    sl: 100,
    picture: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4422.svg",
    name: "Imam Hoshen Ornob",
    username: "Ornob132",
    role: "Owner",
    lastLogin: "14/01/2026",
    registrationAt: "14/01/2026",
    status: "Publish",
  },
  {
    sl: 100,
    picture: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4422.svg",
    name: "Imam Hoshen Ornob",
    username: "Ornob132",
    role: "Owner",
    lastLogin: "14/01/2026",
    registrationAt: "14/01/2026",
    status: "Publish",
  },
  {
    sl: 100,
    picture: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4422.svg",
    name: "Imam Hoshen Ornob",
    username: "Ornob132",
    role: "Owner",
    lastLogin: "14/01/2026",
    registrationAt: "14/01/2026",
    status: "Publish",
  },
];

export const AdminControl = (): JSX.Element => {
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const toggleSelectAll = () => {
    if (selectedItems.length === adminData.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(adminData.map((_, index) => index));
    }
  };

  const toggleSelectItem = (index: number) => {
    if (selectedItems.includes(index)) {
      setSelectedItems(selectedItems.filter((i) => i !== index));
    } else {
      setSelectedItems([...selectedItems, index]);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#f8f8f8] p-3 sm:p-4 lg:p-6">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl tracking-[0] leading-[normal]">
              Admin Control
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto flex-wrap">
            {/* Search */}
            <div className="relative flex-1 sm:flex-initial sm:w-64">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a]" />
              <Input
                placeholder="Search Category"
                className="pl-9 sm:pl-10 bg-white border border-[#e0e0e0] [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10"
              />
            </div>

            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm whitespace-nowrap"
            >
              Search
            </Button>

            {/* All Status Dropdown */}
            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm whitespace-nowrap"
            >
              All Status
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>

            {/* 10 Admin Dropdown */}
            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm whitespace-nowrap"
            >
              10 Admin
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>

            {/* Add Admin Button */}
            <Button className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] text-white hover:opacity-90 [font-family:'Lato',Helvetica] font-normal text-sm whitespace-nowrap">
              <Plus className="w-4 h-4 mr-2" />
              Add Admin
            </Button>
          </div>
        </div>

        {/* Table Card */}
        <Card className="bg-white rounded-lg border-0 shadow-sm">
          <CardContent className="p-0">
            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1200px]">
                <thead>
                  <tr className="bg-[#e3f2fd]">
                    <th className="px-4 sm:px-6 py-3 text-left w-12">
                      <input
                        type="checkbox"
                        checked={selectedItems.length === adminData.length}
                        onChange={toggleSelectAll}
                        className="w-4 h-4 rounded border-[#d1d1d1] cursor-pointer"
                      />
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        SL
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Picture
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Name
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Username
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Role
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Last Login
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Registration At
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Status
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Action
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {adminData.map((admin, index) => (
                    <tr
                      key={index}
                      className="border-b border-[#f0f0f0] hover:bg-[#f9f9f9] transition-colors"
                    >
                      <td className="px-4 sm:px-6 py-4">
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(index)}
                          onChange={() => toggleSelectItem(index)}
                          className="w-4 h-4 rounded border-[#d1d1d1] cursor-pointer"
                        />
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {admin.sl}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg overflow-hidden bg-[#f0f0f0]">
                          <img
                            src={admin.picture}
                            alt={admin.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {admin.name}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {admin.username}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {admin.role}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {admin.lastLogin}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {admin.registrationAt}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#e8f5e9] text-[#28c76f]">
                          {admin.status}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 p-0"
                        >
                          <MoreVertical className="w-5 h-5 text-[#8b909a]" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-6 border-t border-[#f0f0f0]">
              <Button
                variant="outline"
                className="h-9 sm:h-10 px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm"
              >
                ← Previous
              </Button>

              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5, "....", 24].map((page, index) => (
                  <Button
                    key={index}
                    variant={page === 1 ? "default" : "outline"}
                    size="icon"
                    className={`h-9 w-9 rounded text-sm ${
                      page === 1
                        ? "bg-[#38bdf8] text-white border-0 hover:bg-[#38bdf8]/90"
                        : "border-[#e0e0e0] text-[#23272e] hover:bg-gray-50"
                    }`}
                  >
                    {page}
                  </Button>
                ))}
              </div>

              <Button
                variant="outline"
                className="h-9 sm:h-10 px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm"
              >
                Next →
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
