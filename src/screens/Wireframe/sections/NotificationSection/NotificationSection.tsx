import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";

const categoryData = [
  {
    color: "bg-[#5d36ff]",
    label: "Hair care",
    percentage: "5%",
  },
  {
    color: "bg-[#faa43f]",
    label: "Lip care",
    percentage: "6%",
  },
  {
    color: "bg-[#36c5f0]",
    label: "Cream",
    percentage: "11%",
  },
  {
    color: "bg-[#f35050]",
    label: "Serum",
    percentage: "11%",
  },
  {
    color: "bg-[#aedf33]",
    label: "Skin care",
    percentage: "11%",
  },
  {
    color: "bg-[#a155b9]",
    label: "Air Condition",
    percentage: "25%",
  },
  {
    color: "bg-[#ffbb99]",
    label: "Home & kitchen",
    percentage: "30%",
  },
];

export const NotificationSection = (): JSX.Element => {
  return (
    <Card className="w-full bg-white rounded-lg overflow-hidden shadow-sm border border-[#e0e0e0]">
      <CardHeader className="px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-0">
        <CardTitle className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-base sm:text-lg">
          Sale By Category
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col items-center px-4 sm:px-5 lg:px-6 pb-4 sm:pb-5 lg:pb-6">
        <div className="relative w-48 h-48 sm:w-56 sm:h-56 my-4">
          <img
            className="w-full h-full"
            alt="Sales by category chart"
            src="https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-2640.svg"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 w-full">
          {categoryData.map((category, index) => (
            <div
              key={index}
              className="flex items-center gap-2"
            >
              <div
                className={`w-3 h-3 ${category.color} rounded-sm flex-shrink-0`}
              />
              <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-xs sm:text-sm truncate flex-1">
                {category.label}
              </span>
              <span className="[font-family:'Lato',Helvetica] font-medium text-[#8b909a] text-xs sm:text-sm">
                ({category.percentage})
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
