import Image from "next/image";
import Link from "next/link";
import React from "react";

function ReportViolation() {
  return (
    <div className="h-screen w-full flex flex-col-reverse md:flex-row justify-center items-center gap-6 md:gap-0">
      {/* left */}
      <div className="w-full  md:w-1/2 relative">
        <div className="flex flex-col  gap-3 justify-center items-center">
          <p className="text-2xl md:text-4xl font-extrabold tracking-tight p-3">
            Report Human{" "}
            <span className="bg-blue-400 text-white p-1 rounded-lg">
              Violation
            </span>
          </p>
          <p className="font-serif text-sm md:text-lg">
            Just Let Us Know We Will Provide You{" "}
            <span className="bg-gray-500 text-white p-1 rounded">Helper</span>
          </p>
          <Link href={'/user/report'} className="font-serif underline underline-offset-3 bg-gradient-to-r from-blue-300 to-blue-300 text-blue-700 rounded p-2 decoration-white/50 hover:decoration-blue-600 transition-all ease-in-out duration-200">Report ?</Link>
        </div>
       
      </div>
      {/* right */}
      <div className="w-full md:w-1/2 flex-col gap-3">
        <div className="flex justify-center gap-10">
          <Image
            width={300}
            height={300}
            alt="helping hand"
            className="w-1/2 md:w-auto rounded border-4 border-blue-300"
            src="https://images.unsplash.com/photo-1509059852496-f3822ae057bf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fGhlbHBpbmd8ZW58MHx8MHx8fDA%3D"
          />
          <Image
            width={300}
            height={300}
            alt="multiple helping hands"
            className="w-1/2 md:w-auto rounded border-4 border-blue-300"
            src={
              "https://plus.unsplash.com/premium_photo-1681400778578-64e6261b1479?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGhlbHBpbmd8ZW58MHx8MHx8fDA%3D"
            }
          />
        </div>
        <div className="flex justify-center items-center text-3xl md:text-6xl font-extrabold tracking-tight m-2">
          <p>
            JUST<span className="text-blue-400">-ON-</span>TIME
          </p>
        </div>
        <div className="flex justify-center gap-10">
          <Image
            width={300}
            height={300}
            alt="multiple helping hands"
            className="w-1/2 md:w-auto rounded border-4 border-blue-300 object-cover"
            src={
              "https://images.unsplash.com/photo-1652342531656-05f0aa899459?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDR8fHBlcnNvbiUyMGlsbHVzdHJhdGlvbnxlbnwwfHwwfHx8MA%3D%3D"
            }
          />
          <Image
            width={300}
            height={300}
            alt="multiple helping hands"
            className="w-1/2 md:w-auto rounded border-4 border-blue-300"
            src={
              "https://images.pexels.com/photos/8832726/pexels-photo-8832726.jpeg"
            }
          />
        </div>
      </div>
    </div>
  );
}

export default ReportViolation;
