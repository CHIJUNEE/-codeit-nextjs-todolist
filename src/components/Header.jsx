import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <div className="bg-blue-100 flex justify-between">
      <Link href="/">Home</Link>
      <nav>
        <Link href="todolist" className="mr-4">
          투두리스트
        </Link>
        <Link href="new-todo">투두만들기</Link>
      </nav>
    </div>
  );
};

export default Header;
