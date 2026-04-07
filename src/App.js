import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import RoomPage from './pages/RoomPage';
// Esta función verifica si el usuario ya ingresó su nombre
const ProtectedRoute = ({ children }) => {
    const user = localStorage.getItem('username');
    return user ? children : _jsx(Navigate, { to: "/" });
};
function App() {
    return (_jsx(Router, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(LandingPage, {}) }), _jsx(Route, { path: "/room", element: _jsx(ProtectedRoute, { children: _jsx(RoomPage, {}) }) }), _jsx(Route, { path: "*", element: _jsx(Navigate, { to: "/" }) })] }) }));
}
export default App;
