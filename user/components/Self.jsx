import Image from "next/image";
import Link from "next/link";
import React from "react";

function Self() {
  return (
    <div className="h-screen w-full flex flex-col-reverse md:flex-row-reverse ">
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center gap-3">
        <div className="flex flex-col justify-center items-center gap-1">
          <p className="text-6xl font-bold tracking-tight">
            Take<span className="text-blue-400">-Your-</span>Time
          </p>
          <p className="text-xl">
            Introducing the product that make{" "}
            <span className="text-blue-300">difference</span>
          </p>
          <p className="text-sm ">
            Why to Wait for the{" "}
            <span className="line-through text-neutral-400">helper !</span>{" "}
            ,When we can solve it by{" "}
            <span className="text-green-400 font-bold">Myself .</span>
          </p>
        </div>
        <div className="flex justify-center items-center gap-6">
            <Link href={'/user/self'} className="underline decoration-2 decoration-blue-600 text-blue-400 font-semibold">Will Do !</Link>
            <Link href={'/user/report'} className="p-1 text-neutral-400 hover:text-neutral-600 bg-blue-300 m-1">I need help either</Link>
            <Link href={"/user/email-report"} className="underline " >Email Them</Link>
        </div>
      </div>
      <div className="w-full md:w-1/2 p-3 flex justify-center items-center ">
        <Image
          className="rounded-lg"
          src="https://images.unsplash.com/photo-1571757767119-68b8dbed8c97?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGFuaW1lfGVufDB8fDB8fHww"
          height={1000}
          width={1000}
        />
      </div>
    </div>
  );
}

export default Self;
