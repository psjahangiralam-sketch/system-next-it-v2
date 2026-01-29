import { ChevronDown, SearchIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

const statsData = [
  {
    label: "Products",
    value: "45",
    subtitle: "Category wise",
    icon: (
      <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 40 40" fill="none">
        <path
          d="M20 5L5 12.5V27.5L20 35L35 27.5V12.5L20 5Z"
          stroke="#38bdf8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
  },
  {
    label: "Total unit on hand",
    value: "45",
    subtitle: "Products entire shop",
    icon: (
      <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 40 40" fill="none">
        <rect
          x="8"
          y="12"
          width="24"
          height="20"
          rx="2"
          stroke="#38bdf8"
          strokeWidth="2"
          fill="none"
        />
        <path d="M8 18H32" stroke="#38bdf8" strokeWidth="2" />
        <circle cx="20" cy="24" r="2" fill="#38bdf8" />
      </svg>
    ),
  },
  {
    label: "Low stock",
    value: "45",
    subtitle: "0 out / 0 low (+5)",
    icon: (
      <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 40 40" fill="none">
        <path
          d="M20 8L12 20H28L20 8Z"
          stroke="#ff9f43"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M20 16V18" stroke="#ff9f43" strokeWidth="2" strokeLinecap="round" />
        <circle cx="20" cy="22" r="0.5" fill="#ff9f43" stroke="#ff9f43" />
      </svg>
    ),
  },
  {
    label: "Capital value",
    value: "৳ 1,20,000",
    subtitle: "Cost Price",
    icon: (
      <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 40 40" fill="none">
        <path
          d="M8 28L15 21L22 28L32 18"
          stroke="#28c76f"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M26 18H32V24"
          stroke="#28c76f"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Inventory value",
    value: "৳ 1,50,000",
    subtitle: "Selling Price",
    icon: (
      <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 40 40" fill="none">
        <path
          d="M8 28L15 21L22 28L32 18"
          stroke="#28c76f"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M26 18H32V24"
          stroke="#28c76f"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const inventoryAlerts = [
  {
    product: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Toy",
    price: "100",
    stock: 5,
    status: "Publish",
  },
  {
    product: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Toy",
    price: "100",
    stock: 6,
    status: "Publish",
  },
  {
    product: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Toy",
    price: "100",
    stock: 7,
    status: "Publish",
  },
  {
    product: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Toy",
    price: "100",
    stock: 8,
    status: "Publish",
  },
];

const expiredAlerts = [
  {
    product: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Toy",
    expireIn: "35 Days",
    stock: 5,
    status: "Publish",
  },
  {
    product: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Toy",
    expireIn: "45 Days",
    stock: 5,
    status: "Publish",
  },
  {
    product: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Toy",
    expireIn: "75 Days",
    stock: 5,
    status: "Publish",
  },
  {
    product: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Toy",
    expireIn: "95 Days",
    stock: 5,
    status: "Publish",
  },
  {
    product: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Toy",
    expireIn: "135 Days",
    stock: 5,
    status: "Publish",
  },
];

export const Inventory = (): JSX.Element => {
  return (
    <div className="w-full min-h-screen bg-[#f8f8f8] p-3 sm:p-4 lg:p-6">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Header */}
        <div>
          <h1 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl tracking-[0] leading-[normal]">
            Inventory
          </h1>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
          {statsData.map((stat, index) => (
            <Card
              key={index}
              className="bg-white rounded-lg border-0 shadow-sm hover:shadow-md transition-shadow"
            >
              <CardContent className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs sm:text-sm mb-1 sm:mb-2">
                      {stat.label}
                    </div>
                    <div className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl lg:text-3xl mb-1">
                      {stat.value}
                    </div>
                    <div className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-[10px] sm:text-xs">
                      {stat.subtitle}
                    </div>
                  </div>
                  <div className="flex-shrink-0">{stat.icon}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search and Filters */}
        <Card className="bg-white rounded-lg border-0 shadow-sm">
          <CardContent className="p-3 sm:p-4 lg:p-5">
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-3 sm:gap-4">
              {/* Search */}
              <div className="relative w-full lg:w-80">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a]" />
                <Input
                  placeholder="Product Name"
                  className="pl-9 sm:pl-10 bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10"
                />
              </div>

              <Button
                variant="outline"
                className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm whitespace-nowrap"
              >
                Search
              </Button>

              {/* Sort by */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm whitespace-nowrap">
                  Sort by
                </span>
                <Button
                  variant="outline"
                  className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm"
                >
                  Stock low to high
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* Threshold Settings */}
              <div className="flex items-center gap-2 ml-auto flex-wrap">
                <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm whitespace-nowrap">
                  Set the low stock threshold at
                </span>
                <Input
                  type="number"
                  defaultValue="5"
                  className="w-16 sm:w-20 bg-[#f8f8f8] border-0 text-center h-9 sm:h-10"
                />
                <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm">
                  Unit
                </span>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm whitespace-nowrap">
                  Set the Low Expire threshold at
                </span>
                <Input
                  type="number"
                  defaultValue="5"
                  className="w-16 sm:w-20 bg-[#f8f8f8] border-0 text-center h-9 sm:h-10"
                />
                <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm">
                  Days
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
          {/* Inventory Alerts */}
          <Card className="bg-white rounded-lg border-0 shadow-sm">
            <CardContent className="p-0">
              {/* Header */}
              <div className="p-4 sm:p-5 border-b border-[#f0f0f0]">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-1">
                  Inventory alerts
                </h2>
                <p className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs sm:text-sm">
                  Review the most critical SKUs and plan replenishment
                </p>
                <div className="mt-3 px-3 py-2 bg-[#e8f5e9] rounded-lg">
                  <p className="[font-family:'Lato',Helvetica] font-normal text-[#28c76f] text-xs sm:text-sm">
                    Inventory looks healthy: No low-stock items.
                  </p>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="bg-[#e3f2fd]">
                      <th className="px-3 sm:px-4 py-3 text-left">
                        <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                          Product
                        </span>
                      </th>
                      <th className="px-3 sm:px-4 py-3 text-left">
                        <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                          Category
                        </span>
                      </th>
                      <th className="px-3 sm:px-4 py-3 text-left">
                        <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                          Price
                        </span>
                      </th>
                      <th className="px-3 sm:px-4 py-3 text-left">
                        <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                          Stock
                        </span>
                      </th>
                      <th className="px-3 sm:px-4 py-3 text-left">
                        <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                          Status
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventoryAlerts.map((item, index) => (
                      <tr
                        key={index}
                        className="border-b border-[#f0f0f0] hover:bg-[#f9f9f9] transition-colors"
                      >
                        <td className="px-3 sm:px-4 py-3">
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-xs sm:text-sm line-clamp-2">
                            {item.product}
                          </span>
                        </td>
                        <td className="px-3 sm:px-4 py-3">
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs sm:text-sm">
                            {item.category}
                          </span>
                        </td>
                        <td className="px-3 sm:px-4 py-3">
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-xs sm:text-sm">
                            {item.price}
                          </span>
                        </td>
                        <td className="px-3 sm:px-4 py-3">
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-xs sm:text-sm">
                            {item.stock}
                          </span>
                        </td>
                        <td className="px-3 sm:px-4 py-3">
                          <span className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium bg-[#e8f5e9] text-[#28c76f]">
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Expired Date Alerts */}
          <Card className="bg-white rounded-lg border-0 shadow-sm">
            <CardContent className="p-0">
              {/* Header */}
              <div className="p-4 sm:p-5 border-b border-[#f0f0f0]">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-1">
                  Expired date alerts
                </h2>
                <p className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs sm:text-sm">
                  Review the most critical SKUs and plan replenishment
                </p>
                <div className="mt-3 px-3 py-2 bg-[#e8f5e9] rounded-lg">
                  <p className="[font-family:'Lato',Helvetica] font-normal text-[#28c76f] text-xs sm:text-sm">
                    Inventory looks healthy: No low-stock items.
                  </p>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="bg-[#e3f2fd]">
                      <th className="px-3 sm:px-4 py-3 text-left">
                        <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                          Product
                        </span>
                      </th>
                      <th className="px-3 sm:px-4 py-3 text-left">
                        <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                          Category
                        </span>
                      </th>
                      <th className="px-3 sm:px-4 py-3 text-left">
                        <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                          Expire in
                        </span>
                      </th>
                      <th className="px-3 sm:px-4 py-3 text-left">
                        <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                          Stock
                        </span>
                      </th>
                      <th className="px-3 sm:px-4 py-3 text-left">
                        <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                          Status
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {expiredAlerts.map((item, index) => (
                      <tr
                        key={index}
                        className="border-b border-[#f0f0f0] hover:bg-[#f9f9f9] transition-colors"
                      >
                        <td className="px-3 sm:px-4 py-3">
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-xs sm:text-sm line-clamp-2">
                            {item.product}
                          </span>
                        </td>
                        <td className="px-3 sm:px-4 py-3">
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs sm:text-sm">
                            {item.category}
                          </span>
                        </td>
                        <td className="px-3 sm:px-4 py-3">
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-xs sm:text-sm">
                            {item.expireIn}
                          </span>
                        </td>
                        <td className="px-3 sm:px-4 py-3">
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-xs sm:text-sm">
                            {item.stock}
                          </span>
                        </td>
                        <td className="px-3 sm:px-4 py-3">
                          <span className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium bg-[#e8f5e9] text-[#28c76f]">
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
