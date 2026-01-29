import {
  BellIcon,
  GlobeIcon,
  MessageSquareIcon,
  SearchIcon,
  SettingsIcon,
  VideoIcon,
} from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";

const actionButtons = [
  {
    icon: GlobeIcon,
    label: "View Website",
  },
  {
    icon: VideoIcon,
    label: "Tutorials",
  },
];

export const HeaderSection = (): JSX.Element => {
  return (
    <header className="w-full bg-white rounded-lg p-3 sm:p-4 lg:p-6 flex flex-col lg:flex-row items-start lg:items-center gap-3 sm:gap-4 lg:gap-6 translate-y-[-1rem] animate-fade-in opacity-0">
      <div className="flex flex-col items-start w-full lg:w-auto lg:min-w-[200px] xl:min-w-[275px]">
        <h1 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-sm sm:text-base tracking-[0] leading-normal">
          Welcome back, Yuvraj
        </h1>
        <p className="[font-family:'Poppins',Helvetica] font-normal text-black text-xs tracking-[0] leading-normal">
          Monitor your business analytics and statistics.
        </p>
      </div>

      <div className="hidden md:flex items-center gap-2">
        {actionButtons.map((button, index) => (
          <Button
            key={index}
            variant="secondary"
            size="sm"
            className="h-auto bg-[#f8f8f8] hover:bg-[#ececec] text-black gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg [font-family:'Poppins',Helvetica] font-normal text-xs whitespace-nowrap"
          >
            <button.icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            <span className="hidden sm:inline">{button.label}</span>
          </Button>
        ))}
      </div>

      <div className="relative w-full lg:flex-1 lg:max-w-[292px]">
        <SearchIcon className="absolute left-2 top-1/2 -translate-y-1/2 h-5 w-5 sm:h-6 sm:w-6 text-black" />
        <Input
          type="text"
          placeholder="Search"
          className="h-8 sm:h-[34px] bg-[#f8f8f8] border-0 pl-8 sm:pl-10 pr-4 rounded-lg [font-family:'Poppins',Helvetica] font-normal text-xs placeholder:text-black w-full"
        />
      </div>

      <div className="flex items-center gap-3 sm:gap-4 ml-auto">
        <div className="flex items-center gap-2 sm:gap-4">
          <Button variant="ghost" size="icon" className="h-6 w-6 p-0">
            <BellIcon className="h-5 w-5 sm:h-6 sm:w-6 text-black" />
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6 p-0">
            <MessageSquareIcon className="h-5 w-5 sm:h-6 sm:w-6 text-black" />
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6 p-0">
            <SettingsIcon className="h-5 w-5 sm:h-6 sm:w-6 text-black" />
          </Button>
        </div>

        <div className="hidden sm:flex flex-col items-end">
          <span className="[font-family:'Poppins',Helvetica] font-normal text-black text-[9px] text-right tracking-[0] leading-normal">
            Admin
          </span>
          <span className="[font-family:'Poppins',Helvetica] font-normal text-black text-sm sm:text-base text-right tracking-[0] leading-normal">
            Yuvraj
          </span>
        </div>

        <Avatar className="h-8 w-8 sm:h-10 sm:w-10 lg:h-[42px] lg:w-[42px]">
          <AvatarImage
            src="https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-4422.svg"
            alt="Yuvraj"
          />
          <AvatarFallback>YV</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
};
