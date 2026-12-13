import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ProgressBar from './components/ProgressBar';
import Calendar from './components/Calendar';
import TimeSlots from './components/TimeSlots';
import BottomBar from './components/BottomBar';
import { fetchToday, fetchSlots } from './api';

function App() {
  const [today, setToday] = useState(null);
  const [loadingToday, setLoadingToday] = useState(true);
  const [errorToday, setErrorToday] = useState(null);

  const [currentMonth, setCurrentMonth] = useState(null);
  const [currentYear, setCurrentYear] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [errorSlots, setErrorSlots] = useState(null);

  useEffect(() => {
    async function loadToday() {
      try {
        setLoadingToday(true);
        setErrorToday(null);
        const data = await fetchToday();
        setToday(data);
        setCurrentMonth(data.month);
        setCurrentYear(data.year);
        const initialDate = new Date(data.year, data.month, data.day);
        initialDate.setHours(0, 0, 0, 0);
        setSelectedDate(initialDate);
      } catch (err) {
        setErrorToday(err.message);
      } finally {
        setLoadingToday(false);
      }
    }
    loadToday();
  }, []);

  useEffect(() => {
    if (!selectedDate) return;

    let isCancelled = false;

    async function loadSlots() {
      try {
        setLoadingSlots(true);
        setErrorSlots(null);
        const dateData = {
          day: selectedDate.getDate(),
          month: selectedDate.getMonth(),
          year: selectedDate.getFullYear()
        };
        const data = await fetchSlots(dateData);
        
        if (!isCancelled) {
          setSlots(data.slots);
        }
      } catch (err) {
        if (!isCancelled) {
          setErrorSlots(err.message);
        }
      } finally {
        if (!isCancelled) {
          setLoadingSlots(false);
        }
      }
    }

    loadSlots();

    return () => {
      isCancelled = true;
    };
  }, [selectedDate]);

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

  if (loadingToday) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', fontWeight: 'bold' }}>
        Загрузка...
      </div>
    );
  }

  if (errorToday) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: 'red', fontSize: '20px' }}>
        Ошибка загрузки данных: {errorToday}
      </div>
    );
  }

  return (
    <>
      <Header />
      <main className="main">
        <ProgressBar />
        <section className="booking">
          <h1 className="title">КОГДА ВАМ УДОБНО?</h1>
          <div className="content">
            <Calendar
              today={today}
              currentMonth={currentMonth}
              currentYear={currentYear}
              selectedDate={selectedDate}
              onDayClick={handleDayClick}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
            />
            <TimeSlots
              slots={slots}
              loading={loadingSlots}
              error={errorSlots}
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