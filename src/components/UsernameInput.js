import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
function UsernameInput({ value, onChange, label = "Usuario", type = "text" }) {
    return (_jsxs("div", { style: { margin: '20px 0' }, children: [_jsxs("label", { style: { display: 'block', marginBottom: '10px' }, children: [label, ":"] }), _jsx("input", { type: type, value: value, onChange: onChange, style: {
                    padding: '10px',
                    border: '2px solid black',
                    backgroundColor: 'white',
                    color: 'black',
                    width: '200px'
                } })] }));
}
export default UsernameInput;
