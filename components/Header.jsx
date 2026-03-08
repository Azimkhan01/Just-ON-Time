import HeaderUser from "./Header-User";

function Header() {
  return (
    <>
      <header className="p-3 flex justify-between">
        <div>
          {/* <Image/> */}
          <p className="text-xl md:text-xl lg:text-2xl font-extrabold tracking-tight capitalize">
            just<span className="text-blue-400">-on-</span>time
          </p>
        </div>
        <div></div>
        {/* user details */}
        <HeaderUser />
      </header>
    </>
  );
}

export default Header;
