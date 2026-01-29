import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";

type TabType = "readyMade" | "custom";

const themeColors = {
  primary: "#1E90FF",
  secondary: "#FFB800",
  depthAccent: "#00400E",
  fontColor: "#000000",
};

const colorPalette = [
  { name: "Blue", colors: ["#38bdf8", "#3b82f6", "#2563eb", "#1d4ed8"] },
  { name: "Purple", colors: ["#a78bfa", "#8b5cf6", "#7c3aed", "#6d28d9"] },
  { name: "Pink", colors: ["#f472b6", "#ec4899", "#db2777", "#be185d"] },
  { name: "Red", colors: ["#f87171", "#ef4444", "#dc2626", "#b91c1c"] },
  { name: "Orange", colors: ["#fb923c", "#f97316", "#ea580c", "#c2410c"] },
  { name: "Yellow", colors: ["#fbbf24", "#f59e0b", "#d97706", "#b45309"] },
  { name: "Green", colors: ["#4ade80", "#22c55e", "#16a34a", "#15803d"] },
  { name: "Teal", colors: ["#2dd4bf", "#14b8a6", "#0d9488", "#0f766e"] },
  { name: "Cyan", colors: ["#22d3ee", "#06b6d4", "#0891b2", "#0e7490"] },
  { name: "Gray", colors: ["#94a3b8", "#64748b", "#475569", "#334155"] },
];

const readyColors = [
  "#38bdf8", "#3b82f6", "#8b5cf6", "#ec4899", "#ef4444", "#22c55e",
  "#6366f1", "#1e293b", "#f8fafc", "#ff0080", "#ff6b35", "#fbbf24",
  "#06b6d4", "#64748b", "#f1f5f9", "#ff4500", "#ff8c00", "#00bfff", "#0f172a",
];

