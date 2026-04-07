import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function Prompt({ message, visible }) {
    if (!visible)
        return null;
    return (_jsxs("div", { className: "interaction-prompt", children: [_jsx("span", { className: "prompt-key", children: "ENTER" }), _jsx("span", { children: message })] }));
}
