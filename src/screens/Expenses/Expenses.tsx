import { ChevronDown, MoreVertical, Plus, Printer, RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

type TabType = "profit" | "expense" | "income" | "purchase" | "duebook" | "note";
type TimeFilter = "day" | "month" | "year" | "alltime" | "custom";

const tabs = [
  { id: "profit" as TabType, label: "Profit/Loss", icon: "₮" },
  { id: "expense" as TabType, label: "Expense", icon: "💰" },
  { id: "income" as TabType, label: "Income", icon: "💵" },
  { id: "purchase" as TabType, label: "Purchase info", icon: "🛍️" },
  { id: "duebook" as TabType, label: "Due Book", icon: "📖" },
  { id: "note" as TabType, label: "Note", icon: "📝" },
];

const expenseData = [
  {
    sl: 100,
    name: "Amit Hasan",
    category: "Product Buy",
    amount: "৳50,000",
    date: "25-01-2026",
  },
  {
    sl: 100,
    name: "Amit Hasan",
    category: "Product Buy",
    amount: "৳50,000",
    date: "25-01-2026",
  },
  {
    sl: 100,
    name: "Amit Hasan",
    category: "Product Buy",
    amount: "৳50,000",
    date: "25-01-2026",
  },
  {
    sl: 100,
    name: "Amit Hasan",
    category: "Product Buy",
    amount: "৳50,000",
    date: "25-01-2026",
  },
  {
    sl: 100,
    name: "Amit Hasan",
    category: "Product Buy",
    amount: "৳50,000",
    date: "25-01-2026",
  },
];

const incomeData = [
  {
    sl: 100,
    name: "Amit Hasan",
    category: "Product Sold",
    amount: "৳50,000",
    date: "25-01-2026",
  },
  {
    sl: 100,
    name: "Amit Hasan",
    category: "Product Sold",
    amount: "৳50,000",
    date: "25-01-2026",
  },
  {
    sl: 100,
    name: "Amit Hasan",
    category: "Product Sold",
    amount: "৳50,000",
    date: "25-01-2026",
  },
  {
    sl: 100,
    name: "Amit Hasan",
    category: "Product Sold",
    amount: "৳50,000",
    date: "25-01-2026",
  },
  {
    sl: 100,
    name: "Amit Hasan",
    category: "Product Sold",
    amount: "৳50,000",
    date: "25-01-2026",
  },
];

export const Expenses = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState<TabType>("income");
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("day");

  const isIncomeTab = activeTab === "income";
  const isExpenseTab = activeTab === "expense";
  const currentData = isIncomeTab ? incomeData : expenseData;

  return (
    <div className="w-full min-h-screen bg-[#f8f8f8] p-3 sm:p-4 lg:p-6">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl tracking-[0] leading-[normal]">
              Business Report
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>

            {/* Time Filters */}
            {["day", "month", "year", "alltime", "custom"].map((filter) => (
              <Button
                key={filter}
                onClick={() => setTimeFilter(filter as TimeFilter)}
                variant="ghost"
                className={`h-9 px-4 rounded-lg text-sm capitalize ${
                  timeFilter === filter
                    ? "bg-[#ff9f43] text-white hover:bg-[#ff9f43]/90"
                    : "bg-white text-[#8b909a] hover:bg-gray-50 border border-[#e0e0e0]"
                }`}
              >
                {filter === "alltime" ? "All Time" : filter}
              </Button>
            ))}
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

        {/* Summary Card */}
        <Card className="bg-white rounded-lg border-0 shadow-sm">
          <CardContent className="p-4 sm:p-5 lg:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-base sm:text-lg mb-1">
                  {isIncomeTab ? "Income" : "Expense Summary"}
                </h2>
                <p className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm">
                  {isIncomeTab
                    ? "Track your other income sources"
                    : "Total expenses overview for the selected period."}
                </p>
              </div>

              <Button className="h-10 px-4 rounded-lg bg-[#38bdf8] text-white hover:bg-[#38bdf8]/90 text-sm">
                <Plus className="w-4 h-4 mr-2" />
                {isIncomeTab ? "Add Income" : "Add Expense"}
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6">
              <div>
                <div
                  className={`[font-family:'Lato',Helvetica] font-bold text-3xl sm:text-4xl mb-1 ${
                    isIncomeTab ? "text-[#28c76f]" : "text-[#ea5455]"
                  }`}
                >
                  ৳500,124.00
                </div>
                <div className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm">
                  {isIncomeTab
                    ? "Total income"
                    : "Total expenses with product cost"}
                </div>
              </div>

              <div>
                <div className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-3xl sm:text-4xl mb-1">
                  827
                </div>
                <div className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm">
                  Total Transactions
                </div>
              </div>

              <div>
                <div className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-3xl sm:text-4xl mb-1">
                  12
                </div>
                <div className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm">
                  Categories
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm">
                  Actions
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                <Button
                  variant="outline"
                  className="h-9 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Category
                </Button>

                <Button
                  variant="outline"
                  className="h-9 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
                >
                  <Printer className="w-4 h-4 mr-2" />
                  Print
                </Button>

                <div className="flex items-center gap-2">
                  <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm whitespace-nowrap">
                    Filter by:
                  </span>
                  <Button
                    variant="outline"
                    className="h-9 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
                  >
                    Category
                    <ChevronDown className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card className="bg-white rounded-lg border-0 shadow-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="bg-[#e3f2fd]">
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        SL
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Name
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Category
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Amount
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Date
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
                  {currentData.map((item, index) => (
                    <tr
                      key={index}
                      className="border-b border-[#f0f0f0] hover:bg-[#f9f9f9] transition-colors"
                    >
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                          {item.sl}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                          {item.name}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span
                          className={`[font-family:'Lato',Helvetica] font-semibold text-sm ${
                            isIncomeTab ? "text-[#28c76f]" : "text-[#ea5455]"
                          }`}
                        >
                          {item.amount}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                          {item.date}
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
