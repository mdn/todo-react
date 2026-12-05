import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import koLocale from "@fullcalendar/core/locales/ko";

const CATEGORY_COLORS = {
  시험: "#7c3aed",
  퀴즈: "#db2777",
  과제: "#2563eb",
  팀플: "#059669",
  발표: "#d97706",
  기타: "#0891b2",
};

function getColor(task) {
  if (task.completed) return "#b0b0b0";
  return CATEGORY_COLORS[task.category] || "#4d4d4d";
}

function TaskCalendar({ tasks, holidays = [] }) {
  const taskEvents = tasks
    .filter((task) => task.date)
    .map((task) => ({
      id: task.id,
      title: task.category ? `[${task.category}] ${task.name}` : task.name,
      start: task.date,
      allDay: true,
      color: getColor(task),
      classNames: task.completed ? ["event-done"] : [],
    }));

  const holidayEvents = holidays.map((h) => ({
    title: h.name,
    start: h.date,
    allDay: true,
    display: "background",
    color: "#dc9898",
  }));

  function handleEventClick(info) {
    document
      .getElementById(info.event.id)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <section className="calendar-card">
      <h2>마감 달력</h2>
      
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        locale={koLocale}
        height="auto"
        events={[...taskEvents, ...holidayEvents]}
        dayMaxEvents={2}
        headerToolbar={{ left: "prev", center: "title", right: "today next" }}
        eventClick={handleEventClick}
      />
    </section>
  );
}

export default TaskCalendar;