import { Card, CardContent } from "../../../../components/ui/card";

const chartData = [
  { date: "Jan 25", mobile: 30, tab: 35, desktop: 40 },
  { date: "Jan 26", mobile: 30, tab: 35, desktop: 55 },
  { date: "Jan 27", mobile: 30, tab: 35, desktop: 70 },
  { date: "Jan 28", mobile: 30, tab: 35, desktop: 55 },
  { date: "Jan 29", mobile: 30, tab: 35, desktop: 40 },
  { date: "Jan 30", mobile: 30, tab: 35, desktop: 60 },
  { date: "Jan 31", mobile: 30, tab: 35, desktop: 40 },
];

const legendItems = [
  {
    label: "Mobile View",
    color: "#38bdf8",
  },
  {
    label: "Tab View",
    color: "#ff9f43",
  },
  {
    label: "Desktop View",
    color: "#9c27b0",
  },
];

export const OrderAnalyticsSection = (): JSX.Element => {
  const getBarHeight = (value: number) => {
    const baseHeight = 60;
    const increment = 2;
    return baseHeight + (value - 30) * increment;
  };

  return (
    <Card className="relative w-full bg-white rounded-lg overflow-hidden shadow-sm border border-[#e0e0e0] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
      <CardContent className="p-4 sm:p-5 lg:p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-base sm:text-lg">
            Order Analytics
          </h2>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-6">
          {legendItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2"
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs sm:text-sm">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="flex items-end justify-between gap-2 sm:gap-4 overflow-x-auto pb-2">
          {chartData.map((data, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-2 flex-1 min-w-[60px]"
            >
              <div className="flex items-end gap-1 w-full justify-center">
                <div
                  className="w-full max-w-[20px] bg-[#38bdf8] rounded-t"
                  style={{ height: `${getBarHeight(data.mobile)}px` }}
                />
                <div
                  className="w-full max-w-[20px] bg-[#ff9f43] rounded-t"
                  style={{ height: `${getBarHeight(data.tab)}px` }}
                />
                <div
                  className="w-full max-w-[20px] bg-[#9c27b0] rounded-t"
                  style={{ height: `${getBarHeight(data.desktop)}px` }}
                />
              </div>
              <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-[10px] sm:text-xs whitespace-nowrap">
                {data.date}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
