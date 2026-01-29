import { Card, CardContent } from "../../../../components/ui/card";

const visitorStats = [
  {
    title: "Online Now",
    subtitle: "Active visitors on site",
    value: "35",
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/fluent-live-24-regular.svg",
    iconBg: "bg-[#e3f2fd]",
    iconColor: "text-[#008cff]",
  },
  {
    title: "Today visitors",
    subtitle: "Last 7 days: 4",
    value: "35",
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/fluent-people-community-20-regular.svg",
    iconBg: "bg-[#fff3e0]",
    iconColor: "text-[#ff9f43]",
  },
  {
    title: "Total visitors",
    subtitle: "15 page view",
    value: "35",
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/streamline-plump-web.svg",
    iconBg: "bg-[#f3e5f5]",
    iconColor: "text-[#9c27b0]",
  },
];

export const VisitorStatsSection = (): JSX.Element => {
  return (
    <section className="flex flex-col gap-3 sm:gap-4 w-full h-full">
      {visitorStats.map((stat, index) => (
        <Card
          key={index}
          className="relative w-full bg-white rounded-lg overflow-hidden shadow-sm border border-[#e0e0e0] translate-y-[-0.5rem] animate-fade-in opacity-0 flex-1"
          style={
            { "--animation-delay": `${index * 100}ms` } as React.CSSProperties
          }
        >
          <CardContent className="relative flex items-center gap-3 sm:gap-4 p-4 sm:p-5 h-full">
            <div className={`w-12 h-12 rounded-lg ${stat.iconBg} flex items-center justify-center flex-shrink-0`}>
              <img
                className="w-6 h-6"
                alt={stat.title}
                src={stat.icon}
              />
            </div>

            <div className="flex flex-col flex-1 min-w-0">
              <h3 className={`[font-family:'Lato',Helvetica] font-semibold text-sm tracking-[0] leading-normal ${stat.iconColor}`}>
                {stat.title}
              </h3>
              <p className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs tracking-[0] leading-normal truncate">
                {stat.subtitle}
              </p>
            </div>

            <div className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-2xl tracking-[0] leading-normal flex-shrink-0">
              {stat.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
};
