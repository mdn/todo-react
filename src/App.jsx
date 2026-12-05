import useHolidays from "./hooks/useHolidays";
import TaskCalendar from "./components/TaskCalendar";
import { useState, useRef, useEffect } from "react";
import Form from "./components/Form";
import FilterButton from "./components/FilterButton";
import Todo from "./components/Todo";
import SearchBar from "./components/SearchBar";
import HolidayList from "./components/HolidayList";
import SemesterProgress from "./components/SemesterProgress";

const API_URL = "https://6b12a9b0346a7b14ea7549cd.mockapi.io/studyPlanner";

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
  const { holidays } = useHolidays();
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sortByDeadline, setSortByDeadline] = useState(false);

   // GET : 할 일 데이터 가져오기
  async function loadTasks() {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      setTasks(data);
    } catch (error) {
      alert("할 일 데이터를 가져오는데 실패했습니다.");
      console.log(error);
    }
  }

  // 처음 화면이 열릴 때 데이터 불러오기
  useEffect(() => {
    loadTasks();
  }, []);

  // POST : 할 일 추가
  async function addTask(taskData) {
    try {
      const newTask = {
        ...taskData,
        completed: false,
      };

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTask),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      await loadTasks();
    } catch (error) {
      alert("할 일 추가에 실패했습니다.");
      console.log(error);
    }
  }

  // PUT : 할 일 수정
  async function editTask(id, taskData) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      await loadTasks();
    } catch (error) {
      alert("할 일 수정에 실패했습니다.");
      console.log(error);
    }
  }

  // DELETE : 할 일 삭제
  async function deleteTask(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      await loadTasks();
    } catch (error) {
      alert("할 일 삭제에 실패했습니다.");
      console.log(error);
    }
  }

    // PUT : 완료 상태 변경
  async function toggleTaskCompleted(id) {
    try {
      const task = tasks.find((task) => task.id === id);

      if (!task) return;

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...task,
          completed: !task.completed,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      await loadTasks();
    } catch (error) {
      alert("완료 상태 변경에 실패했습니다.");
      console.log(error);
    }
  }

  const keyword = searchQuery.trim().toLowerCase();

  const calendarTasks = tasks
    .filter(FILTER_MAP[filter])
    .filter((task) => category === "All" || task.category === category)
    .filter((task) => task.name.toLowerCase().includes(keyword));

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
      <TaskCalendar tasks={calendarTasks} holidays={holidays} />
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