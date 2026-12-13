import { MONTHS_NOMINATIVE, DAYS_SHORT } from '../utils/dateUtils';

const Calendar = ({ today, currentMonth, currentYear, selectedDate, onDayClick, onPrevMonth, onNextMonth }) => {
  const todayDate = new Date(today.year, today.month, today.day);
  todayDate.setHours(0, 0, 0, 0);

  let firstDay = new Date(currentYear, currentMonth, 1).getDay();
  if (firstDay === 0) firstDay = 7;

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const days = [];

  for (let i = 1; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  return (
    <div className="calendar">
      <div className="cal-header">
        <h2>{MONTHS_NOMINATIVE[currentMonth]} {currentYear}</h2>
        <div className="arrows">
          <button className="arrow" onClick={onPrevMonth}>&lt;</button>
          <button className="arrow" onClick={onNextMonth}>&gt;</button>
        </div>
      </div>
      <div className="cal-grid">
        {DAYS_SHORT.map(day => (
          <div key={day} className="weekday">{day}</div>
        ))}
        {days.map((day, index) => {
          if (day === null) return <div key={`empty-${index}`}></div>;

          const cellDate = new Date(currentYear, currentMonth, day);
          cellDate.setHours(0, 0, 0, 0);

          const isPast = cellDate < todayDate;
          const isSelected = selectedDate && cellDate.getTime() === selectedDate.getTime();

          return (
            <div
              key={`day-${index}`}
              className={`day ${isPast ? 'muted' : ''} ${isSelected ? 'selected' : ''}`}
              onClick={() => !isPast && onDayClick(cellDate)}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;