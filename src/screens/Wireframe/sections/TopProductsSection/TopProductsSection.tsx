import { SearchIcon } from "lucide-react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import { ScrollArea } from "../../../../components/ui/scroll-area";

const products = [
  {
    id: 1,
    name: "Apple iPhone 13",
    itemNumber: "#FXZ-4567",
    price: "$999.00",
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
  },
  {
    id: 2,
    name: "Nike Air Jordan",
    itemNumber: "#FXZ-4567",
    price: "$72.40",
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-1.svg",
  },
  {
    id: 3,
    name: "T-shirt",
    itemNumber: "#FXZ-4567",
    price: "$35.40",
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-269-1.png",
  },
  {
    id: 4,
    name: "Assorted Cross Bag",
    itemNumber: "#FXZ-4567",
    price: "$80.00",
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-51-3.svg",
  },
  {
    id: 5,
    name: "Fur Pom Gloves",
    itemNumber: "#FXZ-4567",
    price: "$20.00",
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-3.svg",
  },
];

export const TopProductsSection = (): JSX.Element => {
  return (
    <Card className="w-full bg-white rounded-lg shadow-sm border border-[#e0e0e0]">
      <CardContent className="flex flex-col gap-3 sm:gap-4 p-4 sm:p-5 lg:p-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-base sm:text-lg">
              Top Products
            </h2>
            <button className="text-[#38bdf8] [font-family:'Lato',Helvetica] font-normal text-xs hover:underline">
              All product
            </button>
          </div>

          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8b909a]" />
            <Input
              placeholder="Search"
              className="pl-9 bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-10"
            />
          </div>
        </div>

        <ScrollArea className="h-80 sm:h-96">
          <div className="flex flex-col gap-3 pr-2">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-3 pb-3 border-b border-[#f0f0f0] last:border-b-0 cursor-pointer hover:bg-[#f9f9f9] rounded-lg px-2 py-2 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-[#f8f8f8]">
                  <img
                    className="w-full h-full object-cover"
                    alt={product.name}
                    src={product.image}
                  />
                </div>

                <div className="flex flex-col flex-1 min-w-0">
                  <h3 className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm truncate">
                    {product.name}
                  </h3>
                  <p className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs">
                    Item: {product.itemNumber}
                  </p>
                </div>

                <div className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-sm flex-shrink-0">
                  {product.price}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
