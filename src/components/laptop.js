import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
export default function LaptopMenu({ isOpen, onClose }) {
    const [tab, setTab] = useState('calendario');
    const [currentMonth, setCurrentMonth] = useState(new Date(2026, 2, 1));
    const [selectedDate, setSelectedDate] = useState('2026-03-13');
    const [taskText, setTaskText] = useState('');
    const [taskDate, setTaskDate] = useState('2026-03-13');
    const [taskTime, setTaskTime] = useState('08:00');
    const [taskType, setTaskType] = useState('tarea');
    const [alarmTitle, setAlarmTitle] = useState('');
    const [alarmDate, setAlarmDate] = useState('2026-03-13');
    const [alarmTime, setAlarmTime] = useState('09:00');
    const [classSubject, setClassSubject] = useState('');
    const [classDay, setClassDay] = useState('Lunes');
    const [classStart, setClassStart] = useState('08:00');
    const [classEnd, setClassEnd] = useState('10:00');
    const [classRoom, setClassRoom] = useState('');
    const [classColor, setClassColor] = useState('class-matcha');
    const [notes, setNotes] = useState('Notas del día:\n- Revisar calendario\n- Probar alarmas\n- Organizar horario semanal');
    const [tasks, setTasks] = useState([
        {
            id: 1,
            text: 'Terminar avance del proyecto',
            done: false,
            date: '2026-03-13',
            time: '08:00',
            type: 'tarea',
        },
        {
            id: 2,
            text: 'Preparar exposición',
            done: true,
            date: '2026-03-13',
            time: '10:30',
            type: 'entrega',
        },
        {
            id: 3,
            text: 'Revisar la interfaz',
            done: false,
            date: '2026-03-14',
            time: '16:00',
            type: 'recordatorio',
        },
    ]);
    const [alarms, setAlarms] = useState([
        {
            id: 101,
            title: 'Clase en 15 min',
            date: '2026-03-13',
            time: '07:45',
            active: true,
        },
        {
            id: 102,
            title: 'Break terminado',
            date: '2026-03-13',
            time: '18:00',
            active: false,
        },
    ]);
    const [classes, setClasses] = useState([
        {
            id: 201,
            subject: 'Programación',
            dayName: 'Lunes',
            start: '08:00',
            end: '10:00',
            room: 'Aula 4',
            color: 'class-blue',
        },
        {
            id: 202,
            subject: 'Base de Datos',
            dayName: 'Martes',
            start: '14:00',
            end: '16:00',
            room: 'Laboratorio 2',
            color: 'class-strawberry',
        },
        {
            id: 203,
            subject: 'Marketing',
            dayName: 'Miércoles',
            start: '09:00',
            end: '11:00',
            room: 'Bloque B',
            color: 'class-matcha',
        },
        {
            id: 204,
            subject: 'Streaming',
            dayName: 'Jueves',
            start: '18:00',
            end: '20:00',
            room: 'Sala Multimedia',
            color: 'class-rose',
        },
    ]);
    const monthNames = [
        'Enero',
        'Febrero',
        'Marzo',
        'Abril',
        'Mayo',
        'Junio',
        'Julio',
        'Agosto',
        'Septiembre',
        'Octubre',
        'Noviembre',
        'Diciembre',
    ];
    const weekDays = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    const colorOptions = [
        { value: 'class-matcha', label: 'Matcha' },
        { value: 'class-strawberry', label: 'Strawberry' },
        { value: 'class-cream', label: 'Cream' },
        { value: 'class-butter', label: 'Butter' },
        { value: 'class-rose', label: 'Rose' },
        { value: 'class-lavender', label: 'Lavender' },
        { value: 'class-blue', label: 'Blue' },
    ];
    const toDateKey = (date) => {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    };
    const formatShortDate = (dateString) => {
        const [year, month, day] = dateString.split('-');
        return `${day}/${month}/${year}`;
    };
    const getDayNameFromDateString = (dateString) => {
        const [year, month, day] = dateString.split('-').map(Number);
        const date = new Date(year, month - 1, day);
        const jsDay = date.getDay();
        const map = {
            0: 'Domingo',
            1: 'Lunes',
            2: 'Martes',
            3: 'Miércoles',
            4: 'Jueves',
            5: 'Viernes',
            6: 'Sábado',
        };
        return map[jsDay];
    };
    const getTypeLabel = (type) => {
        if (type === 'clase')
            return 'Clase';
        if (type === 'entrega')
            return 'Entrega';
        if (type === 'recordatorio')
            return 'Recordatorio';
        return 'Tarea';
    };
    const getTypeClass = (type) => {
        if (type === 'clase')
            return 'event-class';
        if (type === 'entrega')
            return 'event-delivery';
        if (type === 'recordatorio')
            return 'event-reminder';
        return 'event-task';
    };
    const getSortedClassesByDay = (day) => {
        return classes
            .filter((item) => item.dayName === day)
            .sort((a, b) => a.start.localeCompare(b.start));
    };
    const addTask = () => {
        const cleanText = taskText.trim();
        if (!cleanText)
            return;
        const newTask = {
            id: Date.now(),
            text: cleanText,
            done: false,
            date: taskDate || selectedDate,
            time: taskTime,
            type: taskType,
        };
        setTasks((prev) => [newTask, ...prev]);
        setTaskText('');
    };
    const toggleTask = (id) => {
        setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
    };
    const deleteTask = (id) => {
        setTasks((prev) => prev.filter((task) => task.id !== id));
    };
    const addAlarm = () => {
        const cleanTitle = alarmTitle.trim();
        if (!cleanTitle)
            return;
        const newAlarm = {
            id: Date.now(),
            title: cleanTitle,
            date: alarmDate,
            time: alarmTime,
            active: true,
        };
        setAlarms((prev) => [newAlarm, ...prev]);
        setAlarmTitle('');
    };
    const toggleAlarm = (id) => {
        setAlarms((prev) => prev.map((alarm) => (alarm.id === id ? { ...alarm, active: !alarm.active } : alarm)));
    };
    const deleteAlarm = (id) => {
        setAlarms((prev) => prev.filter((alarm) => alarm.id !== id));
    };
    const addClass = () => {
        const cleanSubject = classSubject.trim();
        if (!cleanSubject)
            return;
        const newClass = {
            id: Date.now(),
            subject: cleanSubject,
            dayName: classDay,
            start: classStart,
            end: classEnd,
            room: classRoom,
            color: classColor,
        };
        setClasses((prev) => [...prev, newClass].sort((a, b) => {
            if (a.dayName === b.dayName)
                return a.start.localeCompare(b.start);
            return weekDays.indexOf(a.dayName) - weekDays.indexOf(b.dayName);
        }));
        setClassSubject('');
        setClassRoom('');
        setClassStart('08:00');
        setClassEnd('10:00');
        setClassColor('class-matcha');
    };
    const deleteClass = (id) => {
        setClasses((prev) => prev.filter((item) => item.id !== id));
    };
    const changeMonth = (direction) => {
        setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + direction, 1));
    };
    const calendarDays = useMemo(() => {
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();
        const firstDayOfMonth = new Date(year, month, 1);
        const lastDayOfMonth = new Date(year, month + 1, 0);
        let firstWeekDay = firstDayOfMonth.getDay();
        firstWeekDay = firstWeekDay === 0 ? 6 : firstWeekDay - 1;
        const totalCells = 42;
        const days = [];
        for (let i = 0; i < totalCells; i++) {
            const dayNumber = i - firstWeekDay + 1;
            const cellDate = new Date(year, month, dayNumber);
            const dateKey = toDateKey(cellDate);
            days.push({
                date: cellDate,
                dateKey,
                dayNumber: cellDate.getDate(),
                isCurrentMonth: cellDate.getMonth() === month,
            });
        }
        return days;
    }, [currentMonth]);
    const tasksForSelectedDay = tasks.filter((task) => task.date === selectedDate);
    const alarmsForSelectedDay = alarms.filter((alarm) => alarm.date === selectedDate);
    const classesForSelectedDay = classes
        .filter((item) => item.dayName === getDayNameFromDateString(selectedDate))
        .sort((a, b) => a.start.localeCompare(b.start));
    const eventsForCalendarDay = (dateKey) => {
        const dayTasks = tasks.filter((task) => task.date === dateKey);
        const dayAlarms = alarms.filter((alarm) => alarm.date === dateKey);
        const dayClasses = classes
            .filter((item) => item.dayName === getDayNameFromDateString(dateKey))
            .sort((a, b) => a.start.localeCompare(b.start));
        return { dayTasks, dayAlarms, dayClasses };
    };
    if (!isOpen)
        return null;
    return (_jsx("div", { className: "widget-overlay", children: _jsxs("div", { className: "widget-box laptop-box giant-laptop-box", children: [_jsxs("div", { className: "widget-header", children: [_jsxs("div", { children: [_jsx("p", { className: "widget-tag", children: "Zona de productividad" }), _jsx("h2", { className: "widget-title", children: "\uD83D\uDCBB ESPACIO DE TRABAJO" })] }), _jsx("button", { className: "close-x", onClick: onClose, children: "\u2715" })] }), _jsxs("div", { className: "laptop-tabs colorful-tabs", children: [_jsx("button", { className: `tab-button ${tab === 'lista' ? 'active-tab' : ''}`, onClick: () => setTab('lista'), children: "\u2705 Lista" }), _jsx("button", { className: `tab-button ${tab === 'calendario' ? 'active-tab' : ''}`, onClick: () => setTab('calendario'), children: "\uD83D\uDCC5 Calendario" }), _jsx("button", { className: `tab-button ${tab === 'alarmas' ? 'active-tab' : ''}`, onClick: () => setTab('alarmas'), children: "\u23F0 Alarmas" }), _jsx("button", { className: `tab-button ${tab === 'horario' ? 'active-tab' : ''}`, onClick: () => setTab('horario'), children: "\uD83C\uDF93 Horario" }), _jsx("button", { className: `tab-button ${tab === 'notas' ? 'active-tab' : ''}`, onClick: () => setTab('notas'), children: "\uD83D\uDCD2 Notas" })] }), _jsxs("div", { className: "laptop-content", children: [tab === 'lista' && (_jsxs("div", { className: "task-layout", children: [_jsxs("div", { className: "task-note-card pretty-card", children: [_jsx("h3", { className: "section-title", children: "Mis tareas" }), _jsxs("div", { className: "task-input-group better-grid", children: [_jsx("input", { type: "text", placeholder: "Escribe una tarea...", value: taskText, onChange: (e) => setTaskText(e.target.value), className: "task-input" }), _jsx("input", { type: "date", value: taskDate, onChange: (e) => setTaskDate(e.target.value), className: "task-date-input" }), _jsx("input", { type: "time", value: taskTime, onChange: (e) => setTaskTime(e.target.value), className: "task-date-input" }), _jsxs("select", { value: taskType, onChange: (e) => setTaskType(e.target.value), className: "task-date-input", children: [_jsx("option", { value: "tarea", children: "Tarea" }), _jsx("option", { value: "clase", children: "Clase" }), _jsx("option", { value: "entrega", children: "Entrega" }), _jsx("option", { value: "recordatorio", children: "Recordatorio" })] }), _jsx("button", { className: "pixel-button", onClick: addTask, children: "Agregar" })] }), _jsx("div", { className: "task-list-board colorful-board", children: tasks.length === 0 ? (_jsx("p", { className: "empty-text", children: "No hay tareas todav\u00EDa." })) : (tasks.map((task) => (_jsxs("div", { className: "task-row-card prettier-row", children: [_jsxs("label", { className: "task-check-line", children: [_jsx("input", { type: "checkbox", checked: task.done, onChange: () => toggleTask(task.id) }), _jsxs("div", { children: [_jsx("span", { className: `main-strong-text ${task.done ? 'task-done' : ''}`, children: task.text }), _jsxs("div", { className: "task-row-extra", children: [_jsx("span", { className: `event-pill ${getTypeClass(task.type)}`, children: getTypeLabel(task.type) }), _jsxs("span", { className: "task-date-badge", children: [formatShortDate(task.date), " \u00B7 ", task.time] })] })] })] }), _jsx("div", { className: "task-meta", children: _jsx("button", { className: "task-delete-button", onClick: () => deleteTask(task.id), children: "\u2715" }) })] }, task.id)))) })] }), _jsxs("div", { className: "task-side-info", children: [_jsxs("div", { className: "mini-info-card soft-pink", children: [_jsx("h4", { children: "COLORES" }), _jsx("p", { children: "Clasifica tareas, entregas y recordatorios." })] }), _jsxs("div", { className: "mini-info-card soft-green", children: [_jsx("h4", { children: "CHECK" }), _jsx("p", { children: "Marca tus tareas completadas para ver tu avance." })] }), _jsxs("div", { className: "mini-info-card soft-blue", children: [_jsx("h4", { children: "ENLACE" }), _jsx("p", { children: "Todo se conecta con calendario, horario y alarmas." })] })] })] })), tab === 'calendario' && (_jsxs("div", { className: "calendar-page colorful-calendar-page", children: [_jsxs("div", { className: "calendar-topbar", children: [_jsxs("div", { children: [_jsx("p", { className: "calendar-mini-label", children: "Plan mensual" }), _jsxs("h3", { className: "calendar-main-title", children: [monthNames[currentMonth.getMonth()], " ", currentMonth.getFullYear()] }), _jsx("span", { className: "calendar-subtitle", children: "Tareas, clases y recordatorios organizados por d\u00EDa" })] }), _jsxs("div", { className: "calendar-top-actions", children: [_jsx("button", { className: "mini-top-btn", onClick: () => changeMonth(-1), children: "\u2190 Mes anterior" }), _jsx("button", { className: "mini-top-btn", onClick: () => changeMonth(1), children: "Mes siguiente \u2192" })] })] }), _jsxs("div", { className: "calendar-header-box colorful-header-box", children: [_jsxs("div", { children: [_jsx("p", { className: "calendar-mini-label", children: "D\u00EDa seleccionado" }), _jsx("h3", { children: selectedDate })] }), _jsx("div", { className: "selected-date-pill", children: getDayNameFromDateString(selectedDate) })] }), _jsxs("div", { className: "calendar-main-grid wide-calendar-grid", children: [_jsxs("div", { className: "calendar-month-board", children: [_jsx("div", { className: "calendar-week-header", children: weekDays.map((day) => (_jsx("div", { className: "weekday-label", children: day }, day))) }), _jsx("div", { className: "calendar-month-grid", children: calendarDays.map((dayItem) => {
                                                        const { dayTasks, dayAlarms, dayClasses } = eventsForCalendarDay(dayItem.dateKey);
                                                        const isActive = selectedDate === dayItem.dateKey;
                                                        return (_jsxs("button", { className: `month-day-cell ${dayItem.isCurrentMonth ? 'current-month-day' : 'other-month-day'} ${isActive ? 'selected-month-day' : ''}`, onClick: () => setSelectedDate(dayItem.dateKey), children: [_jsx("div", { className: "month-day-number", children: dayItem.dayNumber }), _jsxs("div", { className: "month-day-events", children: [dayClasses.slice(0, 2).map((item) => (_jsxs("div", { className: `mini-event-chip mini-class-chip ${item.color}`, children: [item.start, " ", item.subject] }, item.id))), dayTasks.slice(0, 2).map((task) => (_jsxs("div", { className: `mini-event-chip ${getTypeClass(task.type)}`, children: [task.time, " ", task.text] }, task.id))), dayAlarms.slice(0, 1).map((alarm) => (_jsxs("div", { className: "mini-event-chip alarm-mini-chip", children: ["\u23F0 ", alarm.time, " ", alarm.title] }, alarm.id)))] })] }, dayItem.dateKey));
                                                    }) })] }), _jsxs("div", { className: "calendar-detail-panel extra-pretty-panel", children: [_jsxs("h4", { className: "agenda-title", children: ["Agenda del ", selectedDate] }), _jsxs("div", { className: "day-section-block", children: [_jsx("h5", { children: "\uD83D\uDCDA Clases" }), classesForSelectedDay.length === 0 ? (_jsx("p", { className: "empty-text", children: "No hay clases para este d\u00EDa." })) : (_jsx("div", { className: "calendar-task-list", children: classesForSelectedDay.map((item) => (_jsx("div", { className: `calendar-event-card ${item.color}`, children: _jsxs("div", { children: [_jsx("strong", { children: item.subject }), _jsxs("p", { children: [item.start, " - ", item.end, item.room ? ` · ${item.room}` : ''] })] }) }, item.id))) }))] }), _jsxs("div", { className: "day-section-block", children: [_jsx("h5", { children: "\uD83D\uDCDD Tareas y eventos" }), tasksForSelectedDay.length === 0 ? (_jsx("p", { className: "empty-text", children: "No hay tareas para este d\u00EDa." })) : (_jsx("div", { className: "calendar-task-list", children: tasksForSelectedDay.map((task) => (_jsx("div", { className: `calendar-event-card ${getTypeClass(task.type)}`, children: _jsxs("div", { children: [_jsx("strong", { children: task.text }), _jsxs("p", { children: [task.time, " \u00B7 ", getTypeLabel(task.type), " \u00B7 ", task.done ? 'Hecho' : 'Pendiente'] })] }) }, task.id))) }))] }), _jsxs("div", { className: "day-section-block", children: [_jsx("h5", { children: "\u23F0 Alarmas" }), alarmsForSelectedDay.length === 0 ? (_jsx("p", { className: "empty-text", children: "No hay alarmas para este d\u00EDa." })) : (_jsx("div", { className: "calendar-task-list", children: alarmsForSelectedDay.map((alarm) => (_jsx("div", { className: `calendar-event-card ${alarm.active ? 'alarm-on-card' : 'alarm-off-card'}`, children: _jsxs("div", { children: [_jsx("strong", { children: alarm.title }), _jsxs("p", { children: [alarm.time, " \u00B7 ", alarm.active ? 'Activa' : 'Apagada'] })] }) }, alarm.id))) }))] })] })] })] })), tab === 'alarmas' && (_jsx("div", { className: "alarm-page", children: _jsxs("div", { className: "content-card pretty-card", children: [_jsx("h3", { className: "section-title", children: "Alarmas y recordatorios" }), _jsxs("div", { className: "task-input-group better-grid", children: [_jsx("input", { type: "text", placeholder: "Ej: Clase en 15 min", value: alarmTitle, onChange: (e) => setAlarmTitle(e.target.value), className: "task-input" }), _jsx("input", { type: "date", value: alarmDate, onChange: (e) => setAlarmDate(e.target.value), className: "task-date-input" }), _jsx("input", { type: "time", value: alarmTime, onChange: (e) => setAlarmTime(e.target.value), className: "task-date-input" }), _jsx("button", { className: "pixel-button", onClick: addAlarm, children: "Crear alarma" })] }), _jsx("div", { className: "alarm-list", children: alarms.length === 0 ? (_jsx("p", { className: "empty-text", children: "No tienes alarmas todav\u00EDa." })) : (alarms.map((alarm) => (_jsxs("div", { className: "alarm-row", children: [_jsxs("div", { children: [_jsx("strong", { className: "main-strong-text", children: alarm.title }), _jsxs("p", { children: [alarm.date, " \u00B7 ", alarm.time] })] }), _jsxs("div", { className: "alarm-actions", children: [_jsx("button", { className: `alarm-toggle ${alarm.active ? 'alarm-active' : 'alarm-inactive'}`, onClick: () => toggleAlarm(alarm.id), children: alarm.active ? 'Activa' : 'Apagada' }), _jsx("button", { className: "task-delete-button", onClick: () => deleteAlarm(alarm.id), children: "\u2715" })] })] }, alarm.id)))) })] }) })), tab === 'horario' && (_jsxs("div", { className: "schedule-page compact-schedule-page", children: [_jsxs("div", { className: "schedule-intro", children: [_jsxs("div", { children: [_jsx("p", { className: "calendar-mini-label", children: "Planner semanal" }), _jsx("h3", { className: "schedule-main-title", children: "Horario de clases" }), _jsx("span", { className: "calendar-subtitle", children: "Se conecta autom\u00E1ticamente con el calendario" })] }), _jsxs("div", { className: "schedule-color-dots", children: [_jsx("span", { className: "mini-color-pill class-matcha", children: "Matcha" }), _jsx("span", { className: "mini-color-pill class-strawberry", children: "Strawberry" }), _jsx("span", { className: "mini-color-pill class-cream", children: "Cream" }), _jsx("span", { className: "mini-color-pill class-rose", children: "Rose" })] })] }), _jsxs("div", { className: "compact-schedule-top", children: [_jsx("div", { className: "schedule-form-box", children: _jsxs("div", { className: "compact-schedule-form", children: [_jsx("input", { type: "text", placeholder: "Materia", value: classSubject, onChange: (e) => setClassSubject(e.target.value), className: "task-input" }), _jsx("select", { value: classDay, onChange: (e) => setClassDay(e.target.value), className: "task-date-input", children: weekDays.map((day) => (_jsx("option", { value: day, children: day }, day))) }), _jsx("input", { type: "time", value: classStart, onChange: (e) => setClassStart(e.target.value), className: "task-date-input" }), _jsx("input", { type: "time", value: classEnd, onChange: (e) => setClassEnd(e.target.value), className: "task-date-input" }), _jsx("input", { type: "text", placeholder: "Aula / lugar", value: classRoom, onChange: (e) => setClassRoom(e.target.value), className: "task-input" }), _jsx("select", { value: classColor, onChange: (e) => setClassColor(e.target.value), className: "task-date-input", children: colorOptions.map((option) => (_jsx("option", { value: option.value, children: option.label }, option.value))) }), _jsx("button", { className: "pixel-button", onClick: addClass, children: "Agregar clase" })] }) }), _jsxs("div", { className: "schedule-preview-mini", children: [_jsx("p", { className: "schedule-preview-title", children: "Vista previa" }), _jsxs("div", { className: `schedule-preview-mini-card ${classColor}`, children: [_jsx("strong", { children: classSubject || 'Materia' }), _jsxs("span", { children: [classDay, " \u00B7 ", classStart, " - ", classEnd] }), _jsx("small", { children: classRoom || 'Aula / lugar' })] })] })] }), _jsx("div", { className: "compact-week-grid", children: weekDays.map((day) => {
                                        const dayClasses = getSortedClassesByDay(day);
                                        return (_jsxs("div", { className: "compact-day-column", children: [_jsxs("div", { className: "compact-day-header", children: [_jsx("h4", { children: day }), _jsx("span", { children: dayClasses.length })] }), _jsx("div", { className: "compact-day-list", children: dayClasses.length === 0 ? (_jsx("p", { className: "compact-empty-text", children: "Sin clases" })) : (dayClasses.map((item) => (_jsxs("div", { className: `compact-class-card ${item.color}`, children: [_jsx("button", { className: "mini-delete-class", onClick: () => deleteClass(item.id), children: "\u2715" }), _jsx("strong", { children: item.subject }), _jsxs("p", { children: [item.start, " - ", item.end] }), item.room && _jsx("span", { children: item.room })] }, item.id)))) })] }, day));
                                    }) })] })), tab === 'notas' && (_jsxs("div", { className: "content-card pretty-card", children: [_jsx("h3", { className: "section-title", children: "Cuadernito" }), _jsx("textarea", { className: "notes-textarea", value: notes, onChange: (e) => setNotes(e.target.value), placeholder: "Escribe tus notas aqu\u00ED..." })] }))] }), _jsx("div", { className: "widget-actions", children: _jsx("button", { className: "pixel-button", onClick: onClose, children: "Port\u00E1til Cerrar" }) })] }) }));
}
