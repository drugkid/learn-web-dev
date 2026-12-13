const TimeSlots = ({ selectedTime, onTimeSelect }) => {
  const slots = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

  return (
    <div className="time">
      <h2>Доступное время</h2>
      <div className="time-grid">
        {slots.map(slot => {
          const isBooked = slot === '11:00' || slot === '13:00';
          const isSelected = selectedTime === slot;

          return (
            <button
              key={slot}
              className={`slot ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
              onClick={() => !isBooked && onTimeSelect(slot)}
            >
              {slot}
              {isBooked && <span>Занято</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TimeSlots;