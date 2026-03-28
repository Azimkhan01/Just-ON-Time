"use client";
import React, { useEffect, useState } from "react";
import { FcInfo } from "react-icons/fc";

function Page() {
  const [reports, setReport] = useState([]);

  async function report() {
    const data = await fetch("/api/status").then((r) => r.json());
    // console.log(data);
    
    setReport(data.reports);
  }

  useEffect(() => {
    report();
  }, []);

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {reports.length > 0 ? (
        reports.map((r) => (
          <Card
            key={r._id}
            heading={r.heading}
            description={r.description}
            aidescription={r.aiDescription}
            image={r.images[0].url}
          />
        ))
      ) : (
        <p className="text-center col-span-full">Loading ...</p>
      )}
    </section>
  );
}

export default Page;

function Card({ heading, description, aidescription, image }) {
  const [aiDescription, setAidescription] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      
      {/* Image */}
      <div className="h-48 w-full overflow-hidden">
        <img
          src={image}
          alt={heading}
          className="w-full h-full object-cover hover:scale-110 hover:object-contain  transition-all ease-in-out  duration-400"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-3">
        
        {/* Heading */}
        <h2 className="text-lg font-semibold text-gray-800">
          {heading}
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-600">
          {aiDescription ? aidescription : description}
        </p>

        {/* Toggle */}
        <button
          onClick={() => setAidescription(!aiDescription)}
          className="flex items-center gap-2 text-sm text-blue-500 hover:text-blue-700"
        >
          <FcInfo />
          {aiDescription ? "Show Normal" : "Show AI Insight"}
        </button>
      </div>
    </div>
  );
}