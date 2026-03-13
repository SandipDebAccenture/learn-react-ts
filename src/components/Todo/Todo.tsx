import { useState } from "react";

interface Todo {
  id: number;
  text: string;
  isCompleted: boolean;
}

const initialTodo: Todo = {
  id: -1,
  text: "",
  isCompleted: false,
};

export default function Todo() {
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const [todo, setTodo] = useState<Todo>(initialTodo);
  const [isEditingTodo, setIsEditingTodo] = useState(false);

  const handleOnChangeTodo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    const newTodo = {
      id: isEditingTodo ? todo.id : Date.now(),
      text: value,
      isCompleted: false,
    };
    setTodo(newTodo);
  };

  const handleSubmitNewTodo = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!todo.text) return;
    if (isEditingTodo) {
      const updatedTodo = todoList.map((item) => {
        return item.id === todo.id ? { ...item, text: todo.text } : item;
      });
      setTodoList([...updatedTodo]);
      setIsEditingTodo(false);
    } else {
      setTodoList((prev) => [...prev, todo]);
    }
    setTodo(initialTodo);
  };

  const handleOnCompleteTodo = (todoId: number) => () => {
    const updatedTodoList = todoList.map((todo) => {
      return todoId === todo.id
        ? { ...todo, isCompleted: !todo.isCompleted }
        : todo;
    });
    setTodoList([...updatedTodoList]);
  };

  const handleEditTodo = (todo: Todo) => () => {
    setTodo({ ...todo });
    setIsEditingTodo(true);
  };

  const handleDeleteTodo = (todoId: number) => () => {
    const updatedTodoList = todoList.filter((todo) => todoId !== todo.id);
    setTodoList([...updatedTodoList]);
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <form
        onSubmit={handleSubmitNewTodo}
        className="border rounded p-3 mb-4 flex gap-2">
        <input
          type="text"
          value={todo.text}
          onChange={handleOnChangeTodo}
          className="flex-1 border rounded px-2 py-1"
          placeholder="Enter todo..."
        />
        <button
          type="submit"
          className="border rounded px-3 py-1 hover:bg-green-500">
          {isEditingTodo ? "Update" : "Add"}
        </button>
      </form>

      <div>
        {todoList?.length < 1 && (
          <p className="p-2 text-gray-500">Nothing to do now!</p>
        )}

        <ul className="space-y-2">
          {todoList.map((todo) => {
            return (
              <li
                key={todo.id}
                className="flex items-center gap-2 border rounded p-2">
                <input
                  type="checkbox"
                  checked={todo.isCompleted}
                  onChange={handleOnCompleteTodo(todo.id)}
                  disabled={isEditingTodo}
                />

                <p className="flex-1">{todo.text}</p>

                <button
                  onClick={handleEditTodo(todo)}
                  disabled={isEditingTodo}
                  className="border rounded px-2 py-1 hover:bg-blue-500">
                  Edit
                </button>

                <button
                  onClick={handleDeleteTodo(todo.id)}
                  disabled={isEditingTodo}
                  className="border rounded px-2 py-1 hover:bg-red-500">
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
