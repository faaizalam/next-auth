import Link from "next/link";
import React from "react";

export default async function Nav() {
  // const session = await getServerSession(options);
  return (
    <header className="p-5 bg-gray-200">
      <nav className="flex justify-between">
        <div className="font-bold">My site</div>
        <div className="flex gap-10">
          <Link href="/">Home</Link>
          <Link href="/CreateUser">Client user</Link>
          <Link href="/ClientMember">Client Memberr</Link>
          <Link href="/Member"> Memberr</Link>
          <Link href="/Public"> Public</Link>
        </div>
      </nav>
    </header>
  );
}
