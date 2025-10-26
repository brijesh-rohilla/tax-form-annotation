export interface IPosition {
    x: number;
    y: number;
    width: number;
    height: number;
}

export interface IFormatting {
    fontSize?: number;
    fontFamily?: string;
    uppercase?: boolean;
    alignment?: "left" | "center" | "right";
}

export interface IValidation {
    pattern?: string;
    minLength?: number;
    maxLength?: number;
    required?: boolean;
    [key: string]: any;
}

export interface ITaxFormField {
    id: string;
    type: string;
    label: string;
    required: boolean;
    defaultValue?: string;
    placeholder?: string;
    position: IPosition;
    format?: IFormatting;
    binding: string;
    validation?: IValidation;
    description?: string;
}

export interface ITaxForm {
    formId: string;
    name: string;
    year: number;
    version: string;
    title: string;
    fields?: ITaxFormField[];
}
