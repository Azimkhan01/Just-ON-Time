"use client";
import React, { useEffect, useState } from "react";
import Card from "./Card";
import ReportDrawer from "./ReportDrawer";

function Page() {
  const [reports, setReport] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);

  async function report() {
    const data = await fetch("/api/status").then((r) => r.json());
    setReport(data.reports);
  }

  useEffect(() => {
    report();
  }, []);

  return (
    <section className="p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports?.length > 0 ? (
          reports.map((r) => (
            <Card
              key={r._id}
              data={r}
              onClick={() => setSelectedReport(r)}
            />
          ))
        ) : (
          <p className="text-center col-span-full text-neutral-400 font-semibold">No Report</p>
        )}
      </div>

      {/* Drawer */}
      <ReportDrawer
        report={selectedReport}
        onClose={() => setSelectedReport(null)}
      />
    </section>
  );
}

export default Page;