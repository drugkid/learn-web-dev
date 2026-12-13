import { MONTHS_GENITIVE, DAYS_OF_WEEK } from '../utils/dateUtils';

const BottomBar = ({ selectedDate, selectedTime }) => {
  let text = 'ВЫБРАННОЕ ВРЕМЯ';

  if (selectedDate && selectedTime) {
    const dayOfWeek = DAYS_OF_WEEK[selectedDate.getDay()];
    const day = selectedDate.getDate();
    const month = MONTHS_GENITIVE[selectedDate.getMonth()];
    const year = selectedDate.getFullYear();
    
    text = `${dayOfWeek}, ${day} ${month} ${year} • ${selectedTime}`;
  }

  return (
    <div className="bottom">
      <div className="selected">
        <span>{text}</span>
      </div>
      <button className="btn-submit">ПРОДОЛЖИТЬ</button>
    </div>
  );
};

export default BottomBar;