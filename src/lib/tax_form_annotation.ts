import {
    IFormatting,
    IValidation,
    IPosition,
    ITaxForm,
    ITaxFormField,
} from "@/app/interfaces/tax_form";

export class Position implements IPosition {
    x: number;
    y: number;
    width: number;
    height: number;

    constructor(x: number, y: number, width: number, height: number) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
    }
}

export class Formatting implements IFormatting {
    fontSize: number;
    fontFamily: string;
    uppercase: boolean;
    alignment: "left" | "center" | "right";

    constructor({
        fontSize = 10,
        fontFamily = "Helvetica",
        alignment = "left",
        uppercase = false,
    }: Partial<IFormatting> = {}) {
        this.fontSize = fontSize;
        this.fontFamily = fontFamily;
        this.alignment = alignment;
        this.uppercase = uppercase;
    }
}

export class TaxFormField implements ITaxFormField {
    id: string;
    type: string;
    label: string;
    required: boolean;
    defaultValue: string;
    placeholder: string;
    position: IPosition;
    format: IFormatting;
    binding: string;
    validation: Partial<IValidation>;
    description: string;

    constructor({
        id,
        type,
        label,
        required,
        defaultValue = "",
        placeholder = "",
        description = "",
        position,
        binding,
        format = {},
        validation = {},
    }: ITaxFormField) {
        this.id = id;
        this.type = type;
        this.label = label;
        this.required = required;
        this.defaultValue = defaultValue;
        this.placeholder = placeholder;
        this.description = description;
        this.position = new Position(
            position.x ?? 0,
            position.y ?? 0,
            position.width ?? 0,
            position.height ?? 0
        );
        this.format = new Formatting(format);
        this.binding = binding;
        this.validation = validation;
    }
}

export class Form implements ITaxForm {
    formId: string;
    name: string;
    year: number;
    version: string;
    title: string;
    fields: TaxFormField[];

    constructor({ formId, name, year, version, title, fields = [] }: ITaxForm) {
        this.formId = formId;
        this.name = name;
        this.year = year;
        this.version = version;
        this.title = title;
        this.fields = fields.map((el) => new TaxFormField(el));
    }

    addField(field: TaxFormField): void {
        this.fields.push(field);
    }

    getFieldById(id: string): TaxFormField | undefined {
        return this.fields.find((f) => f.id === id);
    }

    removeFieldById(id: string): void {
        this.fields = this.fields.filter((f) => f.id !== id);
    }

    toJSON(): ITaxForm {
        return {
            formId: this.formId,
            name: this.name,
            year: this.year,
            version: this.version,
            title: this.title,
            fields: this.fields.map((f) => ({
                ...f,
                position: { ...f.position },
                format: { ...f.format },
                validation: { ...f.validation },
            })),
        };
    }
}