const gadgetThemes = [
  { id: 1, name: "Gadget Theme 1", image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png", selected: true },
  { id: 2, name: "Gadget Theme 2", image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-1.svg", selected: false },
  { id: 3, name: "Gadget Theme 3", image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-269-1.png", selected: false },
  { id: 4, name: "Gadget Theme 4", image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-51-2.svg", selected: false },
];

const fashionThemes = [
  { id: 1, name: "Fashion Theme 1", image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png" },
  { id: 2, name: "Fashion Theme 2", image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-1.svg" },
  { id: 3, name: "Fashion Theme 3", image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-269-1.png" },
  { id: 4, name: "Fashion Theme 4", image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-51-2.svg" },
];

const foodThemes = [
  { id: 1, name: "Food Theme 1", image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png" },
  { id: 2, name: "Food Theme 2", image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-1.svg" },
  { id: 3, name: "Food Theme 3", image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/image-269-1.png" },
  { id: 4, name: "Food Theme 4", image: "https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-51-2.svg" },
];

export const Customization = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState<TabType>("custom");
  const [selectedGadget, setSelectedGadget] = useState(1);
  const [selectedFashion, setSelectedFashion] = useState<number | null>(null);
  const [selectedFood, setSelectedFood] = useState<number | null>(null);

  return (
    <div className="w-full min-h-screen bg-[#f8f8f8] p-3 sm:p-4 lg:p-6">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl tracking-[0] leading-[normal]">
              Customization
            </h1>
          </div>

          <Button
            variant="outline"
            className="h-9 sm:h-10 px-3 sm:px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm"
          >
            <svg className="w-4 h-4 mr-2" viewBox="0 0 20 20" fill="none">
              <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            View Large Icons
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-[#e0e0e0]">
          <button
            onClick={() => setActiveTab("readyMade")}
            className={`flex items-center gap-2 px-4 sm:px-6 py-3 [font-family:'Lato',Helvetica] font-medium text-sm sm:text-base transition-colors relative ${
              activeTab === "readyMade" ? "text-[#38bdf8]" : "text-[#8b909a] hover:text-[#23272e]"
            }`}
          >
            <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
              <path d="M3 3H17V17H3V3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M7 7H13M7 11H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Ready made theme
            {activeTab === "readyMade" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#38bdf8]" />}
          </button>

          <button
            onClick={() => setActiveTab("custom")}
            className={`flex items-center gap-2 px-4 sm:px-6 py-3 [font-family:'Lato',Helvetica] font-medium text-sm sm:text-base transition-colors relative ${
              activeTab === "custom" ? "text-[#38bdf8]" : "text-[#8b909a] hover:text-[#23272e]"
            }`}
          >
            <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
              <path d="M10 2L12 8H18L13 12L15 18L10 14L5 18L7 12L2 8H8L10 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Custom Theme
            {activeTab === "custom" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#38bdf8]" />}
          </button>
        </div>

        {activeTab === "custom" ? (
          <>
            {/* Theme Colour Section */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  Theme Colour
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6">
                  {/* Primary */}
                  <div>
                    <label className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block">
                      Primary
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 rounded-lg border border-[#e0e0e0] cursor-pointer" style={{ backgroundColor: themeColors.primary }} />
                      <span className="[font-family:'Lato',Helvetica] font-normal text-[#38bdf8] text-sm">{themeColors.primary}</span>
                    </div>
                  </div>

                  {/* Secondary */}
                  <div>
                    <label className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block">
                      Secondary
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 rounded-lg border border-[#e0e0e0] cursor-pointer" style={{ backgroundColor: themeColors.secondary }} />
                      <span className="[font-family:'Lato',Helvetica] font-normal text-[#FFB800] text-sm">{themeColors.secondary}</span>
                    </div>
                  </div>

                  {/* Depth Accent */}
                  <div>
                    <label className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block">
                      Depth Accent
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 rounded-lg border border-[#e0e0e0] cursor-pointer" style={{ backgroundColor: themeColors.depthAccent }} />
                      <span className="[font-family:'Lato',Helvetica] font-normal text-[#00400E] text-sm">{themeColors.depthAccent}</span>
                    </div>
                  </div>

                  {/* Font Colour */}
                  <div>
                    <label className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block">
                      Font Colour
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 rounded-lg border border-[#e0e0e0] cursor-pointer" style={{ backgroundColor: themeColors.fontColor }} />
                      <span className="[font-family:'Lato',Helvetica] font-normal text-[#000000] text-sm">{themeColors.fontColor}</span>
                    </div>
                  </div>
                </div>

                {/* Ready Colours */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm">
                      Ready Colours
                    </label>
                    <button className="flex items-center gap-1 text-[#ff9f43] [font-family:'Lato',Helvetica] font-normal text-sm hover:underline">
                      Shuffle
                      <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none">
                        <path d="M14 4L18 4L18 8M18 4L12 10M6 16L2 16L2 12M2 16L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {readyColors.map((color, index) => (
                      <button
                        key={index}
                        className="w-10 h-10 rounded-lg border-2 border-transparent hover:border-[#38bdf8] transition-colors cursor-pointer"
                        style={{ backgroundColor: color }}
                        aria-label={`Select color ${color}`}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Header Section */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg">
                    Header Section
                  </h2>
                  <Button
                    variant="outline"
                    className="h-9 px-4 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
                  >
                    Preview
                  </Button>
                </div>

                {/* Header Preview */}
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((index) => (
                    <div key={index} className="bg-black rounded-lg p-4 h-16 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-24 h-8 bg-white/10 rounded" />
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="w-16 h-6 bg-white/10 rounded" />
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-white/10 rounded-full" />
                        <div className="w-8 h-8 bg-white/10 rounded-full" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-center mt-4">
                  <Button className="h-10 px-6 rounded-lg bg-[linear-gradient(90deg,rgba(255,106,0,1)_0%,rgba(255,159,28,1)_100%)] text-white hover:opacity-90 text-sm">
                    Submit
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Showcase Section */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  Showcase Section
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[1, 2, 3, 4, 5].map((index) => (
                    <div key={index} className="space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                          <img src="https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png" alt="Product" className="w-full h-full object-cover" />
                        </div>
                        <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                          <img src="https://c.animaapp.com/mktdxbelSlx7Q6/img/frame-48-1.svg" alt="Product" className="w-full h-full object-cover" />
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-[#23272e]">Mac mini</p>
                      </div>
                      <Button className="w-full h-9 rounded-lg bg-[linear-gradient(90deg,rgba(255,106,0,1)_0%,rgba(255,159,28,1)_100%)] text-white hover:opacity-90 text-sm">
                        {index === 1 ? "Selected" : "Submit"}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Category Section */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  Category Section
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[1, 2, 3, 4, 5].map((index) => (
                    <div key={index} className="space-y-2">
                      <div className="bg-gray-100 rounded-lg p-4 h-32 flex items-center justify-center">
                        <div className="grid grid-cols-3 gap-2">
                          {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="w-8 h-8 bg-white rounded" />
                          ))}
                        </div>
                      </div>
                      <Button className="w-full h-9 rounded-lg bg-[linear-gradient(90deg,rgba(255,106,0,1)_0%,rgba(255,159,28,1)_100%)] text-white hover:opacity-90 text-sm">
                        Submit
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Product Section */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  Product Section
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[1, 2, 3].map((index) => (
                    <div key={index} className="space-y-2">
                      <div className="bg-gray-100 rounded-lg p-4">
                        <div className="grid grid-cols-4 gap-2 mb-2">
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                            <div key={i} className="aspect-square bg-white rounded" />
                          ))}
                        </div>
                      </div>
                      <Button className="w-full h-9 rounded-lg bg-[linear-gradient(90deg,rgba(255,106,0,1)_0%,rgba(255,159,28,1)_100%)] text-white hover:opacity-90 text-sm">
                        Submit
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Product Card */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  Product card
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5].map((index) => (
                    <div key={index} className="border border-[#e0e0e0] rounded-lg overflow-hidden">
                      <div className="relative">
                        <div className="absolute top-2 left-2 bg-black text-white px-2 py-1 rounded text-xs">
                          -20%
                        </div>
                        <img src="https://c.animaapp.com/mktdxbelSlx7Q6/img/image-270-1.png" alt="Product" className="w-full h-48 object-cover" />
                      </div>
                      <div className="p-4">
                        <h3 className="text-sm font-medium text-[#23272e] mb-1">Apple Watch</h3>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg font-bold text-[#23272e]">$399</span>
                          <span className="text-sm text-[#8b909a] line-through">$499</span>
                        </div>
                        <Button className="w-full h-9 rounded-lg bg-black text-white hover:bg-black/90 text-sm">
                          Add to cart
                        </Button>
                      </div>
                      <div className="px-4 pb-4">
                        <Button
                          variant="outline"
                          className="w-full h-9 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 text-sm"
                        >
                          {index === 1 ? "Selected" : "Submit"}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Brand Section */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  Brand Section
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((index) => (
                    <div key={index} className="space-y-2">
                      <div className="bg-gray-100 rounded-lg p-4 h-24 flex items-center justify-center">
                        <div className="flex gap-2">
                          {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="w-12 h-12 bg-white rounded" />
                          ))}
                        </div>
                      </div>
                      <Button className="w-full h-9 rounded-lg bg-[linear-gradient(90deg,rgba(255,106,0,1)_0%,rgba(255,159,28,1)_100%)] text-white hover:opacity-90 text-sm">
                        Submit
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Footer Section */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  Footer Section
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[1, 2, 3, 4, 5].map((index) => (
                    <div key={index} className="space-y-2">
                      <div className="bg-black rounded-lg p-6 h-32 flex items-center justify-between">
                        <div className="flex gap-4">
                          {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex flex-col gap-2">
                              <div className="w-16 h-3 bg-white/20 rounded" />
                              <div className="w-16 h-2 bg-white/10 rounded" />
                              <div className="w-16 h-2 bg-white/10 rounded" />
                            </div>
                          ))}
                        </div>
                      </div>
                      <Button className="w-full h-9 rounded-lg bg-[linear-gradient(90deg,rgba(255,106,0,1)_0%,rgba(255,159,28,1)_100%)] text-white hover:opacity-90 text-sm">
                        Submit
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Bottom Nav Section */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  Bottom Nav Section
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[1, 2, 3, 4, 5].map((index) => (
                    <div key={index} className="space-y-2">
                      <div className="bg-black rounded-lg p-4 h-16 flex items-center justify-around">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <div key={i} className="flex flex-col items-center gap-1">
                            <div className="w-6 h-6 bg-white/20 rounded" />
                            <div className="w-8 h-2 bg-white/10 rounded" />
                          </div>
                        ))}
                      </div>
                      <Button className="w-full h-9 rounded-lg bg-[linear-gradient(90deg,rgba(255,106,0,1)_0%,rgba(255,159,28,1)_100%)] text-white hover:opacity-90 text-sm">
                        Submit
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          <>
            {/* Ready Made Theme Content */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  Theme Colour
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6">
                  <div>
                    <label className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block">Primary</label>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 rounded-lg border border-[#e0e0e0] cursor-pointer" style={{ backgroundColor: themeColors.primary }} />
                      <span className="[font-family:'Lato',Helvetica] font-normal text-[#38bdf8] text-sm">{themeColors.primary}</span>
                    </div>
                  </div>

                  <div>
                    <label className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block">Secondary</label>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 rounded-lg border border-[#e0e0e0] cursor-pointer" style={{ backgroundColor: themeColors.secondary }} />
                      <span className="[font-family:'Lato',Helvetica] font-normal text-[#FFB800] text-sm">{themeColors.secondary}</span>
                    </div>
                  </div>

                  <div>
                    <label className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block">Depth Accent</label>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 rounded-lg border border-[#e0e0e0] cursor-pointer" style={{ backgroundColor: themeColors.depthAccent }} />
                      <span className="[font-family:'Lato',Helvetica] font-normal text-[#00400E] text-sm">{themeColors.depthAccent}</span>
                    </div>
                  </div>

                  <div>
                    <label className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block">Font Colour</label>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 rounded-lg border border-[#e0e0e0] cursor-pointer" style={{ backgroundColor: themeColors.fontColor }} />
                      <span className="[font-family:'Lato',Helvetica] font-normal text-[#000000] text-sm">{themeColors.fontColor}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm">Ready Colours</label>
                    <button className="flex items-center gap-1 text-[#ff9f43] [font-family:'Lato',Helvetica] font-normal text-sm hover:underline">
                      Shuffle
                      <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none">
                        <path d="M14 4L18 4L18 8M18 4L12 10M6 16L2 16L2 12M2 16L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {readyColors.map((color, index) => (
                      <button key={index} className="w-10 h-10 rounded-lg border-2 border-transparent hover:border-[#38bdf8] transition-colors cursor-pointer" style={{ backgroundColor: color }} aria-label={`Select color ${color}`} />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div>
              <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">Gadgets Theme</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {gadgetThemes.map((theme) => (
                  <Card key={theme.id} className={`bg-white rounded-lg border-2 overflow-hidden transition-all ${selectedGadget === theme.id ? "border-[#ff9f43] shadow-lg" : "border-[#e0e0e0] hover:border-[#38bdf8]"}`}>
                    <CardContent className="p-0">
                      <div className="aspect-[4/3] bg-gray-100 relative">
                        <img src={theme.image} alt={theme.name} className="w-full h-full object-cover" />
                        <div className="absolute top-2 left-2 bg-black text-white px-2 py-1 rounded text-xs">Mac mini</div>
                      </div>
                      <div className="p-4">
                        <Button onClick={() => setSelectedGadget(theme.id)} className={`w-full h-10 rounded-lg [font-family:'Lato',Helvetica] font-medium text-sm ${selectedGadget === theme.id ? "bg-[#ff9f43] text-white hover:bg-[#ff9f43]/90" : "bg-[#e0e0e0] text-[#23272e] hover:bg-[#d0d0d0]"}`}>
                          {selectedGadget === theme.id ? "Selected" : "Select"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">Fashion Theme</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {fashionThemes.map((theme) => (
                  <Card key={theme.id} className={`bg-white rounded-lg border-2 overflow-hidden transition-all ${selectedFashion === theme.id ? "border-[#38bdf8] shadow-lg" : "border-[#e0e0e0] hover:border-[#38bdf8]"}`}>
                    <CardContent className="p-0">
                      <div className="aspect-[4/3] bg-gray-100">
                        <img src={theme.image} alt={theme.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-4">
                        <Button onClick={() => setSelectedFashion(theme.id)} className={`w-full h-10 rounded-lg [font-family:'Lato',Helvetica] font-medium text-sm ${selectedFashion === theme.id ? "bg-[#38bdf8] text-white hover:bg-[#38bdf8]/90" : "bg-[#e0e0e0] text-[#23272e] hover:bg-[#d0d0d0]"}`}>
                          Select
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">Food Theme</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {foodThemes.map((theme) => (
                  <Card key={theme.id} className={`bg-white rounded-lg border-2 overflow-hidden transition-all ${selectedFood === theme.id ? "border-[#28c76f] shadow-lg" : "border-[#e0e0e0] hover:border-[#28c76f]"}`}>
                    <CardContent className="p-0">
                      <div className="aspect-[4/3] bg-gray-100">
                        <img src={theme.image} alt={theme.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-4">
                        <Button onClick={() => setSelectedFood(theme.id)} className={`w-full h-10 rounded-lg [font-family:'Lato',Helvetica] font-medium text-sm ${selectedFood === theme.id ? "bg-[#28c76f] text-white hover:bg-[#28c76f]/90" : "bg-[#e0e0e0] text-[#23272e] hover:bg-[#d0d0d0]"}`}>
                          Select
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
