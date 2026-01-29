import { ChevronDown, MoreVertical, Plus, SearchIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

const products = [
  {
    sl: 110,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    name: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Watch",
    subCategory: "Mans Watch",
    priority: "57%",
    sku: "prf23456",
    tags: "New Arrival",
    status: "Publish",
  },
  {
    sl: 109,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-1.svg",
    name: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Watch",
    subCategory: "Mans Watch",
    priority: "80%",
    sku: "prf23456",
    tags: "New Arrival",
    status: "Publish",
  },
  {
    sl: 108,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-269-1.png",
    name: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Watch",
    subCategory: "Mans Watch",
    priority: "61%",
    sku: "prf23456",
    tags: "New Arrival",
    status: "Publish",
  },
  {
    sl: 107,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-51-2.svg",
    name: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Watch",
    subCategory: "Mans Watch",
    priority: "75%",
    sku: "prf23456",
    tags: "New Arrival",
    status: "Publish",
  },
  {
    sl: 106,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-3.svg",
    name: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Watch",
    subCategory: "Mans Watch",
    priority: "57%",
    sku: "prf23456",
    tags: "New Arrival",
    status: "Publish",
  },
  {
    sl: 105,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    name: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Watch",
    subCategory: "Mans Watch",
    priority: "69%",
    sku: "prf23456",
    tags: "New Arrival",
    status: "Publish",
  },
  {
    sl: 104,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-1.svg",
    name: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Watch",
    subCategory: "Mans Watch",
    priority: "90%",
    sku: "prf23456",
    tags: "New Arrival",
    status: "Publish",
  },
  {
    sl: 103,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-269-1.png",
    name: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Watch",
    subCategory: "Mans Watch",
    priority: "61%",
    sku: "prf23456",
    tags: "New Arrival",
    status: "Publish",
  },
  {
    sl: 102,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-51-2.svg",
    name: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Watch",
    subCategory: "Mans Watch",
    priority: "57%",
    sku: "prf23456",
    tags: "New Arrival",
    status: "Publish",
  },
  {
    sl: 101,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-3.svg",
    name: "Motorcycle Toy [Motorbike Model Showpiece for Boys, Gift for Kids]",
    category: "Watch",
    subCategory: "Mans Watch",
    priority: "51%",
    sku: "prf23456",
    tags: "New Arrival",
    status: "Publish",
  },
];

export const Products = (): JSX.Element => {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-[#f8f8f8] p-3 sm:p-4 lg:p-6">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl tracking-[0] leading-[normal]">
              Products
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto flex-wrap">
            {/* Search */}
            <div className="relative flex-1 sm:flex-initial sm:w-64">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a]" />
              <Input
                placeholder="Search products/sku"
                className="pl-9 sm:pl-10 bg-white border border-[#e0e0e0] [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10"
              />
            </div>

            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm whitespace-nowrap"
            >
              Search
            </Button>

            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm whitespace-nowrap"
            >
              Deep Search
            </Button>

            {/* Add Product Button */}
            <Button
              onClick={() => navigate("/products/upload")}
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] text-white hover:opacity-90 [font-family:'Lato',Helvetica] font-normal text-sm whitespace-nowrap"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </div>
        </div>

        {/* Actions Bar */}
        <Card className="bg-white rounded-lg border-0 shadow-sm">
          <CardContent className="p-3 sm:p-4">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 sm:gap-4">
              {/* Left Actions */}
              <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                <Button
                  variant="outline"
                  className="h-9 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 8L8 4M8 4L12 8M8 4V16"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Import
                </Button>

                <Button
                  variant="outline"
                  className="h-9 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 12L8 16M8 16L12 12M8 16V4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Export
                </Button>

                <Button
                  variant="outline"
                  className="h-9 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm"
                >
                  10 Products
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* Right Filters */}
              <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm whitespace-nowrap">
                  Filter:
                </span>

                <Button
                  variant="outline"
                  className="h-9 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm"
                >
                  All Category
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>

                <Button
                  variant="outline"
                  className="h-9 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm"
                >
                  All Brands
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>

                <Button
                  variant="outline"
                  className="h-9 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm"
                >
                  All Status
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products Table */}
        <Card className="bg-white rounded-lg border-0 shadow-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1400px]">
                <thead>
                  <tr className="bg-[#e3f2fd]">
                    <th className="px-3 sm:px-4 py-3 text-left w-12">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-[#d1d1d1] cursor-pointer"
                      />
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        SL
                      </span>
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Image
                      </span>
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Name
                      </span>
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Category
                      </span>
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Sub Category
                      </span>
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Priority
                      </span>
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        SKU
                      </span>
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Tags
                      </span>
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Status
                      </span>
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Action
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product, index) => (
                    <tr
                      key={index}
                      className="border-b border-[#f0f0f0] hover:bg-[#f9f9f9] transition-colors"
                    >
                      <td className="px-3 sm:px-4 py-3">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-[#d1d1d1] cursor-pointer"
                        />
                      </td>
                      <td className="px-3 sm:px-4 py-3">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {product.sl}
                        </span>
                      </td>
                      <td className="px-3 sm:px-4 py-3">
                        <div
                          className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-cover bg-center flex-shrink-0"
                          style={{
                            backgroundImage: `url(${product.image})`,
                          }}
                        />
                      </td>
                      <td className="px-3 sm:px-4 py-3 max-w-xs">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal] line-clamp-2">
                          {product.name}
                        </span>
                      </td>
                      <td className="px-3 sm:px-4 py-3">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-3 sm:px-4 py-3">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {product.subCategory}
                        </span>
                      </td>
                      <td className="px-3 sm:px-4 py-3">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {product.priority}
                        </span>
                      </td>
                      <td className="px-3 sm:px-4 py-3">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm tracking-[0] leading-[normal]">
                          {product.sku}
                        </span>
                      </td>
                      <td className="px-3 sm:px-4 py-3">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {product.tags}
                        </span>
                      </td>
                      <td className="px-3 sm:px-4 py-3">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#e8f5e9] text-[#28c76f]">
                          {product.status}
                        </span>
                      </td>
                      <td className="px-3 sm:px-4 py-3">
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
