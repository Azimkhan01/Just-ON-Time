import { FcInfo } from "react-icons/fc";
import { useState } from "react";

export default function Card({ data, onClick }) {
  const [aiDescription, setAidescription] = useState(false);

  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
    >
      <div className="h-48">
        <img
          src={data.images?.[0]?.url}
          alt={data.heading}
          className="w-full h-full object-cover hover:scale-105 transition"
        />
      </div>

      <div className="p-4 space-y-2">
        <h2 className="font-semibold">{data.heading}</h2>

        <p className="text-sm text-gray-600">
          {aiDescription ? data.aiDescription : data.description}
        </p>

        <button
          onClick={(e) => {
            e.stopPropagation(); // prevent drawer open
            setAidescription(!aiDescription);
          }}
          className="flex items-center gap-2 text-sm text-blue-500"
        >
          <FcInfo />
          Toggle AI
        </button>
      </div>
    </div>
  );
}