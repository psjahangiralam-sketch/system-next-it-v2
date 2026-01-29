import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const timeFilters = [
  { label: "Placed Order", active: true, color: "bg-[#38bdf8]" },
  { label: "Order Delivered", active: false, color: "bg-[#ff9f43]" },
  { label: "Order Cancel", active: false, color: "bg-[#ea5455]" },
];

const dateFilters = [
  { label: "Day", active: true },
  { label: "Month", active: false },
  { label: "Year", active: false },
  { label: "All Time", active: false },
];

export const SalesPerformanceSection = (): JSX.Element => {
  return (
    <Card className="w-full bg-white rounded-lg shadow-sm border border-[#e0e0e0]">
      <CardContent className="p-4 sm:p-5 lg:p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          <h2 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-base sm:text-lg">
            Sale Performance
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            {dateFilters.map((filter, index) => (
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

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          {timeFilters.map((filter, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${filter.color}`} />
              <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs sm:text-sm">
                {filter.label}
              </span>
            </div>
          ))}
        </div>

        {/* Chart Area */}
        <div className="relative w-full h-64 sm:h-72 lg:h-80">
          <img
            className="w-full h-full object-contain"
            alt="Sales performance chart"
            src="https://c.animaapp.com/mktdxbelSlx7Q6/img/group-13.png"
          />
        </div>
      </CardContent>
    </Card>
  );
};
