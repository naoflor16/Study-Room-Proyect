import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UsernameInput from '../components/UsernameInput';
function LandingPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    // Credenciales de prueba
    const VALID_USER = "Diana";
    const VALID_PASS = "miau123";
    const handleEnter = () => {
        if (username === VALID_USER && password === VALID_PASS) {
            localStorage.setItem('username', username);
            navigate('/room');
        }
        else {
            alert("Credenciales incorrectas. Intenta de nuevo :c");
        }
    };
    return (_jsxs("div", { style: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            width: '100vw', // Aseguramos el ancho completo
            // --- CONFIGURACIÓN DEL FONDO ---
            backgroundImage: 'url("/FondoLogin.png")', // Ruta a la carpeta public
            backgroundSize: 'cover', // La imagen cubre todo el espacio
            backgroundPosition: 'center', // Centra la imagen
            backgroundRepeat: 'no-repeat',
            // -------------------------------
            color: 'white',
            textAlign: 'center'
        }, children: [_jsx(UsernameInput, { label: "Usuario", value: username, onChange: (e) => setUsername(e.target.value) }), _jsx(UsernameInput, { label: "Contrase\u00F1a", type: "password", value: password, onChange: (e) => setPassword(e.target.value) }), _jsx("button", { onClick: handleEnter, style: {
                    marginTop: '10px',
                    padding: '10px 20px',
                    border: '2px solid white',
                    backgroundColor: 'black',
                    color: 'white',
                    cursor: 'pointer',
                    fontFamily: 'inherit'
                }, children: "Iniciar Sesi\u00F3n" })] }));
}
export default LandingPage;
