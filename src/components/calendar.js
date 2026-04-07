import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function CalendarWidget({ isOpen, onClose }) {
    if (!isOpen)
        return null;
    return (_jsx("div", { className: "widget-overlay", children: _jsxs("div", { className: "widget-box", children: [_jsx("h2", { children: "\uD83D\uDCC5 AGENDA SEMANAL" }), _jsxs("ul", { style: { textAlign: 'left', lineHeight: '1.8' }, children: [_jsx("li", { children: "Lunes: Clase de Programaci\u00F3n" }), _jsx("li", { children: "Mi\u00E9rcoles: Proyecto Persona 5" }), _jsx("li", { children: "Viernes: Entrega Final" })] }), _jsx("button", { onClick: onClose, style: { marginTop: '15px' }, children: "Cerrar" })] }) }));
}
