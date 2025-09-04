"use client";

import React, { forwardRef, useState } from "react";

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    helperText?: string;
    error?: boolean;
    errorText?: string;
    fullWidth?: boolean;
    className?: string;
    inputClassName?: string;
    labelClassName?: string;
    helperTextClassName?: string;
}

const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
    (
        {
            label,
            helperText,
            error = false,
            errorText,
            fullWidth = false,
            className = "",
            inputClassName = "",
            labelClassName = "",
            helperTextClassName = "",
            disabled = false,
            ...props
        },
        ref
    ) => {
        const [isFocused, setIsFocused] = useState(false);

        // Base classes
        const containerClass = `${fullWidth ? "w-full" : ""} ${className}`;

        const labelClass = `block text-sm font-medium mb-1 ${
            error ? "text-red-500" : "text-gray-900"
        } ${labelClassName}`;

        const inputBaseClass = `block px-3 py-2 border rounded-md shadow-sm placeholder-[#5C6378] focus:outline-none text-sm text-[#5C6378] ${inputClassName}`;

        // Dynamic classes based on state
        const inputStateClass = error
            ? "border-red-500 focus:ring-red-500 focus:border-red-500" // Error state
            : disabled
            ? "bg-gray-100 border-gray-300 text-gray-500 cursor-not-allowed" // Disabled state
            : isFocused
            ? "border-[#5C6378] focus:ring-[#5C6378] focus:border-[#5C6378]" // Focus state with new color
            : "border-gray-300 focus:ring-[#5C6378] focus:border-[#5C6378]"; // Normal state with new color

        const helperTextClass = `mt-1 text-sm ${
            error ? "text-red-500" : "text-gray-600"
        } ${helperTextClassName}`;

        return (
            <div className={containerClass}>
                {label && <label className={labelClass}>{label}</label>}

                <input
                    ref={ref}
                    className={`${inputBaseClass} ${inputStateClass} ${
                        fullWidth ? "w-full" : ""
                    }`}
                    style={{ color: "#5C6378", caretColor: "#5C6378" }}
                    disabled={disabled}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    {...props}
                />

                {error && errorText ? (
                    <p className={`mt-1 text-sm text-red-500 ${helperTextClassName}`}>
                        {errorText}
                    </p>
                ) : helperText && (
                    <p className={helperTextClass}>
                        {helperText}
                    </p>
                )}
            </div>
        );
    }
);

TextInput.displayName = "TextInput";

export default TextInput;
