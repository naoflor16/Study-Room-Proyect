import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
export default function Pomodoro({ isOpen, onClose }) {
    const alarmRef = useRef(null);
    const timerRef = useRef(null);
    const [minutes, setMinutes] = useState(5);
    const [secondsLeft, setSecondsLeft] = useState(300);
    const [isRunning, setIsRunning] = useState(false);
    useEffect(() => {
        if (!isOpen) {
            setIsRunning(false);
            clearInterval(timerRef.current);
        }
    }, [isOpen]);
    useEffect(() => {
        if (!isRunning)
            return;
        timerRef.current = setInterval(() => {
            setSecondsLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    setIsRunning(false);
                    if (alarmRef.current) {
                        alarmRef.current.currentTime = 0;
                        alarmRef.current.play().catch((error) => {
                            console.error('No se pudo reproducir la alarma:', error);
                        });
                    }
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timerRef.current);
    }, [isRunning]);
    const startBreak = () => {
        const total = minutes * 60;
        setSecondsLeft(total);
        setIsRunning(true);
    };
    const pauseBreak = () => {
        setIsRunning(false);
        clearInterval(timerRef.current);
    };
    const resetBreak = () => {
        setIsRunning(false);
        clearInterval(timerRef.current);
        setSecondsLeft(minutes * 60);
    };
    useEffect(() => {
        if (!isRunning) {
            setSecondsLeft(minutes * 60);
        }
    }, [minutes]);
    const formatTime = (totalSeconds) => {
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };
    if (!isOpen)
        return null;
    return (_jsx("div", { className: "widget-overlay", children: _jsxs("div", { className: "widget-box coffee-box pro-break-box", children: [_jsxs("div", { className: "widget-header", children: [_jsxs("div", { children: [_jsx("p", { className: "widget-tag", children: "Zona de descanso" }), _jsx("h2", { className: "widget-title coffee-title", children: "\u2615 BREAK TIMER" })] }), _jsx("button", { className: "close-x", onClick: onClose, children: "\u2715" })] }), _jsx("audio", { ref: alarmRef, src: "/audio/alarm-soft.mp3", preload: "auto" }), _jsxs("div", { className: "break-pro-layout", children: [_jsxs("div", { className: "break-left-panel", children: [_jsx("p", { className: "coffee-main-text", children: "Descansa un momento" }), _jsx("div", { className: "time-circle-card", children: _jsx("div", { className: "time-circle-inner", children: _jsx("span", { children: formatTime(secondsLeft) }) }) }), _jsxs("div", { className: "break-actions-pro", children: [_jsx("button", { className: "pixel-button", onClick: startBreak, children: "Iniciar" }), _jsx("button", { className: "pixel-button secondary-button", onClick: pauseBreak, children: "Pausar" }), _jsx("button", { className: "pixel-button danger-button", onClick: resetBreak, children: "Reiniciar" })] })] }), _jsxs("div", { className: "break-right-panel", children: [_jsx("h3", { children: "Elige tu tiempo" }), _jsx("div", { className: "break-time-options", children: [5, 10, 15, 20].map((value) => (_jsxs("button", { className: `break-time-chip ${minutes === value ? 'active-break-chip' : ''}`, onClick: () => setMinutes(value), children: [value, " min"] }, value))) }), _jsxs("div", { className: "break-info-card", children: [_jsx("p", { children: "\u2728 El temporizador sonar\u00E1 al terminar." }), _jsxs("p", { children: ["\uD83C\uDFB5 Usa un audio suave en ", _jsx("strong", { children: "public/audio/alarm-soft.mp3" })] }), _jsx("p", { children: "\uD83D\uDC9B Ideal para pausas cortas entre sesiones." })] })] })] })] }) }));
}
