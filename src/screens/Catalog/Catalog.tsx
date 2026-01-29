import { ChevronDown, MoreVertical, Plus, SearchIcon } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

type TabType = "category" | "subCategory" | "childCategory" | "brand" | "tags";

const tabs = [
  { id: "category" as TabType, label: "Category", icon: "👥" },
  { id: "subCategory" as TabType, label: "Sub Category", icon: "🔗" },
  { id: "childCategory" as TabType, label: "Child Category", icon: "👶" },
  { id: "brand" as TabType, label: "Brand", icon: "🏷️" },
  { id: "tags" as TabType, label: "Tags", icon: "#" },
];

const categoryData = [
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    name: "Toy",
    products: 5,
    priority: 100,
    status: "Publish",
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-1.svg",
    name: "Toy",
    products: 5,
    priority: 100,
    status: "Publish",
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-269-1.png",
    name: "Toy",
    products: 5,
    priority: 100,
    status: "Publish",
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-51-2.svg",
    name: "Toy",
    products: 5,
    priority: 100,
    status: "Publish",
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-3.svg",
    name: "Toy",
    products: 5,
    priority: 100,
    status: "Publish",
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    name: "Toy",
    products: 5,
    priority: 100,
    status: "Publish",
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-1.svg",
    name: "Toy",
    products: 5,
    priority: 100,
    status: "Publish",
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-269-1.png",
    name: "Toy",
    products: 5,
    priority: 100,
    status: "Publish",
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-51-2.svg",
    name: "Toy",
    products: 5,
    priority: 100,
    status: "Publish",
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-3.svg",
    name: "Toy",
    products: 5,
    priority: 100,
    status: "Publish",
  },
];

export const Catalog = (): JSX.Element => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>("category");
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const toggleSelectAll = () => {
    if (selectedItems.length === categoryData.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(categoryData.map((_, index) => index));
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
              Catalog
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

            {/* 10 Category Dropdown */}
            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm whitespace-nowrap"
            >
              10 Category
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>

            {/* Add Category Button */}
            <Button
              onClick={() => navigate("/catalog/upload")}
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] text-white hover:opacity-90 [font-family:'Lato',Helvetica] font-normal text-sm whitespace-nowrap"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Category
            </Button>
          </div>
        </div>

        {/* Tabs and Table Card */}
        <Card className="bg-white rounded-lg border-0 shadow-sm">
          <CardContent className="p-0">
            {/* Tabs */}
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

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead>
                  <tr className="bg-[#e3f2fd]">
                    <th className="px-4 sm:px-6 py-3 text-left w-12">
                      <input
                        type="checkbox"
                        checked={selectedItems.length === categoryData.length}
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
                        Image/Icon
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Name
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Products
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Priority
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
                  {categoryData.map((item, index) => (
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
                          {item.sl}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <div
                          className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-cover bg-center flex-shrink-0"
                          style={{
                            backgroundImage: `url(${item.image})`,
                          }}
                        />
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {item.name}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {item.products}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {item.priority}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#e8f5e9] text-[#28c76f]">
                          {item.status}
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
