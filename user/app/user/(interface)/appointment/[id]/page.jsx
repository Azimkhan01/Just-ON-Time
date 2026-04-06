import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 px-4">
      <div className="bg-white shadow-lg rounded-xl p-8 text-center max-w-md w-full">
        
        <div className="text-green-500 text-5xl mb-4">✅</div>

        <h1 className="text-2xl font-bold text-blue-800 mb-2">
          Appointment Requested!
        </h1>

        <p className="text-gray-600 mb-6">
          Your request has been sent to the helper. They will contact you soon.
        </p>

        <Link
          href="/user/home"
          className="inline-block bg-blue-400 hover:bg-blue-500 text-white px-6 py-2 rounded-lg transition"
        >
          Back to Helpers
        </Link>
      </div>
    </div>
  );
}