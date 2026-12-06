import React, { useState } from "react";

const ProductDescription = () => {
  const [activeTab, setActiveTab] = useState("description");

  const tabs = [
    { id: "description", label: "Description" },
    { id: "care", label: "Care Guide" },
    { id: "review", label: "Review" }, // corrected id
  ];

  const reviews = [
    {
      name: "Emma Watson",
      designation: "Fashion Blogger",
      description:
        "Absolutely love the color and fit! Quality is great and shipping was fast. I’ll definitely be ordering more.",
    },
    {
      name: "Liam Ross",
      designation: "Verified Customer",
      description:
        "Product matched the description perfectly. Material feels premium and the sizing was just right.",
    },
    {
      name: "Sophia Lee",
      designation: "Content Creator",
      description:
        "I was pleasantly surprised by the vibrant color and the comfy fabric. Highly recommend!",
    },
    {
      name: "Sophia Lee",
      designation: "Content Creator",
      description:
        "I was pleasantly surprised by the vibrant color and the comfy fabric. Highly recommend!",
    },
  ];

  return (
   <div className='ring-1 ring-slate-900/10 rounded-lg my-10'>
      {/* Tab Buttons */}
      <div className="flex gap-3 mb-2 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`text-sm sm:text-base font-medium p-3 w-32 ${
              activeTab === tab.id
                ? "border-b-2 border-red-500 text-red-500"
                : "text-gray-500"
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <hr className="h-[1px] w-full mb-4 bg-gray-300" />

      {/* Tab Content */}
      <div className="flex flex-col gap-4">
        {activeTab === "description" && (
          <div className="p-10">
            <h5 className="text-lg font-semibold text-gray-800 mb-2">Detail</h5>
            <p className="text-sm text-gray-600 mb-2">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Magnam
              tempore molestiae, eius velit distinctio sequi alias odio fuga
              odit quod similique pariatur ea maiores culpa assumenda
              asperiores perspiciatis accusantium eveniet.
            </p>
            <p className="text-sm text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis
              in ut expedita perspiciatis dolorem optio deserunt excepturi
              molestias beatae sed!
            </p>
          </div>
        )}

        {activeTab === "care" && (
          <div className="p-10">
            <h5 className="text-lg font-semibold text-gray-800 mb-2">Care Instructions</h5>
            <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
              <li>Machine wash cold with like colors.</li>
              <li>Do not bleach or tumble dry.</li>
              <li>Iron on low heat if needed.</li>
            </ul>
          </div>
        )}

        {activeTab === "review" && (
          <div className="p-10">
            <h5 className="text-lg font-semibold text-gray-800 mb-2">Customer Reviews</h5>
            <p className="text-sm text-gray-600 mb-4">
              Our customers love the quality, comfort, and color accuracy of our products.
              Here’s what a few of them had to say:
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="bg-gray-100 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <p className="text-sm text-gray-700 italic mb-3">"{review.description}"</p>
                  <div className="text-xs text-gray-600">
                    <p className="font-semibold">{review.name}</p>
                    <p>{review.designation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDescription;

