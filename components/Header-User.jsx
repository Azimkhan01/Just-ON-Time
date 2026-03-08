"use client";

import { setData } from "@/redux/user/userSlice";
import Image from "next/image";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

function HeaderUser() {
  const user = useSelector((s) => s.user);
  const dispatch = useDispatch();

  useEffect(() => {
    async function loadUser() {
      if (!user?.user) {
        const res = await fetch("/api/user/me", {
          credentials: "include",
        });

        if (!res.ok) return;

        const data = await res.json();
        if (data?.user) {
          dispatch(setData(data.user));
        }
      }
    }

    loadUser();
  }, [dispatch, user?.name]);

  return (
    <div className="flex gap-1">
      <div>
        {user?.image && (
          <Image
            className="rounded-full"
            width={50}
            height={50}
            src={user.image}
            alt={user.name || "User"}
          />
        )}
      </div>

      <div className="flex justify-center  flex-col gap-1">
        <p className="text-sm tracking-tight text-blue-400 font-semibold">
          {user?.user}
        </p>
        <p className="text-xs font-sans text-gray-600">{user?.email}</p>
      </div>
    </div>
  );
}

export default HeaderUser;
