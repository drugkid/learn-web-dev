document.addEventListener('DOMContentLoaded', () => {
    const MONTHS_NOMINATIVE = [
        'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
        'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
    ];
    const MONTHS_GENITIVE = [
        'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
        'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
    ];
    const DAYS_OF_WEEK = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    const DAYS_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let state = {
        currentMonth: today.getMonth(),
        currentYear: today.getFullYear(),
        selectedDate: today,
        selectedTime: null
    };

    const calendarGrid = document.getElementById('calendarGrid');
    const timeGrid = document.getElementById('timeGrid');
    const currentMonthYear = document.getElementById('currentMonthYear');
    const selectedTimeDisplay = document.getElementById('selectedTimeDisplay');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');

    function renderCalendar() {
        currentMonthYear.textContent = `${MONTHS_NOMINATIVE[state.currentMonth]} ${state.currentYear}`;
        calendarGrid.innerHTML = '';

        DAYS_SHORT.forEach(day => {
            const el = document.createElement('div');
            el.className = 'weekday';
            el.textContent = day;
            calendarGrid.appendChild(el);
        });

        let firstDay = new Date(state.currentYear, state.currentMonth, 1).getDay();
        if (firstDay === 0) firstDay = 7;

        const daysInMonth = new Date(state.currentYear, state.currentMonth + 1, 0).getDate();

        for (let i = 1; i < firstDay; i++) {
            const el = document.createElement('div');
            calendarGrid.appendChild(el);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const el = document.createElement('div');
            el.className = 'day';
            el.textContent = day;

            const cellDate = new Date(state.currentYear, state.currentMonth, day);
            cellDate.setHours(0, 0, 0, 0);

            if (cellDate < today) {
                el.classList.add('muted');
            } else {
                if (cellDate.getTime() === state.selectedDate.getTime()) {
                    el.classList.add('selected');
                }

                el.addEventListener('click', () => {
                    state.selectedDate = cellDate;
                    state.selectedTime = null;
                    renderCalendar();
                    renderTimeSlots();
                    updateBottomBar();
                });
            }

            calendarGrid.appendChild(el);
        }
    }

    function renderTimeSlots() {
        timeGrid.innerHTML = '';
        const slots = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
        
        slots.forEach(slot => {
            const btn = document.createElement('button');
            btn.className = 'slot';
            
            const isBooked = (slot === '11:00' || slot === '13:00');
            
            if (isBooked) {
                btn.classList.add('booked');
                btn.innerHTML = `${slot}<span>Занято</span>`;
            } else {
                btn.textContent = slot;
                if (state.selectedTime === slot) {
                    btn.classList.add('selected');
                }

                btn.addEventListener('click', () => {
                    state.selectedTime = slot;
                    renderTimeSlots();
                    updateBottomBar();
                });
            }
            timeGrid.appendChild(btn);
        });
    }

    function updateBottomBar() {
        if (state.selectedTime) {
            const d = state.selectedDate;
            const dayOfWeek = DAYS_OF_WEEK[d.getDay()];
            const day = d.getDate();
            const month = MONTHS_GENITIVE[d.getMonth()];
            const year = d.getFullYear();
            
            selectedTimeDisplay.textContent = `${dayOfWeek}, ${day} ${month} ${year} • ${state.selectedTime}`;
        } else {
            selectedTimeDisplay.textContent = 'ВЫБРАННОЕ ВРЕМЯ';
        }
    }

    prevMonthBtn.addEventListener('click', () => {
        state.currentMonth--;
        if (state.currentMonth < 0) {
            state.currentMonth = 11;
            state.currentYear--;
        }
        renderCalendar();
    });

    nextMonthBtn.addEventListener('click', () => {
        state.currentMonth++;
        if (state.currentMonth > 11) {
            state.currentMonth = 0;
            state.currentYear++;
        }
        renderCalendar();
    });

    renderCalendar();
    renderTimeSlots();
    updateBottomBar();
});