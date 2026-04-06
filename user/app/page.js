import Link from "next/link";

export default function Home() {
  return (
    <>
      <header className="flex gap-3 p-3">
               <Link className="p-1 border rounded text-lg font-bold" href={'/user/login'} >User</Link>
               <Link className="p-1 border rounded text-lg font-bold" href={"http://localhost:30001"}>Helper</Link>
      </header>
      <section>

      </section>
      <footer>

      </footer>
    </>
  );
}
