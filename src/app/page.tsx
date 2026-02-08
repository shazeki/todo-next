"use client";

import { useTodos } from "@/hooks/useTodos";
import { TodoForm } from "@/components/TodoForm";
import { TodoFilter } from "@/components/TodoFilter";
import { TodoList } from "@/components/TodoList";

export default function Home() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    activeCount,
    totalCount,
    isLoaded,
  } = useTodos();

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-xl flex-col gap-6 px-4 py-10">
      <h1 className="text-center text-3xl font-bold text-gray-900 dark:text-gray-100">
        TODO List
      </h1>
      <TodoForm onAdd={addTodo} />
      {isLoaded && (
        <>
          <TodoFilter
            current={filter}
            onChange={setFilter}
            activeCount={activeCount}
            totalCount={totalCount}
          />
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        </>
      )}
    </div>
  );
}
