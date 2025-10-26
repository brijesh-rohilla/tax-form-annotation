import { NextResponse } from "next/server";
import {
    Form,
    Position,
    Formatting,
    TaxFormField,
} from "@/lib/tax_form_annotation";

// Create Form 1040 Annotation
const createSampleForm1040 = () => {
    const form = new Form({
        formId: "form_1040_2025",
        name: "Form 1040",
        year: 2025,
        version: "1.0.0",
        title: "Form 1040 (2024) - Annotation",
    });

    // Taxpayer first name
    form.addField(
        new TaxFormField({
            id: "taxpayer.name.first",
            label: "Your first name and middle initial",
            type: "text",
            required: true,
            position: new Position(80, 6.5, 250, 25),
            format: new Formatting({ fontSize: 12, alignment: "left" }),
            binding: "taxpayer.name.first",
            validation: { maxLength: 60 },
            description: "Taxpayer's first name",
        })
    );

    // Taxpayer last name
    form.addField(
        new TaxFormField({
            id: "taxpayer.name.last",
            label: "Last name",
            type: "text",
            required: true,
            position: new Position(380, 6.5, 250, 25),
            format: new Formatting({ fontSize: 12, alignment: "left" }),
            binding: "taxpayer.name.last",
            validation: { maxLength: 60 },
        })
    );

    // Taxpayer SSN
    form.addField(
        new TaxFormField({
            id: "taxpayer.ssn",
            label: "Your Social Security number",
            type: "text",
            required: true,
            placeholder: "123-45-6789",
            position: new Position(680, 6.5, 250, 25),
            format: new Formatting({ fontSize: 12, alignment: "left" }),
            binding: "taxpayer.ssn",
            validation: { maxLength: 11 },
        })
    );

    // Spouse first name
    form.addField(
        new TaxFormField({
            id: "spouse.name.first",
            label: "If joint return, spouse’s first name and middle initial",
            required: false,
            type: "text",
            position: new Position(80, 80, 250, 25),
            format: new Formatting({ fontSize: 12, alignment: "left" }),
            binding: "spouse.name.first",
            validation: { maxLength: 60 },
        })
    );

    // Spouse last name
    form.addField(
        new TaxFormField({
            id: "spouse.name.last",
            label: "Last name",
            required: false,
            type: "text",
            position: new Position(380, 80, 250, 25),
            format: new Formatting({ fontSize: 12, alignment: "left" }),
            binding: "spouse.name.last",
            validation: { maxLength: 60 },
        })
    );

    // Spouse SSN
    form.addField(
        new TaxFormField({
            id: "spouse.ssn",
            label: "Spouse’s social security number",
            required: false,
            type: "text",
            position: new Position(680, 80, 250, 25),
            format: new Formatting({ fontSize: 12, alignment: "left" }),
            binding: "spouse.ssn",
            validation: { maxLength: 11 },
        })
    );

    // Address Street
    form.addField(
        new TaxFormField({
            id: "address.street",
            label: "Home address (number and street)",
            required: false,
            type: "text",
            position: new Position(80, 155, 250, 25),
            format: new Formatting({ fontSize: 12, alignment: "left" }),
            binding: "address.street",
            validation: { maxLength: 11 },
        })
    );

    // Address Apt.
    form.addField(
        new TaxFormField({
            id: "address.apt",
            label: "Apt. no.",
            required: false,
            type: "text",
            position: new Position(380, 155, 250, 25),
            format: new Formatting({ fontSize: 12, alignment: "left" }),
            binding: "address.apt",
            validation: { maxLength: 11 },
        })
    );

    // Address City
    form.addField(
        new TaxFormField({
            id: "address.city",
            label: "City, town, or post office",
            required: false,
            type: "text",
            position: new Position(680, 155, 250, 25),
            format: new Formatting({ fontSize: 12, alignment: "left" }),
            binding: "address.city",
            validation: { maxLength: 11 },
        })
    );

    return form;
};

// GET /api/form
export async function GET() {
    try {
        const form = createSampleForm1040();

        const data = {
            formId: form.formId,
            name: form.name,
            year: form.year,
            version: form.version,
            title: form.title,
            fields: form.fields,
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
