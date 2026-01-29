import { ChevronDown, MoreVertical, Plus, SearchIcon, Star } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

type TabType = "customers" | "reviews";

const statsData = [
  {
    label: "Customer",
    value: "45",
    subtitle: "Total user",
    bgColor: "bg-[#e3f2fd]",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
          stroke="#38bdf8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 22C20 18.134 16.4183 15 12 15C7.58172 15 4 18.134 4 22"
          stroke="#38bdf8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Review",
    value: "45",
    subtitle: "Consumers review",
    bgColor: "bg-[#fff3e0]",
    icon: (
      <Star className="w-6 h-6 text-[#ff9f43] fill-[#ff9f43]" />
    ),
  },
  {
    label: "Recurring customers",
    value: "45",
    subtitle: "Repeat customers",
    bgColor: "bg-[#e8f5e9]",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path
          d="M17 8L21 12M21 12L17 16M21 12H9M7 16L3 12M3 12L7 8M3 12H15"
          stroke="#28c76f"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Blocked",
    value: "45",
    subtitle: "Blocked users",
    bgColor: "bg-[#ffebee]",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#ea5455" strokeWidth="2" />
        <path d="M5 5L19 19" stroke="#ea5455" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

const customersData = [
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    name: "Imam Hoshen Ornob",
    contact: "01612-654654",
    email: "ornob423@gmail.com",
    status: "Active",
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    name: "Imam Hoshen Ornob",
    contact: "01612-654654",
    email: "ornob423@gmail.com",
    status: "Active",
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    name: "Imam Hoshen Ornob",
    contact: "01612-654654",
    email: "ornob423@gmail.com",
    status: "Active",
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    name: "Imam Hoshen Ornob",
    contact: "01612-654654",
    email: "ornob423@gmail.com",
    status: "Active",
  },
];

const reviewsData = [
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    name: "Imam Hoshen",
    rating: 5,
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    name: "Imam Hoshen",
    rating: 5,
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    name: "Imam Hoshen",
    rating: 3,
  },
  {
    sl: 100,
    image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png",
    name: "Imam Hoshen",
    rating: 1,
  },
];

