import { Check } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

type BillingCycle = "monthly" | "yearly";

const plans = [
  {
    name: "Startup",
    subtitle: "Hands-free hosting & updates.",
    monthlyPrice: 300,
    yearlyPrice: 250,
    originalMonthlyPrice: 500,
    features: [
      { text: "Free Sub-Domain & Hosting", color: "text-[#28c76f]" },
      { text: "User Friendly Dashboard", color: "text-[#28c76f]" },
      { text: "Unlimited Product Upload", color: "text-[#28c76f]" },
      { text: "Live Chat Support", color: "text-[#28c76f]" },
      { text: "Next.js Performance", color: "text-[#28c76f]" },
      { text: "Initial Load Time 0.2 sec", color: "text-[#28c76f]", subtitle: "(no reload time)" },
      { text: "SSL & Security", color: "text-[#28c76f]" },
      { text: "Mobile First Approach", color: "text-[#28c76f]" },
      { text: "Customizable Theme", color: "text-[#28c76f]" },
    ],
    buttonColor: "border-[#28c76f] text-[#28c76f] hover:bg-[#28c76f]/5",
  },
  {
    name: "Enterprise",
    subtitle: "Hands-free hosting & updates.",
    monthlyPrice: 600,
    yearlyPrice: 500,
    originalMonthlyPrice: 1000,
    features: [
      { text: "Free Sub-Domain & Hosting", color: "text-[#38bdf8]" },
      { text: "User Friendly Dashboard", color: "text-[#38bdf8]" },
      { text: "Unlimited Product Upload", color: "text-[#38bdf8]" },
      { text: "Live Chat Support", color: "text-[#38bdf8]" },
      { text: "Next.js Performance", color: "text-[#38bdf8]" },
      { text: "Initial Load Time 0.2 sec", color: "text-[#38bdf8]", subtitle: "(no reload time)" },
      { text: "SSL & Security", color: "text-[#38bdf8]" },
      { text: "Mobile First Approach", color: "text-[#38bdf8]" },
      { text: "Customizable Theme", color: "text-[#38bdf8]" },
      { text: "Business Report", color: "text-[#38bdf8]" },
    ],
    buttonColor: "bg-[#38bdf8] text-white hover:bg-[#38bdf8]/90",
  },
  {
    name: "Advanced",
    subtitle: "Hands-free hosting & updates.",
    monthlyPrice: 900,
    yearlyPrice: 750,
    originalMonthlyPrice: 1500,
    features: [
      { text: "Free Sub-Domain & Hosting", color: "text-[#ff9f43]" },
      { text: "User Friendly Dashboard", color: "text-[#ff9f43]" },
      { text: "Unlimited Product Upload", color: "text-[#ff9f43]" },
      { text: "Live Chat Support", color: "text-[#ff9f43]" },
      { text: "Next.js Performance", color: "text-[#ff9f43]" },
      { text: "Initial Load Time 0.2 sec", color: "text-[#ff9f43]", subtitle: "(no reload time)" },
      { text: "SSL & Security", color: "text-[#ff9f43]" },
      { text: "Mobile First Approach", color: "text-[#ff9f43]" },
      { text: "Customizable Theme", color: "text-[#ff9f43]" },
      { text: "Business Report", color: "text-[#ff9f43]" },
      { text: "Theme Customization Request", color: "text-[#ff9f43]" },
    ],
    buttonColor: "border-[#ff9f43] text-[#ff9f43] hover:bg-[#ff9f43]/5",
  },
  {
    name: "Premium",
    subtitle: "Hands-free hosting & updates.",
    monthlyPrice: 1200,
    yearlyPrice: 1000,
    originalMonthlyPrice: 2000,
    features: [
      { text: "Free Sub-Domain & Hosting", color: "text-[#6366f1]" },
      { text: "User Friendly Dashboard", color: "text-[#6366f1]" },
      { text: "Unlimited Product Upload", color: "text-[#6366f1]" },
      { text: "Live Chat Support", color: "text-[#6366f1]" },
      { text: "Next.js Performance", color: "text-[#6366f1]" },
      { text: "Initial Load Time 0.2 sec", color: "text-[#6366f1]", subtitle: "(no reload time)" },
      { text: "SSL & Security", color: "text-[#6366f1]" },
      { text: "Mobile First Approach", color: "text-[#6366f1]" },
      { text: "Customizable Theme", color: "text-[#6366f1]" },
      { text: "Business Report", color: "text-[#6366f1]" },
      { text: "Full Frontend Customization", color: "text-[#6366f1]" },
    ],
    buttonColor: "bg-[#6366f1] text-white hover:bg-[#6366f1]/90",
  },
];

