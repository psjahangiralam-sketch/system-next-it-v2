import { BestSellingProductsSection } from "./sections/BestSellingProductsSection";
import { HeaderSection } from "./sections/HeaderSection";
import { MainMenuSection } from "./sections/MainMenuSection/MainMenuSection";
import { NotificationSection } from "./sections/NotificationSection";
import { OrderAnalyticsSection } from "./sections/OrderAnalyticsSection/OrderAnalyticsSection";
import { OrderStatusSection } from "./sections/OrderStatusSection";
import { SalesPerformanceSection } from "./sections/SalesPerformanceSection/SalesPerformanceSection";
import { TopProductsSection } from "./sections/TopProductsSection/TopProductsSection";
import { VisitorStatsSection } from "./sections/VisitorStatsSection/VisitorStatsSection";

export const Wireframe = (): JSX.Element => {
  return (
    <div className="w-full min-h-screen p-3 sm:p-4 lg:p-6 flex flex-col gap-4 sm:gap-6">
      {/* Header */}
      <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <HeaderSection />
      </div>

      {/* Top Row: Visitor Stats + Order Analytics Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] xl:grid-cols-[350px_1fr] gap-4 sm:gap-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
        <div className="w-full">
          <VisitorStatsSection />
        </div>
        <div className="w-full">
          <OrderAnalyticsSection />
        </div>
      </div>

      {/* Order Status Cards */}
      <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
        <OrderStatusSection />
      </div>

      {/* Main Content Row: Sale Performance + Sale By Category */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_400px] gap-4 sm:gap-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms]">
        <div className="w-full">
          <SalesPerformanceSection />
        </div>
        <div className="w-full">
          <NotificationSection />
        </div>
      </div>

      {/* Bottom Row: Best Selling Products + Top Products */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_400px] gap-4 sm:gap-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1000ms]">
        <div className="w-full">
          <BestSellingProductsSection />
        </div>
        <div className="w-full">
          <TopProductsSection />
        </div>
      </div>
    </div>
  );
};
