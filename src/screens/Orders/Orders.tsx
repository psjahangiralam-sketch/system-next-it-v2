import { ChevronDown, MoreVertical, Plus, SearchIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

const statsCards = [
  {
    label: "Total Orders",
    value: "1,240",
    change: "+14.4%",
    changeColor: "#28c76f",
    subtitle: "Last 7 days",
  },
  {
    label: "G M V",
    value: "240",
    change: "+20%",
    changeColor: "#28c76f",
    subtitle: "Last 7 days",
  },
  {
    label: "Pending",
    value: "3",
    subtitle: "Need confirmation",
    hasButton: true,
  },
  {
    label: "AVG Order",
    value: "BDT 555",
    change: "+5%",
    changeColor: "#ea5455",
    subtitle: "Per customer spend",
  },
];

const filterTabs = [
  { label: "All order", count: 240, active: true },
  { label: "Completed", count: 240, active: false },
  { label: "Pending", count: 240, active: false },
  { label: "Canceled", count: 240, active: false },
  { label: "Returned", count: 240, active: false },
];

const orders = [
  {
    no: 1,
    orderId: "#OR0001",
    sku: "#SK0001",
    product: "Wireless Bluetooth Headphones",
    productImage: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    customer: "Imam Hoshen Omob",
    phone: "+88 01788-888888",
    date: "01-01-2025",
    time: "06:32 PM",
    price: "49.99",
    payment: "Paid",
    status: "Delivered",
  },
  {
    no: 1,
    orderId: "#OR0001",
    sku: "#SK0001",
    product: "Wireless Bluetooth Headphones",
    productImage: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    customer: "Imam Hoshen Omob",
    phone: "+88 01788-888888",
    date: "01-01-2025",
    time: "06:32 PM",
    price: "49.99",
    payment: "Paid",
    status: "Delivered",
  },
  {
    no: 1,
    orderId: "#OR0001",
    sku: "#SK0001",
    product: "Wireless Bluetooth Headphones",
    productImage: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    customer: "Imam Hoshen Omob",
    phone: "+88 01788-888888",
    date: "01-01-2025",
    time: "06:32 PM",
    price: "49.99",
    payment: "Paid",
    status: "Delivered",
  },
  {
    no: 1,
    orderId: "#OR0001",
    sku: "#SK0001",
    product: "Wireless Bluetooth Headphones",
    productImage: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    customer: "Imam Hoshen Omob",
    phone: "+88 01788-888888",
    date: "01-01-2025",
    time: "06:32 PM",
    price: "49.99",
    payment: "Paid",
    status: "Delivered",
  },
  {
    no: 1,
    orderId: "#OR0001",
    sku: "#SK0001",
    product: "Wireless Bluetooth Headphones",
    productImage: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    customer: "Imam Hoshen Omob",
    phone: "+88 01788-888888",
    date: "01-01-2025",
    time: "06:32 PM",
    price: "49.99",
    payment: "Paid",
    status: "Delivered",
  },
  {
    no: 1,
    orderId: "#OR0001",
    sku: "#SK0001",
    product: "Wireless Bluetooth Headphones",
    productImage: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    customer: "Imam Hoshen Omob",
    phone: "+88 01788-888888",
    date: "01-01-2025",
    time: "06:32 PM",
    price: "49.99",
    payment: "Paid",
    status: "Delivered",
  },
  {
    no: 1,
    orderId: "#OR0001",
    sku: "#SK0001",
    product: "Wireless Bluetooth Headphones",
    productImage: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    customer: "Imam Hoshen Omob",
    phone: "+88 01788-888888",
    date: "01-01-2025",
    time: "06:32 PM",
    price: "49.99",
    payment: "Paid",
    status: "Delivered",
  },
  {
    no: 1,
    orderId: "#OR0001",
    sku: "#SK0001",
    product: "Wireless Bluetooth Headphones",
    productImage: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    customer: "Imam Hoshen Omob",
    phone: "+88 01788-888888",
    date: "01-01-2025",
    time: "06:32 PM",
    price: "49.99",
    payment: "Paid",
    status: "Delivered",
  },
  {
    no: 1,
    orderId: "#OR0001",
    sku: "#SK0001",
    product: "Wireless Bluetooth Headphones",
    productImage: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    customer: "Imam Hoshen Omob",
    phone: "+88 01788-888888",
    date: "01-01-2025",
    time: "06:32 PM",
    price: "49.99",
    payment: "Paid",
    status: "Delivered",
  },
  {
    no: 1,
    orderId: "#OR0001",
    sku: "#SK0001",
    product: "Wireless Bluetooth Headphones",
    productImage: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    customer: "Imam Hoshen Omob",
    phone: "+88 01788-888888",
    date: "01-01-2025",
    time: "06:32 PM",
    price: "49.99",
    payment: "Paid",
    status: "Delivered",
  },
];

export const Orders = (): JSX.Element => {
  return (
    <div className="w-full min-h-screen bg-[#f8f8f8] p-3 sm:p-4 lg:p-6">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl tracking-[0] leading-[normal]">
              Order List
            </h1>
          </div>

          <Button className="h-10 sm:h-11 px-4 sm:px-5 rounded-lg bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] text-white hover:opacity-90 [font-family:'Lato',Helvetica] font-medium text-sm">
            <Plus className="w-5 h-5 mr-2" />
            Add Order
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {statsCards.map((stat, index) => (
            <Card
              key={index}
              className="bg-white rounded-lg border-0 shadow-sm hover:shadow-md transition-shadow"
            >
              <CardContent className="p-4 sm:p-5">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="[font-family:'Lato',Helvetica] font-medium text-[#8b909a] text-sm">
                    {stat.label}
                  </h3>
                  <button className="text-[#8b909a] hover:text-[#23272e]">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-2xl sm:text-3xl">
                        {stat.value}
                      </span>
                      {stat.change && (
                        <span
                          className="[font-family:'Lato',Helvetica] font-medium text-sm"
                          style={{ color: stat.changeColor }}
                        >
                          {stat.change}
                        </span>
                      )}
                    </div>
                    <p className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs">
                      {stat.subtitle}
                    </p>
                  </div>

                  {stat.hasButton && (
                    <Button className="h-8 px-4 rounded-lg bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] text-white hover:opacity-90 text-xs">
                      View
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filter Tabs and Search */}
        <Card className="bg-white rounded-lg border-0 shadow-sm">
          <CardContent className="p-4 sm:p-5">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              {/* Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                {filterTabs.map((tab, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className={`h-9 px-4 rounded-lg text-sm ${
                      tab.active
                        ? "bg-[#f0f9ff] text-[#38bdf8] hover:bg-[#f0f9ff]"
                        : "text-[#8b909a] hover:bg-[#f8f8f8]"
                    } [font-family:'Lato',Helvetica] font-medium`}
                  >
                    {tab.label}
                    <span
                      className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                        tab.active
                          ? "bg-[#38bdf8] text-white"
                          : "bg-[#f0f0f0] text-[#8b909a]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </Button>
                ))}
              </div>

              {/* Search and Actions */}
              <div className="flex items-center gap-2 w-full lg:w-auto">
                <div className="relative flex-1 lg:w-64">
                  <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8b909a]" />
                  <Input
                    placeholder="Search order report"
                    className="pl-9 bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9"
                  />
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  className="h-9 w-9 rounded border-[#e0e0e0] flex-shrink-0"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 10H15M2.5 5H17.5M7.5 15H12.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Button>

                <Button
                  variant="outline"
                  size="icon"
                  className="h-9 w-9 rounded border-[#e0e0e0] flex-shrink-0"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3 4H17M3 10H17M3 16H17"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </Button>

                <Button
                  variant="outline"
                  size="icon"
                  className="h-9 w-9 rounded border-[#e0e0e0] flex-shrink-0"
                >
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Orders Table */}
        <Card className="bg-white rounded-lg border-0 shadow-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1200px]">
                <thead>
                  <tr className="bg-[#f8f8f8] border-b border-[#e0e0e0]">
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs tracking-[0] leading-[normal]">
                        No.
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs tracking-[0] leading-[normal]">
                        Order Id
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs tracking-[0] leading-[normal]">
                        SKU
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs tracking-[0] leading-[normal]">
                        Product
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs tracking-[0] leading-[normal]">
                        Customer Info
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs tracking-[0] leading-[normal]">
                        Date
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs tracking-[0] leading-[normal]">
                        Price
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs tracking-[0] leading-[normal]">
                        Payment
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs tracking-[0] leading-[normal]">
                        Status
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs tracking-[0] leading-[normal]">
                        Action
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, index) => (
                    <tr
                      key={index}
                      className="border-b border-[#f0f0f0] hover:bg-[#f9f9f9] transition-colors"
                    >
                      <td className="px-4 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                          {order.no}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm">
                          {order.orderId}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm">
                          {order.sku}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-lg bg-cover bg-center flex-shrink-0"
                            style={{
                              backgroundImage: `url(${order.productImage})`,
                            }}
                          />
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm line-clamp-2">
                            {order.product}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-col">
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                            {order.customer}
                          </span>
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs">
                            {order.phone}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-col">
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                            {order.date}
                          </span>
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs">
                            {order.time}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm">
                          {order.price}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-[#28c76f]" />
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                            {order.payment}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <svg
                            className="w-4 h-4 text-[#28c76f]"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <path
                              d="M8 0L10 6H16L11 10L13 16L8 12L3 16L5 10L0 6H6L8 0Z"
                              fill="currentColor"
                            />
                          </svg>
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#28c76f] text-sm">
                            {order.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 p-0"
                        >
                          <MoreVertical className="w-4 h-4 text-[#8b909a]" />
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
                className="h-9 px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.5 15L7.5 10L12.5 5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Previous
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
                className="h-9 px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm"
              >
                Next
                <svg
                  className="w-4 h-4 ml-2"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7.5 15L12.5 10L7.5 5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
