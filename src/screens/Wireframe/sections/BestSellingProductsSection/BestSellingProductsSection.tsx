import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const timeFilters = [
  { label: "Day", active: true },
  { label: "Month", active: false },
  { label: "Year", active: false },
  { label: "All Time", active: false },
];

const products = [
  {
    name: "Apple iPhone 13",
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    totalOrder: 104,
    status: "Stock",
    statusColor: "#28c76f",
    price: "$999.00",
  },
  {
    name: "Nike Air Jordan",
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-1.svg",
    totalOrder: 56,
    status: "Stock out",
    statusColor: "#ea5455",
    price: "$999.00",
  },
  {
    name: "T-shirt",
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-269-1.png",
    totalOrder: 266,
    status: "Stock",
    statusColor: "#28c76f",
    price: "$999.00",
  },
  {
    name: "Cross Bag",
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-51-2.svg",
    totalOrder: 506,
    status: "Stock",
    statusColor: "#28c76f",
    price: "$999.00",
  },
];

export const BestSellingProductsSection = (): JSX.Element => {
  return (
    <Card className="bg-white rounded-lg shadow-sm border border-[#e0e0e0]">
      <CardContent className="p-4 sm:p-5 lg:p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          <h2 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-base sm:text-lg">
            Best Selling Product
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            {timeFilters.map((filter, index) => (
              <Button
                key={index}
                variant="ghost"
                size="sm"
                className={`h-auto px-3 py-1.5 rounded-lg text-xs ${
                  filter.active
                    ? "bg-[#ff9f43] text-white hover:bg-[#ff9f43]/90"
                    : "bg-[#f8f8f8] text-[#8b909a] hover:bg-[#f0f0f0]"
                }`}
              >
                {filter.label}
              </Button>
            ))}
            <Button
              variant="ghost"
              size="sm"
              className="h-auto px-3 py-1.5 rounded-lg bg-[#38bdf8] text-white hover:bg-[#38bdf8]/90 text-xs"
            >
              December 2025
            </Button>
          </div>
        </div>

        <div className="relative overflow-x-auto">
          <div className="min-w-[600px]">
            <div className="bg-[#f2f6ff] rounded-lg flex items-center mb-3">
              <div className="w-60 px-5 py-2">
                <span className="[font-family:'Lato',Helvetica] font-semibold text-[#6a717f] text-xs sm:text-sm">
                  PRODUCT
                </span>
              </div>
              <div className="px-5 py-2 flex-1">
                <span className="[font-family:'Lato',Helvetica] font-semibold text-[#6a717f] text-xs sm:text-sm">
                  TOTAL ORDER
                </span>
              </div>
              <div className="px-5 py-2 flex-1">
                <span className="[font-family:'Lato',Helvetica] font-semibold text-[#6a717f] text-xs sm:text-sm">
                  STATUS
                </span>
              </div>
              <div className="px-5 py-2 flex-1">
                <span className="[font-family:'Lato',Helvetica] font-semibold text-[#6a717f] text-xs sm:text-sm">
                  PRICE
                </span>
              </div>
            </div>

            {products.map((product, index) => (
              <div
                key={index}
                className="flex items-center rounded-lg hover:bg-[#f9f9f9] transition-colors"
              >
                <div className="w-60 px-5 py-3 flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl bg-cover bg-center flex-shrink-0"
                    style={{ backgroundImage: `url(${product.image})` }}
                  />
                  <span className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm truncate">
                    {product.name}
                  </span>
                </div>

                <div className="px-5 py-3 flex-1">
                  <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                    {product.totalOrder}
                  </span>
                </div>

                <div className="px-5 py-3 flex-1">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: product.statusColor }}
                    />
                    <span
                      className="[font-family:'Lato',Helvetica] font-normal text-sm"
                      style={{ color: product.statusColor }}
                    >
                      {product.status}
                    </span>
                  </div>
                </div>

                <div className="px-5 py-3 flex-1">
                  <span className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-sm">
                    {product.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
