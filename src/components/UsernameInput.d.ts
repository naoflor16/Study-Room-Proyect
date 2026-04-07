import React from 'react';
interface UsernameInputProps {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    label?: string;
    type?: string;
}
declare function UsernameInput({ value, onChange, label, type }: UsernameInputProps): import("react/jsx-runtime").JSX.Element;
export default UsernameInput;
