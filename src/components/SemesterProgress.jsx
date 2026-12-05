import { toDate, getDDay } from "../hooks/useHolidays";

function SemesterProgress({ semesterStart, semesterEnd }) {
  const start = toDate(semesterStart);
  const end = toDate(semesterEnd);
  const total = Math.round((end - start) / 86400000);
  const passed = Math.min(Math.max(-getDDay(start), 0), total);
  const percent = Math.round((passed / total) * 100);

  return (
    <section className="info-card">
      <h2>종강까지</h2>
      <p className="percent">{percent}%</p>
      <div className="progress" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-bar" style={{ width: `${percent}%` }} />
      </div>
      <p>지난 날 {passed}일 · 남은 날 {total - passed}일</p>
    </section>
  );
}
export default SemesterProgress;