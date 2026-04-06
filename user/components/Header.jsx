import Link from "next/link";
import HeaderUser from "./Header-User";

function Header() {
  return (
    <>
      <header className="p-3 flex justify-between">
        <div>
          {/* <Image/> */}
          <Link href={"/user/home"} className="text-xl md:text-xl lg:text-2xl font-extrabold tracking-tight capitalize">
            Nyaya Dost
          </Link>
        </div>
        <div className="flex gap-3 items-center font-semibold text-blue-500 text-md ">
          <Link className="hover:underline underline-offset-4 transition-all ease-in-out duration-200" href="/user/report/status">Case</Link>
          <Link className="hover:underline underline-offset-4 transition-all ease-in-out duration-200" href="/user/report">Report</Link>
          <Link className="hover:underline underline-offset-4 transition-all ease-in-out duration-200" href="/user/self">Ai</Link>
          <Link className="hover:underline underline-offset-4 transition-all ease-in-out duration-200" href={"/user/email-report"}>Email</Link>
          <Link className="hover:underline underline-offset-4 transition-all ease-in-out duration-200" href={"/user/laws"}>Right / Laws</Link>
          <Link className="hover:underline underline-offset-4 transition-all ease-in-out duration-200" href={"/user/appointment"}>Appointment</Link>
        </div>
        {/* user details */}
        <HeaderUser />
      </header>
    </>
  );
}

export default Header;
