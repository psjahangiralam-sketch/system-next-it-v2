import { Card, CardContent } from "../../../../components/ui/card";

const statsData = [
  {
    label: "Products on Hands",
    value: "4",
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4428-2.svg",
  },
  {
    label: "Total Orders",
    value: "65",
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4428-3.svg",
  },
  {
    label: "Reserved Price",
    value: "35",
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4428-1.svg",
  },
  {
    label: "Low Stock",
    value: "45",
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4428-4.svg",
  },
  {
    label: "To be Reviewed",
    value: "452",
    icon: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4428.svg",
  },
];

const carouselDots = [
  { active: false },
  { active: true },
  { active: false },
  { active: false },
  { active: false },
];

export const MainMenuSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white rounded-lg p-3 sm:p-4 lg:p-6 translate-y-[-1rem] animate-fade-in opacity-0">
      <h2 className="font-semibold text-black text-sm sm:text-base [font-family:'Poppins',Helvetica] tracking-[0] leading-[normal] mb-4 sm:mb-6">
        Order Analytics
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
        {statsData.map((stat, index) => (
          <Card
            key={`stat-${index}`}
            className="bg-[#f8f8f8] border-0 translate-y-[-1rem] animate-fade-in opacity-0"
            style={
              {
                "--animation-delay": `${(index + 1) * 100}ms`,
              } as React.CSSProperties
            }
          >
            <CardContent className="p-3 sm:p-4 relative min-h-[60px] sm:min-h-[68px]">
              <div className="flex flex-col justify-between h-full">
                <div className="[font-family:'Poppins',Helvetica] font-medium text-black text-xl sm:text-2xl tracking-[0] leading-[normal]">
                  {stat.value}
                </div>
                <div className="[font-family:'Poppins',Helvetica] font-medium text-black text-xs tracking-[0] leading-[normal]">
                  {stat.label}
                </div>
              </div>
              <img
                className="absolute top-1/2 -translate-y-1/2 right-3 sm:right-4 w-9 h-9 sm:w-11 sm:h-11"
                alt={stat.label}
                src={stat.icon}
              />
            </CardContent>
          </Card>
        ))}

        <Card
          className="bg-[#f8f8f8] border-0 translate-y-[-1rem] animate-fade-in opacity-0"
          style={{ "--animation-delay": "600ms" } as React.CSSProperties}
        >
          <CardContent className="p-3 sm:p-4 relative min-h-[60px] sm:min-h-[68px]">
            <div className="[font-family:'Poppins',Helvetica] font-normal text-black text-xs tracking-[0] leading-[normal] mb-2">
              Language
            </div>
            <div className="flex items-center gap-0 w-20 sm:w-[92px] h-6 rounded-3xl border border-solid border-white overflow-hidden">
              <div className="flex items-center justify-center bg-white rounded-[20px] px-2 py-1">
                <span className="[font-family:'Poppins',Helvetica] font-normal text-black text-xs tracking-[0] leading-[normal]">
                  Eng
                </span>
              </div>
              <div className="flex items-center justify-center px-2 py-1">
                <span className="[font-family:'Poppins',Helvetica] font-normal text-black text-xs tracking-[0] leading-[normal]">
                  বল
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="bg-[#f8f8f8] border-0 relative overflow-hidden translate-y-[-1rem] animate-fade-in opacity-0"
          style={{ "--animation-delay": "700ms" } as React.CSSProperties}
        >
          <CardContent className="p-3 sm:p-4 relative min-h-[60px] sm:min-h-[68px]">
            <div className="absolute top-1/2 -translate-y-1/2 left-1/4 w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)]" />
            <div className="relative z-10 flex items-center justify-between h-full">
              <div className="[font-family:'Poppins',Helvetica] font-medium text-black text-sm sm:text-base tracking-[0] leading-[normal]">
                01/01
              </div>
              <div className="[font-family:'Poppins',Helvetica] font-medium text-white text-xl sm:text-2xl tracking-[0] leading-[normal]">
                Thu
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="bg-[#f8f8f8] border-0 sm:col-span-2 lg:col-span-1 translate-y-[-1rem] animate-fade-in opacity-0"
          style={{ "--animation-delay": "800ms" } as React.CSSProperties}
        >
          <CardContent className="p-3 sm:p-4 h-32 sm:h-[152px] flex flex-col">
            <div className="[font-family:'Poppins',Helvetica] font-normal text-black text-xs tracking-[0] leading-[normal] mb-2 sm:mb-3">
              Important Notification
            </div>
            <div className="flex-1 flex items-center bg-white rounded-lg overflow-hidden mb-2">
              <img
                className="w-full h-auto max-h-12 sm:max-h-[54px] object-contain"
                alt="Notification"
                src="https://c.animaapp.com/mktdxbelSlx7Q6/img/image-331.png"
              />
            </div>
            <div className="flex items-center justify-center gap-1">
              {carouselDots.map((dot, index) => (
                <div
                  key={`dot-${index}`}
                  className={`${
                    dot.active
                      ? "w-4 h-2 rounded-[32px] bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)]"
                      : "w-2 h-2 bg-white rounded"
                  }`}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
