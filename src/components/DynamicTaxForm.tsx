"use client";

import React, { useState } from "react";

interface FormField {
    id: string;
    type: string;
    label: string;
    required: boolean;
    placeholder: string;
    position: { x: number; y: number; width: number; height: number };
    format: {
        fontSize: number;
        fontFamily: string;
        alignment: string;
        uppercase: boolean;
    };
    binding: string;
    validation: { maxLength?: number };
}

interface FormSchema {
    title: string;
    fields: FormField[];
}

interface DynamicFormProps {
    schema: FormSchema;
    initialData?: any;
    onSubmit?: (data: any) => void;
}

const DynamicTaxForm: React.FC<DynamicFormProps> = ({
    schema,
    initialData,
    onSubmit,
}) => {
    const [formData, setFormData] = useState(initialData || {});

    const getValue = (path: string) => {
        return path.split(".").reduce((obj, key) => obj?.[key] || "", formData);
    };

    const setValue = (path: string, value: string) => {
        const keys = path.split(".");
        const newData = { ...formData };
        let current = newData;

        for (let i = 0; i < keys.length - 1; i++) {
            if (!current[keys[i]]) current[keys[i]] = {};
            current = current[keys[i]];
        }
        current[keys[keys.length - 1]] = value;

        setFormData(newData);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit?.(formData);
    };

    return (
        <div
            style={{
                padding: "2% 10%",
                minHeight: "100vh",
            }}
        >
            <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
                {schema.title}
            </h1>

            <form onSubmit={handleSubmit} style={{ position: "relative" }}>
                {schema.fields.map((field) => (
                    <div key={field.id} style={{ position: "absolute" }}>
                        <label
                            style={{
                                position: "absolute",
                                left: `${field.position.x}px`,
                                top: `${field.position.y - 20}px`,
                                fontSize: `${field.format.fontSize - 2}px`,
                                fontWeight: "500",
                                width: `${field.position.width}px`,
                            }}
                        >
                            {field.label} {field.required && "*"}
                        </label>

                        <input
                            type={field.type}
                            required={field.required}
                            value={getValue(field.binding)}
                            placeholder={field.placeholder}
                            onChange={(e) =>
                                setValue(field.binding, e.target.value)
                            }
                            style={{
                                position: "absolute",
                                left: `${field.position.x}px`,
                                top: `${field.position.y}px`,
                                width: `${field.position.width}px`,
                                height: `${field.position.height}px`,
                                fontSize: `${field.format.fontSize}px`,
                                fontFamily: field.format.fontFamily,
                                textAlign: field.format.alignment as any,
                                textTransform: field.format.uppercase
                                    ? "uppercase"
                                    : "none",
                                border: "1px solid #d1d5db",
                                borderRadius: "4px",
                                padding: "8px",
                            }}
                        />
                    </div>
                ))}

                <div
                    style={{
                        position: "fixed",
                        bottom: "20px",
                        right: "20px",
                        display: "flex",
                        gap: "10px",
                    }}
                >
                    <button type="button" onClick={() => setFormData({})}>
                        Clear
                    </button>
                    <button type="submit">Submit</button>
                </div>
            </form>
        </div>
    );
};

export default DynamicTaxForm;
