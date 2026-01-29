import { ChevronDown, Filter } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

type FilterType = "allType" | "allActions" | "byAdmin";

const activityData = [
  {
    sl: 100,
    action: "Product_edit",
    actionIcon: "✏️",
    entity: "Order 2565",
    entityType: "Order",
    description: "Bulk order deletion by ornob123",
    badge: "Bulk",
    vendor: "ornob123",
    dateTime: "Jan 1, 2025. 01:49 AM",
  },
  {
    sl: 100,
    action: "Bulk_delete",
    actionIcon: "🗑️",
    entity: "Order 2565",
    entityType: "Order",
    description: "Bulk order deletion by ornob123",
    badge: "Bulk",
    vendor: "ornob123",
    dateTime: "Jan 1, 2025. 01:49 AM",
  },
  {
    sl: 100,
    action: "Bulk_delete",
    actionIcon: "🗑️",
    entity: "Order 2565",
    entityType: "Order",
    description: "Bulk order deletion by ornob123",
    badge: "Bulk",
    vendor: "ornob123",
    dateTime: "Jan 1, 2025. 01:49 AM",
  },
  {
    sl: 100,
    action: "Bulk_delete",
    actionIcon: "🗑️",
    entity: "Order 2565",
    entityType: "Order",
    description: "Bulk order deletion by ornob123",
    badge: "Bulk",
    vendor: "ornob123",
    dateTime: "Jan 1, 2025. 01:49 AM",
  },
  {
    sl: 100,
    action: "Bulk_delete",
    actionIcon: "🗑️",
    entity: "Order 2565",
    entityType: "Order",
    description: "Bulk order deletion by ornob123",
    badge: "Bulk",
    vendor: "ornob123",
    dateTime: "Jan 1, 2025. 01:49 AM",
  },
  {
    sl: 100,
    action: "Bulk_delete",
    actionIcon: "🗑️",
    entity: "Order 2565",
    entityType: "Order",
    description: "Bulk order deletion by ornob123",
    badge: "Bulk",
    vendor: "ornob123",
    dateTime: "Jan 1, 2025. 01:49 AM",
  },
];

export const ActivityLog = (): JSX.Element => {
  const [startDate, setStartDate] = useState("01-01-2025");
  const [endDate, setEndDate] = useState("01-01-2026");

  return (
    <div className="w-full min-h-screen bg-[#f8f8f8] p-3 sm:p-4 lg:p-6">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl tracking-[0] leading-[normal]">
              Activity Log
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            {/* Date Range */}
            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
            >
              {startDate}
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>

            <span className="text-[#8b909a] text-sm">To</span>

            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
            >
              {endDate}
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>

            {/* All Type */}
            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
            >
              All Type
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>

            {/* All Actions */}
            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
            >
              All Actions
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>

            {/* By Admin */}
            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
            >
              By Admin
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>

            {/* Clear Filter */}
            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border-2 border-[#ff9f43] text-[#ff9f43] hover:bg-[#ff9f43]/5 text-sm"
            >
              <Filter className="w-4 h-4 mr-2" />
              Clear filter
            </Button>
          </div>
        </div>

        {/* Activity Table */}
        <Card className="bg-white rounded-lg border-0 shadow-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1200px]">
                <thead>
                  <tr className="bg-[#e3f2fd]">
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        SL
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Action
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Entity
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Description
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Vendor
                      </span>
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left">
                      <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm tracking-[0] leading-[normal]">
                        Date & Time
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {activityData.map((activity, index) => (
                    <tr
                      key={index}
                      className="border-b border-[#f0f0f0] hover:bg-[#f9f9f9] transition-colors"
                    >
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {activity.sl}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-base">{activity.actionIcon}</span>
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#6366f1] text-sm tracking-[0] leading-[normal]">
                            {activity.action}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <div className="flex flex-col">
                          <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm tracking-[0] leading-[normal]">
                            {activity.entity}
                          </span>
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs tracking-[0] leading-[normal]">
                            {activity.entityType}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                            {activity.description}
                          </span>
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-[#e3f2fd] text-[#38bdf8]">
                            {activity.badge}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {activity.vendor}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm tracking-[0] leading-[normal]">
                          {activity.dateTime}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-6 border-t border-[#f0f0f0]">
              <Button
                variant="outline"
                className="h-9 sm:h-10 px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm"
              >
                ← Previous
              </Button>

              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5, "....", 24].map((page, index) => (
                  <Button
                    key={index}
                    variant={page === 1 ? "default" : "outline"}
                    size="icon"
                    className={`h-9 w-9 rounded text-sm ${
                      page === 1
                        ? "bg-[#38bdf8] text-white border-0 hover:bg-[#38bdf8]/90"
                        : "border-[#e0e0e0] text-[#23272e] hover:bg-gray-50"
                    }`}
                  >
                    {page}
                  </Button>
                ))}
              </div>

              <Button
                variant="outline"
                className="h-9 sm:h-10 px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm"
              >
                Next →
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
