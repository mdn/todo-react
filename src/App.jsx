import { useState, useRef, useEffect } from "react";
import Form from "./components/Form";
import FilterButton from "./components/FilterButton";
import Todo from "./components/Todo";
import { nanoid } from "nanoid";
import SearchBar from "./components/SearchBar";
import HolidayList from "./components/HolidayList";
import SemesterProgress from "./components/SemesterProgress";

const SEMESTER = { start: "2026-09-01", end: "2026-12-20" };

function usePrevious(value) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

const FILTER_MAP = {
  All: () => true,
  Active: (task) => !task.completed,
  Completed: (task) => task.completed,
};

const FILTER_NAMES = Object.keys(FILTER_MAP);
const CATEGORY_NAMES = [
  "All",
  "시험",
  "퀴즈",
  "과제",
  "팀플",
  "발표",
  "기타",
];

function App(props) {
  const [tasks, setTasks] = useState(props.tasks);
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sortByDeadline, setSortByDeadline] = useState(false);

  const keyword = searchQuery.trim().toLowerCase();

  function toggleTaskCompleted(id) {
    const updatedTasks = tasks.map((task) => {
      if (id === task.id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updatedTasks);
  }

  function deleteTask(id) {
    const remainingTasks = tasks.filter((task) => id !== task.id);
    setTasks(remainingTasks);
  }

  function editTask(id, taskData) {
    const editedTaskList = tasks.map((task) => {
      if (id === task.id) {
        return { ...task, ...taskData };
      }
      return task;
    });
    setTasks(editedTaskList);
  }

  const taskList = tasks
    ?.filter(FILTER_MAP[filter])
    .filter((task) => task.name.toLowerCase().includes(keyword))
    .filter((task) => category === "All" || task.category === category)
    .sort((a, b) => {
      if (!sortByDeadline) return 0;
      if (!a.date) return 1;
      if (!b.date) return -1;
      return new Date(a.date) - new Date(b.date);
    })
    .map((task) => (
      <Todo
        id={task.id}
        name={task.name}
        completed={task.completed}
        key={task.id}
        date={task.date}
        category={task.category}
        toggleTaskCompleted={toggleTaskCompleted}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    ));

  const filterList = FILTER_NAMES.map((name) => (
    <FilterButton
      key={name}
      name={name}
      isPressed={name === filter}
      setFilter={setFilter}
    />
  ));

  function addTask(taskData) {
    const newTask = { id: "todo-" + nanoid(), ...taskData, completed: false };
    setTasks([...tasks, newTask]);
  }

  const tasksNoun = taskList.length !== 1 ? "tasks" : "task";
  const headingText = `${taskList.length} ${tasksNoun} remaining`;

  const listHeadingRef = useRef(null);
  const prevTaskLength = usePrevious(tasks.length);

  useEffect(() => {
    if (tasks.length < prevTaskLength) {
      listHeadingRef.current.focus();
    }
  }, [tasks.length, prevTaskLength]);

  return (
    <div className="todoapp stack-large">
      <h1>Why not Today?</h1>
      <div className="info-row">
        <HolidayList semesterEnd={SEMESTER.end} />
        <SemesterProgress semesterStart={SEMESTER.start} semesterEnd={SEMESTER.end} />
      </div>
      <Form addTask={addTask} />
      <SearchBar query={searchQuery} onSearch={setSearchQuery} />
      <div className="filters btn-group stack-exception">{filterList}</div>
      <div className="filters btn-group stack-exception">
        <button
          type="button"
          className="btn toggle-btn"
          aria-pressed={sortByDeadline}
          onClick={() => setSortByDeadline(!sortByDeadline)}
        >
          D-day
        </button>

        {CATEGORY_NAMES.filter((name) => name !== "All").map((name) => (
          <button
            type="button"
            className="btn toggle-btn"
            key={name}
            aria-pressed={category === name}
            onClick={() => setCategory(category === name ? "All" : name)}
          >
            {name}
          </button>
        ))}
      </div>
      <h2 id="list-heading" tabIndex="-1" ref={listHeadingRef}>
        {headingText}
      </h2>
      <ul
        aria-labelledby="list-heading"
        className="todo-list stack-large stack-exception"
        role="list"
      >
        {taskList}
      </ul>
    </div>
  );
}

export default App;