import { useState } from "react";

interface Todo {
  id: number;
  text: string;
  isCompleted: boolean;
}

export default function TodoApp() {
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const [todo, setTodo] = useState<Todo>({
    id: -1,
    text: "",
    isCompleted: false,
  });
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
    setTodo({ id: -1, text: "", isCompleted: false });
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
    <div>
      <form onSubmit={handleSubmitNewTodo}>
        <input type="text" value={todo.text} onChange={handleOnChangeTodo} />
        <button type="submit">{isEditingTodo ? "Update" : "Add"}</button>
      </form>

      <div>
        {todoList?.length < 1 && <p>Nothing to do now!</p>}
        <ul>
          {todoList.map((todo) => {
            return (
              <li key={todo.id}>
                <input
                  type="checkbox"
                  checked={todo.isCompleted}
                  onChange={handleOnCompleteTodo(todo.id)}
                  disabled={isEditingTodo}
                />
                <p>{todo.text}</p>
                <button onClick={handleEditTodo(todo)} disabled={isEditingTodo}>
                  Edit
                </button>
                <button
                  onClick={handleDeleteTodo(todo.id)}
                  disabled={isEditingTodo}>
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
