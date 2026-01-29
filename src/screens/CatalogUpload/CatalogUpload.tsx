import { ChevronDown, Upload, X } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";

const categories = [
  "Hair care",
  "Serum",
  "Cream",
  "Home & Kitchen",
  "Lip care",
  "Skin care",
  "Air Conditioner",
];

export const CatalogUpload = (): JSX.Element => {
  const [images, setImages] = useState<string[]>([]);
  const [dragActive, setDragActive] = useState(false);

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
    <div className="w-full min-h-screen bg-[#f8f8f8] p-3 sm:p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="[font-family:'Lato',Helvetica] font-bold text-[#23272e] text-xl sm:text-2xl tracking-[0] leading-[normal]">
            Add New Catalog
          </h1>
          <p className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-sm tracking-[0] leading-[normal] mt-1">
            Create a new product catalog or collection
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column - Main Form */}
          <div className="lg:col-span-2 flex flex-col gap-4 sm:gap-6">
            {/* General Information */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  General Information
                </h2>

                <div className="flex flex-col gap-4">
                  <div>
                    <Label
                      htmlFor="catalogName"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Catalog Name
                    </Label>
                    <Input
                      id="catalogName"
                      placeholder="Enter catalog name"
                      className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="description"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Description
                    </Label>
                    <textarea
                      id="description"
                      placeholder="Enter catalog description"
                      rows={5}
                      className="w-full bg-[#f8f8f8] border-0 rounded-md px-3 py-2 [font-family:'Lato',Helvetica] font-normal text-sm resize-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Catalog Details */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  Catalog Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label
                      htmlFor="catalogId"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Catalog ID
                    </Label>
                    <Input
                      id="catalogId"
                      placeholder="Auto-generated"
                      className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                      readOnly
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="productCount"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Number of Products
                    </Label>
                    <Input
                      id="productCount"
                      type="number"
                      placeholder="0"
                      className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="startDate"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Start Date
                    </Label>
                    <Input
                      id="startDate"
                      type="date"
                      className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="endDate"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      End Date
                    </Label>
                    <Input
                      id="endDate"
                      type="date"
                      className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* SEO Settings */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  SEO Settings
                </h2>

                <div className="flex flex-col gap-4">
                  <div>
                    <Label
                      htmlFor="metaTitle"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Meta Title
                    </Label>
                    <Input
                      id="metaTitle"
                      placeholder="Enter meta title"
                      className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="metaDescription"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Meta Description
                    </Label>
                    <textarea
                      id="metaDescription"
                      placeholder="Enter meta description"
                      rows={3}
                      className="w-full bg-[#f8f8f8] border-0 rounded-md px-3 py-2 [font-family:'Lato',Helvetica] font-normal text-sm resize-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="keywords"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Keywords
                    </Label>
                    <Input
                      id="keywords"
                      placeholder="Enter keywords separated by commas"
                      className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Additional Info */}
          <div className="flex flex-col gap-4 sm:gap-6">
            {/* Catalog Images */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  Catalog Images
                </h2>

                <div
                  className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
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
                  />
                  <Upload className="w-12 h-12 mx-auto mb-3 text-[#8b909a]" />
                  <p className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-1">
                    Drop your images here, or{" "}
                    <span className="text-[#38bdf8]">browse</span>
                  </p>
                  <p className="[font-family:'Lato',Helvetica] font-normal text-[#8b909a] text-xs">
                    Supports: JPG, PNG, GIF
                  </p>
                </div>

                {images.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 mt-4">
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
                          className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          type="button"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Category */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  Category
                </h2>

                <div className="flex flex-col gap-4">
                  <div>
                    <Label
                      htmlFor="category"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Catalog Category
                    </Label>
                    <div className="relative">
                      <select
                        id="category"
                        className="w-full bg-[#f8f8f8] border-0 rounded-md px-3 py-2.5 [font-family:'Lato',Helvetica] font-normal text-sm appearance-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      >
                        <option value="">Select category</option>
                        {categories.map((cat, index) => (
                          <option key={index} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8b909a] pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <Label
                      htmlFor="tags"
                      className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                    >
                      Tags
                    </Label>
                    <Input
                      id="tags"
                      placeholder="Enter tags separated by commas"
                      className="bg-[#f8f8f8] border-0 [font-family:'Lato',Helvetica] font-normal text-sm h-11"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Status */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  Status
                </h2>

                <div>
                  <Label
                    htmlFor="status"
                    className="[font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm mb-2 block"
                  >
                    Catalog Status
                  </Label>
                  <div className="relative">
                    <select
                      id="status"
                      className="w-full bg-[#f8f8f8] border-0 rounded-md px-3 py-2.5 [font-family:'Lato',Helvetica] font-normal text-sm appearance-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <option value="draft">Draft</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="scheduled">Scheduled</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8b909a] pointer-events-none" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Visibility */}
            <Card className="bg-white rounded-lg border-0 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <h2 className="[font-family:'Lato',Helvetica] font-semibold text-[#23272e] text-base sm:text-lg mb-4">
                  Visibility
                </h2>

                <div className="flex flex-col gap-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-[#d1d1d1]"
                      defaultChecked
                    />
                    <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                      Show on homepage
                    </span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-[#d1d1d1]"
                      defaultChecked
                    />
                    <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                      Featured catalog
                    </span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-[#d1d1d1]"
                    />
                    <span className="[font-family:'Lato',Helvetica] font-normal text-[#23272e] text-sm">
                      Show in navigation
                    </span>
                  </label>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 mt-6">
          <Button
            variant="outline"
            className="w-full sm:w-auto h-11 px-6 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm"
          >
            Cancel
          </Button>

          <Button
            variant="outline"
            className="w-full sm:w-auto h-11 px-6 rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 [font-family:'Lato',Helvetica] font-medium text-[#23272e] text-sm"
          >
            Save as Draft
          </Button>

          <Button className="w-full sm:w-auto h-11 px-6 rounded-lg bg-[linear-gradient(90deg,rgba(56,189,248,1)_0%,rgba(30,144,255,1)_100%)] text-white hover:opacity-90 [font-family:'Lato',Helvetica] font-medium text-sm">
            Publish Catalog
          </Button>
        </div>
      </div>
    </div>
  );
};
