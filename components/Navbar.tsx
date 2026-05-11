 "use client";

import { useRouter } from "next/navigation";

const Navbar = () => {

  const router = useRouter();

  const logout = () => {

    document.cookie =

      "senthix_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

    router.push("/auth");
  };

  return (

    <div className="h-full bg-black text-white flex items-center justify-between px-8 border-b border-zinc-800">

      {/* LOGO */}
      <h1 className="text-3xl font-bold text-blue-500">

        Senthix AI

      </h1>

      {/* NAVIGATION */}
      <div className="flex items-center gap-10">

        <button className="hover:text-blue-400 transition">

          Compiler

        </button>

        <button className="hover:text-blue-400 transition">

          Visualizer

        </button>

        <button className="hover:text-blue-400 transition">

          Interview Mode

        </button>

        {/* LOGOUT */}
        <button
          onClick={logout}
          className="
            bg-red-600
            hover:bg-red-700
            px-5
            py-2
            rounded-xl
            font-semibold
            transition
          "
        >

          Logout

        </button>

      </div>

    </div>
  );
};

export default Navbar;