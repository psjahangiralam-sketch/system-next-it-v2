import { Calendar, ChevronDown, Download, Filter, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

type TabType = "sales" | "orders" | "customers" | "products" | "inventory";
type TimeFilter = "today" | "week" | "month" | "year" | "custom";

const tabs = [
  { id: "sales" as TabType, label: "Sales Report", icon: "💰" },
  { id: "orders" as TabType, label: "Order Report", icon: "📦" },
  { id: "customers" as TabType, label: "Customer Report", icon: "👥" },
  { id: "products" as TabType, label: "Product Report", icon: "🏷️" },
  { id: "inventory" as TabType, label: "Inventory Report", icon: "📊" },
];

const statsCards = [
  {
    label: "Total Revenue",
    value: "৳ 2,45,000",
    change: "+12.5%",
    changeType: "positive",
    icon: "💵",
    bgColor: "bg-[#e3f2fd]",
  },
  {
    label: "Total Orders",
    value: "1,240",
    change: "+8.2%",
    changeType: "positive",
    icon: "🛒",
    bgColor: "bg-[#e8f5e9]",
  },
  {
    label: "Total Customers",
    value: "856",
    change: "+15.3%",
    changeType: "positive",
    icon: "👤",
    bgColor: "bg-[#fff3e0]",
  },
  {
    label: "Avg Order Value",
    value: "৳ 1,975",
    change: "-2.4%",
    changeType: "negative",
    icon: "📈",
    bgColor: "bg-[#f3e5f5]",
  },
];

const salesData = [
  {
    date: "01 Jan 2025",
    orderId: "#ORD-001",
    customer: "Imam Hoshen Ornob",
    product: "Apple iPhone 13",
    quantity: 2,
    amount: "৳ 1,99,800",
    status: "Completed",
    payment: "Paid",
  },
  {
    date: "01 Jan 2025",
    orderId: "#ORD-002",
    customer: "Rahul Ahmed",
    product: "Nike Air Jordan",
    quantity: 1,
    amount: "৳ 7,240",
    status: "Completed",
    payment: "Paid",
  },
  {
    date: "02 Jan 2025",
    orderId: "#ORD-003",
    customer: "Sadia Rahman",
    product: "T-shirt",
    quantity: 3,
    amount: "৳ 3,540",
    status: "Pending",
    payment: "Unpaid",
  },
  {
    date: "02 Jan 2025",
    orderId: "#ORD-004",
    customer: "Karim Hossain",
    product: "Cross Bag",
    quantity: 1,
    amount: "৳ 8,000",
    status: "Completed",
    payment: "Paid",
  },
  {
    date: "03 Jan 2025",
    orderId: "#ORD-005",
    customer: "Fatima Begum",
    product: "Wireless Headphones",
    quantity: 2,
    amount: "৳ 4,500",
    status: "Completed",
    payment: "Paid",
  },
  {
    date: "03 Jan 2025",
    orderId: "#ORD-006",
    customer: "Tanvir Islam",
    product: "Smart Watch",
    quantity: 1,
    amount: "৳ 12,000",
    status: "Processing",
    payment: "Paid",
  },
  {
    date: "04 Jan 2025",
    orderId: "#ORD-007",
    customer: "Nusrat Jahan",
    product: "Laptop Bag",
    quantity: 1,
    amount: "৳ 2,500",
    status: "Completed",
    payment: "Paid",
  },
  {
    date: "04 Jan 2025",
    orderId: "#ORD-008",
    customer: "Shakib Khan",
    product: "Gaming Mouse",
    quantity: 2,
    amount: "৳ 3,200",
    status: "Completed",
    payment: "Paid",
  },
];

export const BusinessReport = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState<TabType>("sales");
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("month");

  return (
    <div className="w-full min-h-screen bg-[#f8f8f8] p-3 sm:p-4 lg:p-6">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl tracking-[0] leading-[normal]">
              Business Report
            </h1>
            <p className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm tracking-[0] leading-[normal] mt-1">
              Comprehensive analytics and insights for your business
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Date Range
            </Button>

            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>

            <Button className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] text-white hover:opacity-90 text-sm">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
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

        {/* Time Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {["today", "week", "month", "year", "custom"].map((filter) => (
            <Button
              key={filter}
              onClick={() => setTimeFilter(filter as TimeFilter)}
              variant="ghost"
              className={`h-9 px-4 rounded-lg text-sm capitalize ${
                timeFilter === filter
                  ? "bg-[#38bdf8] text-white hover:bg-[#38bdf8]/90"
                  : "bg-white text-[#8b909a] hover:bg-gray-50"
              }`}
            >
              {filter === "custom" ? "Custom Range" : filter}
            </Button>
          ))}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {statsCards.map((stat, index) => (
            <Card
              key={index}
              className="bg-white rounded-lg border-0 shadow-sm hover:shadow-md transition-shadow"
            >
              <CardContent className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div
                    className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center text-2xl`}
                  >
                    {stat.icon}
                  </div>
                  <span
                    className={`text-sm font-medium ${
                      stat.changeType === "positive"
                        ? "text-[#28c76f]"
                        : "text-[#ea5455]"
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
                <div className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-2xl mb-1">
                  {stat.value}
                </div>
                <div className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Chart Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
          {/* Revenue Chart */}
          <Card className="xl:col-span-2 bg-white rounded-lg border-0 shadow-sm">
            <CardContent className="p-4 sm:p-5 lg:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg">
                  Revenue Overview
                </h2>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs"
                >
                  This Month
                  <ChevronDown className="w-3 h-3 ml-2" />
                </Button>
              </div>

              <div className="h-64 sm:h-80 flex items-end justify-between gap-2">
                {[65, 45, 75, 55, 85, 60, 70, 50, 80, 65, 90, 75].map(
                  (height, index) => (
                    <div
                      key={index}
                      className="flex-1 bg-[linear-gradient(180deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                      style={{ height: `${height}%` }}
                    />
                  )
                )}
              </div>

              <div className="flex items-center justify-between mt-4 text-xs text-[#8b909a]">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(
                  (month, index) => (
                    <span key={index} className="[font-family:'Lato',Helvetica]">
                      {month}
                    </span>
                  )
                )}
              </div>
            </CardContent>
          </Card>

          {/* Top Categories */}
          <Card className="bg-white rounded-lg border-0 shadow-sm">
            <CardContent className="p-4 sm:p-5 lg:p-6">
              <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                Top Categories
              </h2>

              <div className="space-y-4">
                {[
                  { name: "Electronics", value: 45, color: "#38bdf8" },
                  { name: "Fashion", value: 30, color: "#ff9f43" },
                  { name: "Home & Kitchen", value: 15, color: "#28c76f" },
                  { name: "Beauty", value: 10, color: "#ea5455" },
                ].map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm">
                        {category.name}
                      </span>
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm">
                        {category.value}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-[#f0f0f0] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${category.value}%`,
                          backgroundColor: category.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Data Table */}
        <Card className="bg-white rounded-lg border-0 shadow-sm">
          <CardContent className="p-0">
            {/* Search Bar */}
            <div className="p-4 sm:p-5 border-b border-[#f0f0f0]">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8b909a]" />
                  <Input
                    placeholder="Search by order ID, customer, or product..."
                    className="pl-9 bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-10"
                  />
                </div>
                <Button
                  variant="outline"
                  className="h-10 px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm whitespace-nowrap"
                >
                  All Status
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1200px]">
                <thead>
                  <tr className="bg-[#e3f2fd]">
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                        Date
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                        Order ID
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                        Customer
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                        Product
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                        Quantity
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                        Amount
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                        Status
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                        Payment
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {salesData.map((row, index) => (
                    <tr
                      key={index}
                      className="border-b border-[#f0f0f0] hover:bg-[#f9f9f9] transition-colors"
                    >
                      <td className="px-4 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                          {row.date}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-medium text-[#38bdf8] text-sm">
                          {row.orderId}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                          {row.customer}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                          {row.product}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                          {row.quantity}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm">
                          {row.amount}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                            row.status === "Completed"
                              ? "bg-[#e8f5e9] text-[#28c76f]"
                              : row.status === "Pending"
                              ? "bg-[#fff3e0] text-[#ff9f43]"
                              : "bg-[#e3f2fd] text-[#38bdf8]"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                            row.payment === "Paid"
                              ? "bg-[#e8f5e9] text-[#28c76f]"
                              : "bg-[#ffebee] text-[#ea5455]"
                          }`}
                        >
                          {row.payment}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-6 border-t border-[#f0f0f0]">
              <div className="text-sm text-[#8b909a]">
                Showing 1 to 8 of 156 entries
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 px-4 rounded-lg border border-[#e0e0e0]"
                >
                  Previous
                </Button>

                {[1, 2, 3, "...", 20].map((page, index) => (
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

                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 px-4 rounded-lg border border-[#e0e0e0]"
                >
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
