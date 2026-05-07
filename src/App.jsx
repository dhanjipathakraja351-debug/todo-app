import { useRef, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

function App() {

  const [todo, setTodo] = useState("");

  const [todos, setTodos] = useState([
    {
      id: 1,
      text: "Peh lekar aana hai",
      completed: false,
    },
    {
      id: 2,
      text: "hey harry naam hai mera",
      completed: true,
    },
  ]);

  // Reference for scrolling
  const taskSectionRef = useRef(null);

  // Add Todo
  const handleAdd = () => {

    if (todo.trim() === "") return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: todo,
        completed: false,
      },
    ]);

    setTodo("");
  };

  // Delete Todo
  const handleDelete = (id) => {

    setTodos(
      todos.filter((item) => item.id !== id)
    );
  };

  // Checkbox
  const handleCheckbox = (id) => {

    setTodos(
      todos.map((item) =>
        item.id === id
          ? {
              ...item,
              completed: !item.completed,
            }
          : item
      )
    );
  };

  // Edit Todo
  const handleEdit = (id) => {

    const selectedTodo = todos.find(
      (item) => item.id === id
    );

    setTodo(selectedTodo.text);

    setTodos(
      todos.filter((item) => item.id !== id)
    );
  };

  // Home Scroll
  const goHome = () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Task Scroll
  const goToTasks = () => {

    taskSectionRef.current.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (

    <div className="min-h-screen bg-[#e8e3f3]">

      {/* Navbar */}
      <nav className="bg-[#3f1d86] text-white flex justify-between items-center px-10 py-4 sticky top-0">

        <h1 className="text-2xl font-bold">
          iTask
        </h1>

        <ul className="flex gap-8">

          <li
            onClick={goHome}
            className="cursor-pointer hover:text-gray-300"
          >
            Home
          </li>

          <li
            onClick={goToTasks}
            className="cursor-pointer hover:text-gray-300"
          >
            Your Tasks
          </li>

        </ul>

      </nav>

      {/* Main Container */}
      <div className="flex justify-center mt-10">

        <div className="bg-[#f3f0fb] w-[70%] min-h-[80vh] rounded-xl p-8 shadow-md">

          {/* Heading */}
          <h1 className="text-4xl font-bold text-center mb-10">
            iTask - Manage your todos at one place
          </h1>

          {/* Add Todo */}
          <div>

            <h2 className="text-2xl font-semibold mb-4">
              Add a Todo
            </h2>

            <div className="flex gap-3">

              <input
                type="text"
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
                placeholder="Enter Todo"
                className="flex-1 px-5 py-3 rounded-full border outline-none"
              />

              <button
                onClick={handleAdd}
                className="bg-purple-600 text-white px-6 rounded-full hover:bg-purple-700"
              >
                Save
              </button>

            </div>

          </div>

          {/* Show Finished */}
          <div className="mt-8 flex items-center gap-2">

            <input type="checkbox" />

            <span>Show Finished</span>

          </div>

          <hr className="my-6" />

          {/* Todo Section */}
          <div ref={taskSectionRef}>

            <h2 className="text-3xl font-bold mb-6">
              Your Todos
            </h2>

            <div className="space-y-4">

              {todos.map((item) => (

                <div
                  key={item.id}
                  className="flex justify-between items-center border-b pb-4"
                >

                  {/* Left */}
                  <div className="flex items-center gap-4">

                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() =>
                        handleCheckbox(item.id)
                      }
                    />

                    <p
                      className={
                        item.completed
                          ? "line-through text-gray-500"
                          : ""
                      }
                    >
                      {item.text}
                    </p>

                  </div>

                  {/* Right */}
                  <div className="flex gap-2">

                    {/* Edit */}
                    <button
                      onClick={() =>
                        handleEdit(item.id)
                      }
                      className="bg-purple-600 text-white p-2 rounded-md hover:bg-purple-700"
                    >
                      <Pencil size={16} />
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() =>
                        handleDelete(item.id)
                      }
                      className="bg-purple-600 text-white p-2 rounded-md hover:bg-purple-700"
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default App;