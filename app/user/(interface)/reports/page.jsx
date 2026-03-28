"use server";

import React from "react";
import Report from "@/models/Report";
import connectDB from "@/lib/connectDB";
import Image from "next/image";

async function page({ searchParams }) {
  try {
    await connectDB();
    
    const id = await searchParams?.id || "f3056bd3-a134-4cd6-9b23-31f424e41590";
    console.log(id);
    
    // 🔥 Use lean() to avoid serialization error
    const data = await Report.find({ user: id }).lean();

    return (
      <section>
        {data?.length > 0 ? (
          data.map((d, i) => (
            <div className="shadow-md m-2 p-2" key={i}>
              <div>
                <Image src={d.images[0].url} width={100} height={100} alt={d.heading} />
              </div>
              <div>
                <p>{d.heading}</p>
                <p>{d.description}</p>
                <p>{d.aiDescription}</p>
              </div>

              <div>
                {d.questions?.length === d.answers?.length &&
                  d.answers.map((q, index) => (
                    <div key={index}>
                      <p>{q.question}</p>
                      <p>{q.answers}</p>
                    </div>
                  ))}
              </div>
            </div>
          ))
        ) : (
          <p className="text-neutral-400 text-xl font-bold">No Data</p>
        )}
      </section>
    );
  } catch (error) {
    console.error(error);
    return <div>Error loading data</div>;
  }
}

export default page;
