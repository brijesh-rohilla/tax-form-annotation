"use client";

import React from "react";
import DynamicTaxForm from "@/components/DynamicTaxForm";
import { useFormData } from "@/hooks/useFormData";

export default function Form() {
    const { schema, sampleData, loading } = useFormData();

    const handleSubmit = (data: any) => {
        console.log("Form data:", data);
        alert("Form submitted! Check console.");
    };

    if (loading) return <div>Loading...</div>;

    return (
        <>
            {schema && (
                <DynamicTaxForm
                    schema={schema}
                    initialData={sampleData}
                    onSubmit={handleSubmit}
                />
            )}
        </>
    );
}
