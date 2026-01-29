import { Card, CardContent } from "../../../../components/ui/card";

const orderStatusData = [
  {
    label: "Today",
    count: 35,
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4450-3.svg",
    iconBg: "bg-[#e3f2fd]",
  },
  {
    label: "Courier",
    count: 35,
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4450-5.svg",
    iconBg: "bg-[#fff3e0]",
  },
  {
    label: "Confirmed",
    count: 35,
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4450.svg",
    iconBg: "bg-[#e8f5e9]",
  },
  {
    label: "Pending",
    count: 35,
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4450-2.svg",
    iconBg: "bg-[#fff3e0]",
  },
  {
    label: "Canceled",
    count: 35,
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4450-4.svg",
    iconBg: "bg-[#ffebee]",
  },
  {
    label: "Returns",
    count: 35,
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4450-1.svg",
    iconBg: "bg-[#e3f2fd]",
  },
];

export const OrderStatusSection = (): JSX.Element => {
  return (
    <section className="flex flex-col gap-3 w-full translate-y-[-1rem] animate-fade-in opacity-0">
      <h2 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-base sm:text-lg tracking-[0] leading-[normal]">
        Order
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {orderStatusData.map((status, index) => (
          <Card
            key={index}
            className="bg-white rounded-lg shadow-sm border border-[#e0e0e0] translate-y-[-1rem] animate-fade-in opacity-0"
            style={
              {
                "--animation-delay": `${(index + 1) * 100}ms`,
              } as React.CSSProperties
            }
          >
            <CardContent className="p-3 sm:p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-lg ${status.iconBg} flex items-center justify-center`}>
                  <img
                    className="w-5 h-5"
                    alt={status.label}
                    src={status.icon}
                  />
                </div>
                <div className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl">
                  {status.count}
                </div>
              </div>
              <div className="[font-family:'Lato',Helvetica] font-medium text-[#8b909a] text-xs sm:text-sm">
                {status.label}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