export const Billing = (): JSX.Element => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  return (
    <div className="w-full min-h-screen bg-[#f8f8f8] p-3 sm:p-4 lg:p-6">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl tracking-[0] leading-[normal]">
              Billing & Subscription
            </h1>
          </div>

          {/* Billing Cycle Toggle */}
          <div className="flex items-center gap-2 bg-white rounded-full p-1 shadow-sm">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 sm:px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                billingCycle === "monthly"
                  ? "bg-[#23272e] text-white"
                  : "text-[#8b909a] hover:text-[#23272e]"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-4 sm:px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                billingCycle === "yearly"
                  ? "bg-[#23272e] text-white"
                  : "text-[#8b909a] hover:text-[#23272e]"
              }`}
            >
              Yearly <span className="text-[#28c76f]">-20% off</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className="bg-white rounded-lg border-0 shadow-sm hover:shadow-md transition-shadow"
            >
              <CardContent className="p-4 sm:p-6">
                {/* Plan Header */}
                <div className="mb-6">
                  <h3 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl mb-1">
                    {plan.name}
                  </h3>
                  <p className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs">
                    {plan.subtitle}
                  </p>
                </div>

                {/* Pricing */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm line-through">
                      ৳{plan.originalMonthlyPrice}
                    </span>
                    <span className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-3xl">
                      ৳{billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice}
                    </span>
                    <span className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm">
                      /Month
                    </span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-2">
                      <Check className={`w-5 h-5 flex-shrink-0 ${feature.color}`} />
                      <div className="flex-1">
                        <span className={`[font-family:'Lato',Helvetica] font-normal text-sm ${feature.color}`}>
                          {feature.text}
                        </span>
                        {feature.subtitle && (
                          <div className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs">
                            {feature.subtitle}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subscribe Button */}
                <Button
                  className={`w-full h-11 rounded-lg [font-family:'Lato',Helvetica] font-medium text-sm ${plan.buttonColor}`}
                  variant={plan.buttonColor.includes("bg-") ? "default" : "outline"}
                >
                  SUBSCRIBE NOW
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Ads Section */}
        <Card className="bg-[linear-gradient(135deg,rgba(255,159,67,1)_0%,rgba(255,106,0,1)_100%)] rounded-lg border-0 shadow-sm overflow-hidden">
          <CardContent className="p-12 sm:p-16 lg:p-20 text-center">
            <h2 className="[font-family:'Lato',Helvetica] font-bold text-white text-4xl sm:text-5xl lg:text-6xl mb-6">
              Ads Section
            </h2>
            <div className="flex items-center justify-center gap-2">
              {[0, 1, 2, 3, 4].map((dot) => (
                <div
                  key={dot}
                  className={`rounded-full transition-all ${
                    dot === 1
                      ? "w-8 h-2 bg-[#38bdf8]"
                      : "w-2 h-2 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Request a New App */}
        <Card className="bg-white rounded-lg border-0 shadow-sm">
          <CardContent className="p-4 sm:p-6">
            <h2 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl mb-6">
              Request a New App
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-6">
                {/* App Title */}
                <div>
                  <label className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm mb-2 block">
                    App Title:
                  </label>
                  <Input
                    placeholder="Ex E-commerce Delivery App"
                    className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                  />
                </div>

                {/* Platform */}
                <div>
                  <label className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm mb-3 block">
                    Platform:
                  </label>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-[#d1d1d1]"
                      />
                      <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                        Android
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-[#d1d1d1]"
                      />
                      <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                        iOS
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Brief Description */}
                <div>
                  <label className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm mb-2 block">
                    Brief Description:
                  </label>
                  <Input
                    placeholder="Ex E-commerce Delivery App"
                    className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                  />
                </div>

                {/* Priority */}
                <div>
                  <label className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm mb-3 block">
                    Priority:
                  </label>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-[#d1d1d1]"
                      />
                      <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                        Low
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-[#d1d1d1]"
                      />
                      <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                        Standard
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-[#d1d1d1]"
                      />
                      <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                        High (ASAP)
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end mt-6">
              <Button className="h-11 px-8 rounded-lg bg-[#38bdf8] text-white hover:bg-[#38bdf8]/90 [font-family:'Lato',Helvetica] font-medium text-sm">
                Request App
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
