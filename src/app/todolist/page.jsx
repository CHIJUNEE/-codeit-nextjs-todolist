"use client";
import React, { useEffect, useState } from "react";

const TodoListPage = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const getTodos = async () => {
      try {
        const response = await fetch(`http://localhost:4000/todos`);
        const data = await response.json();
        setTodos(data);
      } catch (err) {
        console.log("에러발생", err);
      }
    };
    getTodos();
  }, []); // 디펜던시 공백 ==>한번만 실행

  const handletogleIsCompleted = async (tcomple, isCompleted) => {
    console.log("ffffff", isCompleted);

    try {
      await fetch(`http://localhost:4000/todos/${tcomple}`, {
        method: "PATCH",
        body: JSON.stringify({ isCompleted: !isCompleted }),
      });

      setTodos();
    } catch (err) {
      console.log("에러발생", err);
    }
  };
  const handletogleDelete = async (tdelete) => {
    try {
      await fetch(`http://localhost:4000/todos/${tdelete}`, {
        method: "DELETE",
      });
    } catch (err) {
      console.log("에러발생", err);
    }
    setTodos();
  };

  return (
    <div>
      <h1>투투리스트</h1>
      <div>
        {todos.map((t) => {
          return (
            <div key={t.id}>
              {t.title}
              <button
                className="border"
                onClick={() => handletogleIsCompleted(t.id, t.isCompleted)}
              >
                {t.isCompleted === true ? "미완료" : "완료"}
              </button>
              <button
                className="border"
                onClick={() => handletogleDelete(t.id)}
              >
                삭제
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TodoListPage;
