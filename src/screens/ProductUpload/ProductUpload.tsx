import { ChevronDown, ChevronUp, Plus, Upload, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";

const categories = [
  "Electronics",
  "Fashion",
  "Home & Kitchen",
  "Beauty & Personal Care",
  "Sports & Outdoors",
  "Books",
  "Toys & Games",
];

const brands = [
  "Apple",
  "Samsung",
  "Nike",
  "Adidas",
  "Sony",
  "LG",
  "Philips",
];

const conditions = ["New", "Used", "Refurbished"];

export const ProductUpload = (): JSX.Element => {
  const navigate = useNavigate();
  const [images, setImages] = useState<string[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    general: true,
    pricing: true,
    inventory: true,
    variants: false,
    brand: false,
    details: false,
    affiliate: false,
    shipping: false,
    seo: false,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files: FileList) => {
    const fileArray = Array.from(files);
    const imageUrls = fileArray.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...imageUrls]);
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full min-h-screen bg-[#f8f8f8]">
      {/* Container with responsive padding */}
      <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Header - Responsive flex layout */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 lg:mb-8">
          <div className="w-full sm:w-auto">
            <h1 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-lg sm:text-xl md:text-2xl tracking-[0] leading-[normal]">
              Product Upload
            </h1>
            <p className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs sm:text-sm tracking-[0] leading-[normal] mt-1">
              Fill in the product details below
            </p>
          </div>
          <Button
            onClick={() => navigate("/products")}
            variant="ghost"
            className="text-[#8b909a] hover:text-[#23272e] self-start sm:self-auto text-sm sm:text-base"
          >
            ← Back
          </Button>
        </header>

        {/* Main Layout - Responsive Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] 2xl:grid-cols-[1fr_360px] gap-4 sm:gap-6 lg:gap-8">
          {/* Left Column - Main Content */}
          <div className="flex flex-col gap-3 sm:gap-4 lg:gap-6 min-w-0">
            {/* General Information */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
                <button
                  onClick={() => toggleSection("general")}
                  className="flex items-center justify-between w-full mb-3 sm:mb-4 group"
                  type="button"
                  aria-expanded={expandedSections.general}
                  aria-controls="general-section"
                >
                  <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm sm:text-base md:text-lg">
                    General Information
                  </h2>
                  {expandedSections.general ? (
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  )}
                </button>

                {expandedSections.general && (
                  <div id="general-section" className="flex flex-col gap-3 sm:gap-4">
                    <div>
                      <Label
                        htmlFor="itemName"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Item Name
                      </Label>
                      <Input
                        id="itemName"
                        placeholder="Enter item name"
                        className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="media"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Media
                      </Label>
                      <div
                        className={`relative border-2 border-dashed rounded-lg p-4 sm:p-6 md:p-8 text-center transition-colors ${
                          dragActive
                            ? "border-[#38bdf8] bg-[#38bdf8]/5"
                            : "border-[#e0e0e0] bg-[#f8f8f8]"
                        }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                      >
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={handleFileInput}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          aria-label="Upload product images"
                        />
                        <Upload className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 mx-auto mb-2 sm:mb-3 text-[#8b909a]" />
                        <p className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1">
                          Click to upload or drag and drop
                        </p>
                        <p className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-[10px] sm:text-xs">
                          SVG, PNG, JPG or GIF (max. 800x400px)
                        </p>
                        <Button className="mt-3 sm:mt-4 bg-[linear-gradient(90deg,rgba(255,106,0,1)_0%,rgba(255,159,28,1)_100%)] text-white hover:opacity-90 text-xs sm:text-sm h-8 sm:h-9 px-3 sm:px-4">
                          Upload
                        </Button>
                      </div>

                      {images.length > 0 && (
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 sm:gap-3 mt-3 sm:mt-4">
                          {images.map((image, index) => (
                            <div
                              key={index}
                              className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 group"
                            >
                              <img
                                src={image}
                                alt={`Upload ${index + 1}`}
                                className="w-full h-full object-cover"
                              />
                              <button
                                onClick={() => removeImage(index)}
                                className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100"
                                type="button"
                                aria-label={`Remove image ${index + 1}`}
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <Label
                        htmlFor="shortDescription"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Short Description
                      </Label>
                      <Input
                        id="shortDescription"
                        placeholder="Enter short description"
                        className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="productDescription"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Product Description
                      </Label>
                      <div className="bg-[#f8f8f8] rounded-md">
                        <div className="flex items-center gap-1 sm:gap-2 p-1.5 sm:p-2 border-b border-[#e0e0e0] overflow-x-auto">
                          <button
                            className="p-1 sm:p-1.5 hover:bg-white rounded text-xs sm:text-sm flex-shrink-0"
                            type="button"
                            aria-label="Bold"
                          >
                            <strong>B</strong>
                          </button>
                          <button
                            className="p-1 sm:p-1.5 hover:bg-white rounded text-xs sm:text-sm flex-shrink-0"
                            type="button"
                            aria-label="Italic"
                          >
                            <em>I</em>
                          </button>
                          <button
                            className="p-1 sm:p-1.5 hover:bg-white rounded text-xs sm:text-sm flex-shrink-0"
                            type="button"
                            aria-label="Underline"
                          >
                            <u>U</u>
                          </button>
                          <div className="w-px h-4 bg-[#e0e0e0] flex-shrink-0" />
                          <button
                            className="p-1 sm:p-1.5 hover:bg-white rounded text-xs sm:text-sm flex-shrink-0"
                            type="button"
                            aria-label="Align left"
                          >
                            ≡
                          </button>
                          <button
                            className="p-1 sm:p-1.5 hover:bg-white rounded text-xs sm:text-sm flex-shrink-0"
                            type="button"
                            aria-label="Align center"
                          >
                            ≣
                          </button>
                          <button
                            className="p-1 sm:p-1.5 hover:bg-white rounded text-xs sm:text-sm flex-shrink-0"
                            type="button"
                            aria-label="More options"
                          >
                            ⋮
                          </button>
                        </div>
                        <textarea
                          id="productDescription"
                          placeholder="Type here..."
                          rows={5}
                          className="w-full bg-transparent border-0 px-2 sm:px-3 py-2 [font-family:'Lato',Helvetica] font-normal text-xs sm:text-sm resize-none focus-visible:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
                <button
                  onClick={() => toggleSection("pricing")}
                  className="flex items-center justify-between w-full mb-3 sm:mb-4 group"
                  type="button"
                  aria-expanded={expandedSections.pricing}
                  aria-controls="pricing-section"
                >
                  <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm sm:text-base md:text-lg">
                    Pricing
                  </h2>
                  {expandedSections.pricing ? (
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  )}
                </button>

                {expandedSections.pricing && (
                  <div id="pricing-section" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    <div>
                      <Label
                        htmlFor="unitPrice"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Unit Purchase Price
                      </Label>
                      <Input
                        id="unitPrice"
                        type="number"
                        placeholder="0"
                        className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="discountPrice"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Discount Price
                      </Label>
                      <Input
                        id="discountPrice"
                        type="number"
                        placeholder="0"
                        className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                      />
                    </div>

                    <div className="sm:col-span-2 lg:col-span-1">
                      <Label
                        htmlFor="retailPrice"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Buying Retail Pricing
                      </Label>
                      <Input
                        id="retailPrice"
                        type="number"
                        placeholder="0"
                        className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Inventory */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
                <button
                  onClick={() => toggleSection("inventory")}
                  className="flex items-center justify-between w-full mb-3 sm:mb-4 group"
                  type="button"
                  aria-expanded={expandedSections.inventory}
                  aria-controls="inventory-section"
                >
                  <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm sm:text-base md:text-lg">
                    Inventory
                  </h2>
                  {expandedSections.inventory ? (
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  )}
                </button>

                {expandedSections.inventory && (
                  <div id="inventory-section" className="space-y-3 sm:space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div>
                        <Label
                          htmlFor="sku"
                          className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                        >
                          SKU (Stock Keeping Unit)
                        </Label>
                        <Input
                          id="sku"
                          placeholder="Enter SKU"
                          className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                        />
                      </div>

                      <div>
                        <Label
                          htmlFor="upc"
                          className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                        >
                          UPC Code
                        </Label>
                        <Input
                          id="upc"
                          placeholder="Enter UPC"
                          className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                      <div>
                        <Label
                          htmlFor="quantity"
                          className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                        >
                          Quantity
                        </Label>
                        <Input
                          id="quantity"
                          type="number"
                          placeholder="0"
                          className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                        />
                      </div>

                      <div>
                        <Label
                          htmlFor="minReorder"
                          className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                        >
                          Min Reorder Qty
                        </Label>
                        <Input
                          id="minReorder"
                          type="number"
                          placeholder="0"
                          className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                        />
                      </div>

                      <div className="sm:col-span-2 lg:col-span-1">
                        <Label
                          htmlFor="unitPriceInv"
                          className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                        >
                          Unit Price
                        </Label>
                        <Input
                          id="unitPriceInv"
                          type="number"
                          placeholder="0"
                          className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div>
                        <Label
                          htmlFor="warehouse"
                          className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                        >
                          Warehouse
                        </Label>
                        <Input
                          id="warehouse"
                          placeholder="Enter warehouse"
                          className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                        />
                      </div>

                      <div>
                        <Label
                          htmlFor="expirationDate"
                          className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                        >
                          Expiration Date
                        </Label>
                        <Input
                          id="expirationDate"
                          type="date"
                          className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Product Variants */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
                <button
                  onClick={() => toggleSection("variants")}
                  className="flex items-center justify-between w-full mb-3 sm:mb-4 group"
                  type="button"
                  aria-expanded={expandedSections.variants}
                  aria-controls="variants-section"
                >
                  <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm sm:text-base md:text-lg">
                    Product Variants
                  </h2>
                  {expandedSections.variants ? (
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  )}
                </button>

                {expandedSections.variants && (
                  <div id="variants-section" className="space-y-3 sm:space-y-4">
                    <p className="text-xs sm:text-sm text-[#8b909a]">
                      If this product has multiple options, like different sizes or colors, you can add them here.
                    </p>
                    <Button
                      variant="outline"
                      className="w-full border-2 border-dashed border-[#38bdf8] text-[#38bdf8] hover:bg-[#38bdf8]/5 h-9 sm:h-10 text-xs sm:text-sm"
                    >
                      <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                      Make this variant inventory
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Brand */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
                <button
                  onClick={() => toggleSection("brand")}
                  className="flex items-center justify-between w-full mb-3 sm:mb-4 group"
                  type="button"
                  aria-expanded={expandedSections.brand}
                  aria-controls="brand-section"
                >
                  <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm sm:text-base md:text-lg">
                    Brand
                  </h2>
                  {expandedSections.brand ? (
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  )}
                </button>

                {expandedSections.brand && (
                  <div id="brand-section" className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <Label
                        htmlFor="brandName"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Brand Name
                      </Label>
                      <div className="relative">
                        <select
                          id="brandName"
                          className="w-full bg-[#f8f8f8] border-0 rounded-md px-2 sm:px-3 py-2 sm:py-2.5 [font-family:'Lato',Helvetica] font-normal text-xs sm:text-sm appearance-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring h-9 sm:h-10 md:h-11"
                        >
                          <option value="">Select brand</option>
                          {brands.map((brand, index) => (
                            <option key={index} value={brand}>
                              {brand}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-[#8b909a] pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <Label
                        htmlFor="barcode"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Barcode
                      </Label>
                      <Input
                        id="barcode"
                        placeholder="Enter barcode"
                        className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Product Details */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
                <button
                  onClick={() => toggleSection("details")}
                  className="flex items-center justify-between w-full mb-3 sm:mb-4 group"
                  type="button"
                  aria-expanded={expandedSections.details}
                  aria-controls="details-section"
                >
                  <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm sm:text-base md:text-lg">
                    Product Details
                  </h2>
                  {expandedSections.details ? (
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  )}
                </button>

                {expandedSections.details && (
                  <div id="details-section" className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <Label
                        htmlFor="serialType"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Serial Type
                      </Label>
                      <Input
                        id="serialType"
                        placeholder="Enter serial type"
                        className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="dimension"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Product Dimension
                      </Label>
                      <Input
                        id="dimension"
                        placeholder="L x W x H"
                        className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Affiliate */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
                <button
                  onClick={() => toggleSection("affiliate")}
                  className="flex items-center justify-between w-full mb-3 sm:mb-4 group"
                  type="button"
                  aria-expanded={expandedSections.affiliate}
                  aria-controls="affiliate-section"
                >
                  <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm sm:text-base md:text-lg">
                    Affiliate
                  </h2>
                  {expandedSections.affiliate ? (
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  )}
                </button>

                {expandedSections.affiliate && (
                  <div id="affiliate-section" className="space-y-3 sm:space-y-4">
                    <div>
                      <Label
                        htmlFor="platform"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Product Source Platform
                      </Label>
                      <Input
                        id="platform"
                        placeholder="Enter platform"
                        className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="affiliateLink"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Affiliate Link
                      </Label>
                      <Input
                        id="affiliateLink"
                        placeholder="Enter affiliate link"
                        className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Shipping */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
                <button
                  onClick={() => toggleSection("shipping")}
                  className="flex items-center justify-between w-full mb-3 sm:mb-4 group"
                  type="button"
                  aria-expanded={expandedSections.shipping}
                  aria-controls="shipping-section"
                >
                  <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm sm:text-base md:text-lg">
                    Shipping
                  </h2>
                  {expandedSections.shipping ? (
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  )}
                </button>

                {expandedSections.shipping && (
                  <div id="shipping-section" className="space-y-3 sm:space-y-4">
                    <div>
                      <Label
                        htmlFor="deliveryCharge"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Delivery Charge
                      </Label>
                      <Input
                        id="deliveryCharge"
                        type="number"
                        placeholder="0"
                        className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div>
                        <Label
                          htmlFor="insideDhaka"
                          className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                        >
                          Delivery Charge (Inside Dhaka)
                        </Label>
                        <Input
                          id="insideDhaka"
                          type="number"
                          placeholder="Tk"
                          className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="outsideDhaka"
                          className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                        >
                          Delivery Charge (Outside Dhaka)
                        </Label>
                        <Input
                          id="outsideDhaka"
                          type="number"
                          placeholder="Tk"
                          className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* SEO Info */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
                <button
                  onClick={() => toggleSection("seo")}
                  className="flex items-center justify-between w-full mb-3 sm:mb-4 group"
                  type="button"
                  aria-expanded={expandedSections.seo}
                  aria-controls="seo-section"
                >
                  <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-sm sm:text-base md:text-lg">
                    SEO Info
                  </h2>
                  {expandedSections.seo ? (
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#8b909a] transition-transform group-hover:text-[#23272e]" />
                  )}
                </button>

                {expandedSections.seo && (
                  <div id="seo-section" className="space-y-3 sm:space-y-4">
                    <div>
                      <Label
                        htmlFor="metaTitle"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Meta Title
                      </Label>
                      <Input
                        id="metaTitle"
                        placeholder="Enter meta title"
                        className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="metaDescription"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        Meta Description
                      </Label>
                      <textarea
                        id="metaDescription"
                        placeholder="Enter meta description"
                        rows={3}
                        className="w-full bg-[#f8f8f8] border-0 rounded-md px-2 sm:px-3 py-2 [font-family:'Lato',Helvetica] font-normal text-xs sm:text-sm resize-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="seoTags"
                        className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-xs sm:text-sm mb-1.5 sm:mb-2 block"
                      >
                        SEO Tags
                      </Label>
                      <Input
                        id="seoTags"
                        placeholder="Enter SEO tags"
                        className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-9 sm:h-10 md:h-11 w-full"
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar - Sticky on desktop, stacks on mobile */}
          <aside className="flex flex-col gap-3 sm:gap-4 lg:gap-6 xl:sticky xl:top-4 xl:self-start xl:max-h-[calc(100vh-2rem)] xl:overflow-y-auto">
            {/* Ready To Publish */}
            <Card className="bg-white rounded-lg border border-[#e0e0e0] shadow-sm">
              <CardContent className="p-3 sm:p-4">
                <h3 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm mb-2 sm:mb-3">
                  Ready To Publish
                </h3>
                <div className="space-y-1.5 sm:space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="radio"
                      name="publish"
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                      defaultChecked
                    />
                    <span className="text-xs sm:text-sm text-[#23272e] group-hover:text-[#38bdf8] transition-colors">
                      Publish
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="radio" name="publish" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span className="text-xs sm:text-sm text-[#23272e] group-hover:text-[#38bdf8] transition-colors">
                      Draft
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="radio" name="publish" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span className="text-xs sm:text-sm text-[#23272e] group-hover:text-[#38bdf8] transition-colors">
                      Schedule For Later
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="radio" name="publish" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span className="text-xs sm:text-sm text-[#23272e] group-hover:text-[#38bdf8] transition-colors">
                      Inactive
                    </span>
                  </label>
                </div>
              </CardContent>
            </Card>

            {/* Catalog */}
            <Card className="bg-white rounded-lg border border-[#e0e0e0] shadow-sm">
              <CardContent className="p-3 sm:p-4">
                <h3 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm mb-2 sm:mb-3">
                  Catalog
                </h3>
                <div className="relative">
                  <select
                    className="w-full bg-[#f8f8f8] border-0 rounded-md px-2 sm:px-3 py-2 sm:py-2.5 [font-family:'Lato',Helvetica] font-normal text-xs sm:text-sm appearance-none h-9 sm:h-10"
                    aria-label="Select catalog category"
                  >
                    <option>Sub Category</option>
                    {categories.map((cat, index) => (
                      <option key={index} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-[#8b909a] pointer-events-none" />
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-2 sm:mt-3 text-[#38bdf8] border-[#38bdf8] hover:bg-[#38bdf8]/5 h-8 sm:h-9 text-xs sm:text-sm"
                >
                  <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                  Add New Category
                </Button>
              </CardContent>
            </Card>

            {/* Tag & Focus Keyword */}
            <Card className="bg-white rounded-lg border border-[#e0e0e0] shadow-sm">
              <CardContent className="p-3 sm:p-4">
                <h3 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm mb-2 sm:mb-3">
                  Tag & Focus Keyword
                </h3>
                <Input
                  placeholder="Add tag"
                  className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-xs sm:text-sm h-8 sm:h-9 md:h-10 w-full"
                  aria-label="Add product tags"
                />
              </CardContent>
            </Card>

            {/* Condition */}
            <Card className="bg-white rounded-lg border border-[#e0e0e0] shadow-sm">
              <CardContent className="p-3 sm:p-4">
                <h3 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-xs sm:text-sm mb-2 sm:mb-3">
                  Condition
                </h3>
                <div className="relative">
                  <select
                    className="w-full bg-[#f8f8f8] border-0 rounded-md px-2 sm:px-3 py-2 sm:py-2.5 [font-family:'Lato',Helvetica] font-normal text-xs sm:text-sm appearance-none h-9 sm:h-10"
                    aria-label="Select product condition"
                  >
                    <option value="">Select condition</option>
                    {conditions.map((condition, index) => (
                      <option key={index} value={condition}>
                        {condition}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-[#8b909a] pointer-events-none" />
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-2 sm:space-y-3 pt-2 sm:pt-4 sticky bottom-0 bg-[#f8f8f8] xl:bg-transparent pb-3 xl:pb-0">
              <Button
                onClick={() => navigate("/products")}
                variant="outline"
                className="w-full h-9 sm:h-10 md:h-11 border border-[#e0e0e0] text-[#23272e] hover:bg-gray-50 text-xs sm:text-sm"
              >
                Cancel
              </Button>
              <Button className="w-full h-9 sm:h-10 md:h-11 bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] text-white hover:opacity-90 text-xs sm:text-sm">
                Add Product
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