export const Customers = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState<TabType>("customers");
  const [selectedCustomers, setSelectedCustomers] = useState<number[]>([]);
  const [selectedReviews, setSelectedReviews] = useState<number[]>([]);

  const toggleSelectAllCustomers = () => {
    if (selectedCustomers.length === customersData.length) {
      setSelectedCustomers([]);
    } else {
      setSelectedCustomers(customersData.map((_, index) => index));
    }
  };

  const toggleSelectCustomer = (index: number) => {
    if (selectedCustomers.includes(index)) {
      setSelectedCustomers(selectedCustomers.filter((i) => i !== index));
    } else {
      setSelectedCustomers([...selectedCustomers, index]);
    }
  };

  const toggleSelectAllReviews = () => {
    if (selectedReviews.length === reviewsData.length) {
      setSelectedReviews([]);
    } else {
      setSelectedReviews(reviewsData.map((_, index) => index));
    }
  };

  const toggleSelectReview = (index: number) => {
    if (selectedReviews.includes(index)) {
      setSelectedReviews(selectedReviews.filter((i) => i !== index));
    } else {
      setSelectedReviews([...selectedReviews, index]);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#f8f8f8] p-3 sm:p-4 lg:p-6">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-4">
            <h1 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl tracking-[0] leading-[normal]">
              Customers
            </h1>
            <h2 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl tracking-[0] leading-[normal]">
              Review
            </h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto flex-wrap">
            {/* Search */}
            <div className="relative flex-1 sm:flex-initial sm:w-48">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a]" />
              <Input
                placeholder="Search Category"
                className="pl-9 sm:pl-10 bg-white border border-[#e0e0e0] [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10"
              />
            </div>

            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm whitespace-nowrap"
            >
              Search
            </Button>

            {/* All Status Dropdown */}
            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm whitespace-nowrap"
            >
              All Status
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>

            {/* 10 Tags Dropdown */}
            <Button
              variant="outline"
              className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm whitespace-nowrap"
            >
              10 Tags
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>

            {/* Add Customer Button */}
            <Button className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] text-white hover:opacity-90 [font-family:'Lato',Helvetica] font-normal text-sm whitespace-nowrap">
              <Plus className="w-4 h-4 mr-2" />
              Add Customer
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {statsData.map((stat, index) => (
            <Card
              key={index}
              className="bg-white rounded-lg border-0 shadow-sm hover:shadow-md transition-shadow"
            >
              <CardContent className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="[font-family:'Lato',Helvetica] font-medium text-[#8b909a] text-xs sm:text-sm mb-2">
                      {stat.label}
                    </div>
                    <div className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-2xl sm:text-3xl mb-1">
                      {stat.value}
                    </div>
                    <div className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs">
                      {stat.subtitle}
                    </div>
                  </div>
                  <div className={`flex-shrink-0 w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                    {stat.icon}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Card */}
        <Card className="bg-white rounded-lg border-0 shadow-sm">
          <CardContent className="p-0">
            {/* Two Column Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-2 divide-y xl:divide-y-0 xl:divide-x divide-[#f0f0f0]">
              {/* Customers Section */}
              <div className="flex flex-col">
                {/* Search and Sort */}
                <div className="p-4 sm:p-5 border-b border-[#f0f0f0]">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <div className="relative flex-1 w-full">
                      <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8b909a]" />
                      <Input
                        placeholder="Search Customers"
                        className="pl-9 bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10"
                      />
                    </div>
                    <Button
                      variant="outline"
                      className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm whitespace-nowrap"
                    >
                      Search
                    </Button>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-[#8b909a] whitespace-nowrap">Sort by</span>
                      <Button
                        variant="outline"
                        className="h-9 sm:h-10 px-3 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
                      >
                        Newest
                        <ChevronDown className="w-4 h-4 ml-2" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9"
                      >
                        <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
                          <path d="M3 4H17M3 10H17M3 16H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Customers Table */}
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px]">
                    <thead>
                      <tr className="bg-[#e3f2fd]">
                        <th className="px-4 py-3 text-left w-12">
                          <input
                            type="checkbox"
                            checked={selectedCustomers.length === customersData.length}
                            onChange={toggleSelectAllCustomers}
                            className="w-4 h-4 rounded border-[#d1d1d1] cursor-pointer"
                          />
                        </th>
                        <th className="px-4 py-3 text-left">
                          <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                            Sl
                          </span>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                            Image
                          </span>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                            Name
                          </span>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                            Contact
                          </span>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                            Status
                          </span>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                            Action
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {customersData.map((customer, index) => (
                        <tr
                          key={index}
                          className="border-b border-[#f0f0f0] hover:bg-[#f9f9f9] transition-colors"
                        >
                          <td className="px-4 py-3">
                            <input
                              type="checkbox"
                              checked={selectedCustomers.includes(index)}
                              onChange={() => toggleSelectCustomer(index)}
                              className="w-4 h-4 rounded border-[#d1d1d1] cursor-pointer"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                              {customer.sl}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div
                              className="w-10 h-10 rounded-lg bg-cover bg-center"
                              style={{ backgroundImage: `url(${customer.image})` }}
                            />
                          </td>
                          <td className="px-4 py-3">
                            <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                              {customer.name}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-col">
                              <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                                {customer.contact}
                              </span>
                              <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs">
                                {customer.email}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#e8f5e9] text-[#28c76f]">
                              {customer.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
                              <MoreVertical className="w-5 h-5 text-[#8b909a]" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Reviews Section */}
              <div className="flex flex-col">
                {/* Search and Sort */}
                <div className="p-4 sm:p-5 border-b border-[#f0f0f0]">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg">
                      Review
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-[#8b909a] whitespace-nowrap">Sort by</span>
                      <Button
                        variant="outline"
                        className="h-9 sm:h-10 px-3 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
                      >
                        Newest
                        <ChevronDown className="w-4 h-4 ml-2" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9"
                      >
                        <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
                          <path d="M3 4H17M3 10H17M3 16H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Reviews Table */}
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[500px]">
                    <thead>
                      <tr className="bg-[#e3f2fd]">
                        <th className="px-4 py-3 text-left w-12">
                          <input
                            type="checkbox"
                            checked={selectedReviews.length === reviewsData.length}
                            onChange={toggleSelectAllReviews}
                            className="w-4 h-4 rounded border-[#d1d1d1] cursor-pointer"
                          />
                        </th>
                        <th className="px-4 py-3 text-left">
                          <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                            Sl
                          </span>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                            Image
                          </span>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                            Name
                          </span>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                            Star
                          </span>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm">
                            Action
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {reviewsData.map((review, index) => (
                        <tr
                          key={index}
                          className="border-b border-[#f0f0f0] hover:bg-[#f9f9f9] transition-colors"
                        >
                          <td className="px-4 py-3">
                            <input
                              type="checkbox"
                              checked={selectedReviews.includes(index)}
                              onChange={() => toggleSelectReview(index)}
                              className="w-4 h-4 rounded border-[#d1d1d1] cursor-pointer"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                              {review.sl}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div
                              className="w-10 h-10 rounded-lg bg-cover bg-center"
                              style={{ backgroundImage: `url(${review.image})` }}
                            />
                          </td>
                          <td className="px-4 py-3">
                            <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                              {review.name}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1">
                              <span className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm">
                                {review.rating}
                              </span>
                              <Star className={`w-4 h-4 ${
                                review.rating >= 4 ? 'text-[#38bdf8] fill-[#38bdf8]' :
                                review.rating >= 3 ? 'text-[#ff9f43] fill-[#ff9f43]' :
                                'text-[#ea5455] fill-[#ea5455]'
                              }`} />
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
                              <MoreVertical className="w-5 h-5 text-[#8b909a]" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
