import connectDB from "@/lib/connectDB"; // your connection file
import Helper from "@/models/helper"; // adjust path
import Link from "next/link";

async function getHelpers() {
  await connectDB();

  const helpers = await Helper.find().lean(); // faster for SSR
  return JSON.parse(JSON.stringify(helpers)); // fix serialization
}

export default async function Page() {
  const helpers = await getHelpers();

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <h1 className="text-3xl font-bold text-blue-800 mb-6 text-center">
        Available Helpers (Lawyers)
      </h1>

      {helpers.length === 0 ? (
        <p className="text-center text-gray-500">
          No helpers available right now
        </p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {helpers.map((helper) => (
            <div
              key={helper._id}
              className="bg-white border border-blue-100 rounded-xl shadow-md p-5 hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold text-blue-700 mb-2">
                {helper.name}
              </h2>

              <p className="text-sm text-gray-600">
                📧 {helper.email}
              </p>

              <p className="text-sm text-gray-600">
                📞 {helper.phone}
              </p>

              <p className="text-sm text-gray-600 mt-2">
                🎓 {helper.qualification}
              </p>

              <p className="text-sm text-gray-600">
                💼 {helper.yearsOfExperience} years experience
              </p>

              <p className="text-sm text-gray-600">
                ⚖️ {helper.casesSolved} cases solved
              </p>

              <p className="text-sm text-gray-600 mt-2">
                📍 {helper.location?.city}, {helper.location?.state}
              </p>

              {helper.specialization?.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {helper.specialization.map((spec, i) => (
                    <span
                      key={i}
                      className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              )}

              {/* 🔥 Appointment Button */}
              <Link
                href={`/user/appointment/${helper._id}`}
                className="mt-4 block text-center bg-blue-400 hover:bg-blue-500 text-white py-2 rounded-lg transition"
              >
                Take Appointment
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}