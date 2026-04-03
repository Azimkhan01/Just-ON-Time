"use client";

import { useState, useEffect } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { toast } from "sonner";

export default function ReportDrawer({ report, onClose }) {
  const [loading, setLoading] = useState(false);
  const [localAssignment, setLocalAssignment] = useState(null);
  
  // ✅ Fetch existing helper request
  async function fetchHelperStatus() {
    try {
      const res = await fetch(`/api/report/${report._id}`);
      const data = await res.json();

      if (data.assignment) {
        setLocalAssignment({
          ...data.assignment,
          helper: data.helperData, // ✅ attach helper
        });
      } else {
        setLocalAssignment(null);
      }
    } catch (err) {
      console.log(err);
    }
  }

  // ✅ Call when drawer opens / report changes
  useEffect(() => {
    if (report?._id) {
      fetchHelperStatus();
    }
  }, [report]);

  // ✅ Request helper
  async function getHelper() {
    try {
      setLoading(true);

      const res = await fetch("/api/helper-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reportId: report._id,
          userId: report.user,
        }),
      });

      const data = await res.json();

      if (data.status) {
        toast.success("Request sent! Waiting for helper...");

        // 🔥 Instant UI update
        setLocalAssignment({
          ...data.request,
          status: "open",
          helper: null, // ✅ important
        });
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Drawer
      open={!!report}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DrawerContent className="max-h-[90vh]">
        <div className="h-full overflow-y-auto p-6">
          {!report ? (
            <p className="text-center">No Data</p>
          ) : (
            <>
              {/* HEADER */}
              <DrawerHeader className="sticky top-0 bg-white z-10 pb-3">
                <DrawerTitle className="text-xl font-bold">
                  {report.heading}
                </DrawerTitle>

                {/* STATUS */}
                <p className="text-sm mt-1">
                  Status:{" "}
                  <span className="font-semibold text-blue-600">
                    {localAssignment?.status || "not_requested"}
                  </span>
                </p>

                {/* HELPER */}
                <p className="text-sm">
                  Helper:{" "}
                  <span className="font-semibold">
                    {localAssignment?.helper
                      ? `${localAssignment.helper.name} (${localAssignment.helper.phone})`
                      : localAssignment?.status === "open"
                        ? "Waiting for helper..."
                        : "Not assigned"}
                  </span>
                </p>

                {/* BUTTON */}
                {!localAssignment && (
                  <button
                    onClick={getHelper}
                    disabled={loading}
                    className="mt-2 font-semibold text-blue-600 p-2 bg-blue-200 rounded shadow hover:shadow-md transition"
                  >
                    {loading ? "Sending..." : "Get Helper"}
                  </button>
                )}
              </DrawerHeader>

              {/* IMAGE */}
              <div className="w-full h-60 rounded-xl overflow-hidden mt-2">
                <img
                  src={report.images?.[0]?.url || "/fallback.jpg"}
                  alt={report.heading}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* DESCRIPTION */}
              <section className="mt-4">
                <h3 className="font-semibold text-lg">Description</h3>
                <p className="text-gray-600">{report.description}</p>
              </section>

              {/* AI DESCRIPTION */}
              <section className="mt-4">
                <h3 className="font-semibold text-lg text-blue-600">
                  AI Insight
                </h3>
                <p className="text-gray-600">{report.aiDescription}</p>
              </section>

              {/* QUESTIONS */}
              <section className="mt-6">
                <h3 className="font-semibold text-lg">Questions</h3>
                <div className="space-y-2 mt-2">
                  {report.questions?.map((q) => (
                    <div key={q._id} className="p-3 bg-gray-100 rounded-lg">
                      {q.question}
                    </div>
                  ))}
                </div>
              </section>

              {/* ANSWERS */}
              <section className="mt-6">
                <h3 className="font-semibold text-lg">Answers</h3>
                <div className="space-y-3 mt-2">
                  {report.answers?.map((a) => (
                    <div key={a._id} className="p-3 border rounded-lg">
                      <p className="text-sm font-medium text-gray-700">
                        {a.question}
                      </p>
                      <p className="text-gray-600">{a.answer}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* META */}
              <section className="mt-6 text-sm text-gray-500">
                <p>
                  Created:{" "}
                  {report.createdAt
                    ? new Date(report.createdAt).toLocaleString()
                    : "N/A"}
                </p>
              </section>
            </>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
