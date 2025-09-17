"use client";
import React, { useState } from "react";

const newTodoPage = () => {
  const [title, setTitle] = useState("");
  const handleSubmit = async () => {
    try {
      await fetch(`http://localhost:4000/todos`, {
        method: "POST",
        body: {
          title,
          isCompleted: false,
          createdAt: new Date().toISOString(),
        },
      });
    } catch (err) {
      console.log("에러발생", err);
    }
  };

  return (
    <div>
      <h1>투투만들기 페이지</h1>
      <form onSubmit={handleSubmit}>
        <input className="border" value={title} onChange={""} />
        <button type="submit">만들기</button>
      </form>
    </div>
  );
};

export default newTodoPage;
