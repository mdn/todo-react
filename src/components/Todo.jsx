import { useEffect, useRef, useState } from "react";

function usePrevious(value) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

function Todo(props) {
  const [isEditing, setEditing] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newCategory, setNewCategory] = useState("");

  const editFieldRef = useRef(null);
  const editButtonRef = useRef(null);

  const wasEditing = usePrevious(isEditing);

  function handleChange(event) {
    setNewName(event.target.value);
  }

  // NOTE: As written, this function has a bug: it doesn't prevent the user
  // from submitting an empty form. This is left as an exercise for developers
  // working through MDN's React tutorial.
  function handleSubmit(event) {
    event.preventDefault();

    if (newName.trim() === "") {
      alert("일정 제목을 입력해주세요.");
      return;
    }

    props.editTask(props.id, {
      name: newName,
      date: newDate,
      category: newCategory
    });

    setNewName("");
    setNewDate("");
    setNewCategory("");
    setEditing(false);
  }

  const editingTemplate = (
    <form className="stack-small" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="todo-label" htmlFor={props.id}>
          Modified for {props.name}
        </label>
        <input
          id={props.id}
          className="todo-text"
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          ref={editFieldRef}
        />
      </div>

      <div className="form-group">
        <label htmlFor={`edit-date-${props.id}`}>마감일</label>
        <input
          id={`edit-date-${props.id}`}
          type="date"
          value={newDate}
          onChange={(e) => setNewDate(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor={`edit-category-${props.id}`}>카테고리</label>
        <select
          id={`edit-category-${props.id}`}
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        >
          <option value="">카테고리 선택</option>
          <option value="시험">시험</option>
          <option value="퀴즈">퀴즈</option>
          <option value="과제">과제</option>
          <option value="팀플">팀플</option>
          <option value="발표">발표</option>
          <option value="기타">기타</option>
        </select>
      </div>

      <div className="btn-group">
        <button
          type="button"
          className="btn todo-cancel"
          onClick={() => setEditing(false)}>
          Cancel
        </button>
        <button type="submit" className="btn btn__primary todo-edit">
          Save
        </button>
      </div>
    </form>
  );

  const viewTemplate = (
    <div className="todo-row">
      <div className="c-cb">
        <input
          id={props.id}
          type="checkbox"
          defaultChecked={props.completed}
          onChange={() => props.toggleTaskCompleted(props.id)}
        />

        <label className="todo-label" htmlFor={props.id}>
          <span className="todo-category">{props.category}</span>
          <span className="todo-name">{props.name}</span>
          <span className="todo-date">
            마감일: {props.date}
          </span>
        </label>
      </div>

      <div className="btn-group">
        <button
          type="button"
          className="btn"
          onClick={() => {
            setNewName(props.name);
            setNewDate(props.date || "");
            setNewCategory(props.category || "");
            setEditing(true);
          }}
          ref={editButtonRef}>
          Edit <span className="visually-hidden">{props.name}</span>
        </button>
        <button
          type="button"
          className="btn btn__danger"
          onClick={() => props.deleteTask(props.id)}>
          Delete <span className="visually-hidden">{props.name}</span>
        </button>
      </div>
    </div>
  );

  useEffect(() => {
    if (!wasEditing && isEditing) {
      editFieldRef.current.focus();
    } else if (wasEditing && !isEditing) {
      editButtonRef.current.focus();
    }
  }, [wasEditing, isEditing]);

  return <li className="todo">{isEditing ? editingTemplate : viewTemplate}</li>;
}

export default Todo;
