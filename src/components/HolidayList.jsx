import useHolidays, { toDate, getDDay } from "../hooks/useHolidays";

function HolidayList({ semesterEnd }) {
  const { holidays, loading, error, retry } = useHolidays();
  const end = toDate(semesterEnd);
  const md = (d) => `${d.getMonth() + 1}/${d.getDate()}`;

  return (
    <section className="info-card">
      <h2>다가오는 공휴일</h2>
      {loading && <p>공휴일 불러오는 중…</p>}
      {error && (
        <p role="alert">{error} <button type="button" className="btn" onClick={retry}>다시 시도</button></p>
      )}
      {!loading && !error && (
        <ul>
          {holidays.slice(0, 3).map((h) => (
            <li key={h.date.toISOString()}>
              <span>{md(h.date)} {h.name}</span>
              <strong>{h.dDay === 0 ? "D-Day" : `D-${h.dDay}`}</strong>
            </li>
          ))}
        </ul>
      )}
      <p className="semester-end">
        <span>{md(end)} 종강</span>
        <strong>{getDDay(end) > 0 ? `D-${getDDay(end)}` : "종강!"}</strong>
      </p>
    </section>
  );
}
export default HolidayList;