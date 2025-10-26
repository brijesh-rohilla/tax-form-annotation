import { NextResponse } from "next/server";

// GET /api/form/sample-data
export async function GET() {
    try {
        const data = {
            taxpayer: {
                name: {
                    first: "John12",
                    last: "Doe",
                },
                ssn: "123-45-6789",
            },
            spouse: {
                name: {
                    first: "Jane",
                    last: "Doe",
                },
                ssn: "987-65-4321",
            },
            address: {
                street: "123 Main St",
                apt: "Apt 1",
                city: "New York",
            },
        };

        return NextResponse.json({ ...data });
    } catch (error: any) {
        console.error(error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
