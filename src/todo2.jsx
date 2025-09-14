import React, { useRef, useState } from "react";
import Card from "./card";

const LOCAL_KEY = "my_todos_v1";

const loadTodos = () => {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveTodos = (todos) => {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(todos));
};

const Todo = () => {
  const [value, setValue] = useState(loadTodos); 
  const namRef = useRef();
  const [currentId, setId] = useState(0);
  const [active, setActive] = useState(false);
  const [query, setQuery] = useState("");

  const editTodo = ({ id, name }) => {
    namRef.current.value = name;
    setActive(true);
    setId(id);
  };

  const submit = (e) => {
    e.preventDefault();
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const text = (namRef.current.value || "").trim();
    if (!text) return;

    let newData;
    if (!active) {
      const newItem = {
        id: Date.now(),
        name: text,
        createdTime: timeStr,
        editedTime: null,
        done: false,
      };
      newData = [newItem, ...value];
    } else {
      newData = value.map((item) =>
        item.id === currentId ? { ...item, name: text, editedTime: timeStr } : item
      );
      setActive(false);
      setId(0);
    }

    setValue(newData);
    saveTodos(newData);

    namRef.current.value = "";
  };

  const deleteTodo = (id) => {
    const newData = value.filter((item) => item.id !== id);
    setValue(newData);
    saveTodos(newData);
  };

  const toggleTodo = (id) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const newData = value.map((item) =>
      item.id === id ? { ...item, done: !item.done, editedTime: timeStr } : item
    );
    setValue(newData);
    saveTodos(newData);
  };

  const total = value.length;
  const doneCount = value.filter((i) => i.done).length;
  const percent = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  const data = value.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="w-[60%] relative m-auto mt-10 p-5 border border-black rounded">
      <div className="mb-4 flex gap-3">
        <input
          ref={namRef}
          type="text"
          placeholder="New todo yoki edit uchun yozing..."
          className="flex-1 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg p-2.5"
        />
        <button
          onClick={(e) => {}}
          form="todo-form"
          type="submit"
          className="text-white bg-black hover:bg-gray-500 px-4 py-2 rounded"
        >
          {active ? "Edit" : "Submit"}
        </button>
      </div>

      <form id="todo-form" onSubmit={submit} />

      <div className="mb-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="w-full bg-white border border-gray-300 p-2 rounded"
        />
      </div>

      <div className="mb-4">
        <div className="text-sm mb-1">Progress: {doneCount}/{total} ({percent}%)</div>
        <div className="w-full h-4 bg-gray-200 rounded overflow-hidden">
          <div
            style={{ width: `${percent}%` }}
            className="h-full bg-green-500 transition-all"
          />
        </div>
      </div>

      <div className="mt-6">
        {data.length === 0 ? (
          <p className="text-gray-500">Vazifalar kiritilmagan</p>
        ) : (
          data.map((item) => (
            <Card
              key={item.id}
              {...item}
              deleteTodo={deleteTodo}
              editTodo={editTodo}
              toggleTodo={toggleTodo}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Todo;
