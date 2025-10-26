import { useState, useEffect } from "react";

export const useFormData = () => {
    const [loading, setLoading] = useState(true);
    const [schema, setSchema] = useState(null);
    const [sampleData, setSampleData] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [schemaRes, dataRes] = await Promise.all([
                    fetch("/api/form"),
                    fetch("/api/form/sample-data"),
                ]);

                setSchema(await schemaRes.json());
                setSampleData(await dataRes.json());
            } catch (error) {
                console.error("Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return { schema, sampleData, loading };
};
