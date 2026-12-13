const TimeSlots = ({ slots, loading, error, selectedTime, onTimeSelect }) => {
  return (
    <div className="time">
      <h2>Доступное время</h2>
      
      {loading && (
        <div style={{ marginTop: '20px', color: '#666' }}>
          Загрузка слотов...
        </div>
      )}

      {error && (
        <div style={{ marginTop: '20px', color: 'red' }}>
          Ошибка: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="time-grid">
          {slots.map((slot) => {
            const isBooked = !slot.available;
            const isSelected = selectedTime === slot.time;

            return (
              <button
                key={slot.time}
                className={`slot ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
                onClick={() => !isBooked && onTimeSelect(slot.time)}
              >
                {slot.time}
                {isBooked && <span>Занято</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TimeSlots;