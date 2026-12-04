import { useState } from "react";

function Form(props) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('');

  // NOTE: As written, this function has a bug: it doesn't prevent the user
  // from submitting an empty form. This is left as an exercise for developers
  // working through MDN's React tutorial.
  function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === "") {
      alert("일정 제목을 입력해주세요.");
      return;
    }

    props.addTask({
      name: name,
      date: date,
      category: category
    });

    setName("");
    setDate("");
    setCategory("");
  }

  function handleChange(event) {
    setName(event.target.value);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="label-wrapper">
        <label htmlFor="new-todo-input" className="label__lg">
          일정을 추가하세요.
        </label>
      </h2>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="new-todo-input">제목</label>
          <input
            type="text"
            id="new-todo-input"
            className="input input__lg"
            placeholder="예: OSS 과제 제출"
            value={name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="todo-date">마감일</label>
          <input
            type="date"
            id="todo-date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="todo-category">카테고리</label>
        <select
          id="todo-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="" disabled>카테고리를 선택하세요</option>
          <option value="시험">시험</option>
          <option value="퀴즈">퀴즈</option>
          <option value="과제">과제</option>
          <option value="팀플">팀플</option>
          <option value="발표">발표</option>
          <option value="기타">기타</option>
        </select>
      </div>

      <button type="submit" className="btn btn__primary btn__lg">
        Add
      </button>
    </form>
  );
}

export default Form;
