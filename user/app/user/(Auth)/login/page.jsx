import Login from "@/components/GoogleLogin";
import Image from "next/image";
function page() {
  return (
    <section className="h-screen w-full flex flex-col-reverse md:flex-row justify-center items-center bg-blue-100">
      <div className="w-full md:w-1/2 flex flex-col gap-1 md:gap-6 justify-center items-center">
        <div>
          {/* <Image/> */}
          <h1 className="text-2xl md:text-4xl lg:text-6xl font-extrabold tracking-tight capitalize">
            just<span className="text-blue-400">-on-</span>time
          </h1>
        </div>
        <div>
          <p className="font-serif text-gray-700 text-md md:text-xl lg:text-2xl">
            Login into your account{" "}
          </p>
        </div>
        <Login />
      </div>
      <div className="w-full md:w-1/2">
        <Image
          width={550}
          height={550}
          loading="lazy"
          alt="justice"
          src={
            "https://plus.unsplash.com/premium_vector-1750409614985-873480fc570a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c29jaWFsJTIwanVzdGljZSUyMHN5c3RlbXxlbnwwfHwwfHx8MA%3D%3D"
          }
        />
      </div>
    </section>
  );
}

export default page;
