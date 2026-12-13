import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ProgressBar from './components/ProgressBar';
import Calendar from './components/Calendar';
import TimeSlots from './components/TimeSlots';
import BottomBar from './components/BottomBar';

function App() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedTime, setSelectedTime] = useState(null);

  const handleDayClick = (date) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  return (
    <>
      <Header />
      <main className="main">
        <ProgressBar />
        <section className="booking">
          <h1 className="title">КОГДА ВАМ УДОБНО?</h1>
          <div className="content">
            <Calendar
              currentMonth={currentMonth}
              currentYear={currentYear}
              selectedDate={selectedDate}
              onDayClick={handleDayClick}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
            />
            <TimeSlots
              selectedTime={selectedTime}
              onTimeSelect={setSelectedTime}
            />
          </div>
          <BottomBar
            selectedDate={selectedDate}
            selectedTime={selectedTime}
          />
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;