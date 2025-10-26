## Overview

This documentation explains how  to annotate US tax forms dynamically  and build applications that can automatically populate form fields with taxpayer data. The system provides pixel-perfect positioning, custom formatting options, real-time validation, and seamless data binding using dot notation for nested object properties.

### Key Features

- **Dynamic Form Generation**: Forms are generated entirely from JSON schema configurations
- **Precise Positioning System**: Absolute positioning with pixel-perfect control over field placement
- **Custom Formatting Engine**: Formatting options including fonts, alignment, and text transformation
- **Advanced Data Binding**: Nested object property binding using dot notation (e.g., `taxpayer.name.first`)
- **Real-time Validation**: Client-side validation with immediate feedback
- **API-Driven Architecture**: RESTful API endpoints for schema and data management
- **TypeScript Implementation**: Full type safety with comprehensive interfaces
- **Object-Oriented Design**: Clean class-based architecture with separation of concerns

## Core Concepts

### 1. Schema-Driven Architecture

The system uses a JSON schema to define form structure, field properties, positioning, and validation rules. This approach enables:
- Dynamic form generation without code changes
- Easy maintenance and updates
- Reusable form components
- Version control for form definitions

### 2. Coordinate System

The positioning system uses absolute coordinates with the following specifications:
- **Origin**: Top-left corner (0,0)
- **Units**: Pixels
- **Reference**: Parent container

### 3. Data Path Reference System

The system implements a sophisticated data binding mechanism using dot notation:
- **Nested Properties**: `taxpayer.name.first` maps to `data.taxpayer.name.first`
- **Dynamic Creation**: Automatically creates nested objects as needed
- **Type Safety**: TypeScript interfaces ensure data integrity
- **Real-time Updates**: Immediate synchronization between UI and data model

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager
- Modern web browser with ES6+ support

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/brijesh-rohilla/tax-form-annotation.git
   cd tax-form-annotation
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

### First Run

The application will automatically:
1. Load the form schema from `/api/form`
2. Fetch sample data from `/api/form/sample-data`
3. Render the dynamic form with pre-filled data
4. Enable real-time editing and validation

## Coordinate System

### Positioning Properties

Each form field includes precise positioning information:

```typescript
interface IPosition {
    x: number;      // Horizontal position in pixels
    y: number;      // Vertical position in pixels
    width: number;  // Field width in pixels
    height: number; // Field height in pixels
}
```

### Layout Engine

The positioning system uses absolute positioning with the following characteristics:
- **Container**: Relative positioned form container
- **Fields**: Absolutely positioned individual fields
- **Labels**: Positioned above fields with calculated offsets
- **Overflow**: Handled with proper z-indexing and container sizing

### Example Positioning

```typescript
// Taxpayer first name field
position: new Position(80, 6.5, 250, 25)
// x: 80px from left, y: 6.5px from top
// width: 250px, height: 25px
```

## Data Path Reference System

### Dot Notation Binding

The system uses dot notation to bind form fields to nested object properties:

```typescript
// Field binding examples
"taxpayer.name.first"    // → data.taxpayer.name.first
"spouse.ssn"            // → data.spouse.ssn
"address.street"        // → data.address.street
```

### Dynamic Object Creation

The system automatically creates nested objects when setting values:

```typescript
// Setting "taxpayer.name.first" = "John"
// Automatically creates:
{
    taxpayer: {
        name: {
            first: "John"
        }
    }
}
```

### Value Retrieval

Safe property access with fallback to empty string:

```typescript
const getValue = (path: string) => {
    return path.split(".").reduce((obj, key) => obj?.[key] || "", formData);
};
```

## Example Data Structure

### Form Schema Structure

```json
{
    "formId": "form_1040_2025",
    "name": "Form 1040",
    "year": 2025,
    "version": "1.0.0",
    "title": "Form 1040 (2024) - Annotation",
    "fields": [
        {
            "id": "taxpayer.name.first",
            "type": "text",
            "label": "Your first name and middle initial",
            "required": true,
            "placeholder": "",
            "position": {
                "x": 80,
                "y": 6.5,
                "width": 250,
                "height": 25
            },
            "format": {
                "fontSize": 12,
                "fontFamily": "Helvetica",
                "alignment": "left",
                "uppercase": false
            },
            "binding": "taxpayer.name.first",
            "validation": {
                "maxLength": 60
            },
            "description": "Taxpayer's first name"
        }
    ]
}
```

### Sample Data Structure

```json
{
    "taxpayer": {
        "name": {
            "first": "John",
            "last": "Doe"
        },
        "ssn": "123-45-6789"
    },
    "spouse": {
        "name": {
            "first": "Jane",
            "last": "Doe"
        },
        "ssn": "987-65-4321"
    },
    "address": {
        "street": "123 Main St",
        "apt": "Apt 1",
        "city": "New York"
    }
}
```

## Custom Formatting

### Formatting Properties

Each field supports comprehensive formatting options:

```typescript
interface IFormatting {
    fontSize?: number;                    // Font size in pixels
    fontFamily?: string;                 // Font family name
    uppercase?: boolean;                 // Text transformation
    alignment?: "left" | "center" | "right"; // Text alignment
}
```

### Formatting Engine

The formatting system applies styles dynamically:

```typescript
// Dynamic style application
style={{
    fontSize: `${field.format.fontSize}px`,
    fontFamily: field.format.fontFamily,
    textAlign: field.format.alignment as any,
    textTransform: field.format.uppercase ? "uppercase" : "none",
    // ... additional styles
}}
```

### Default Formatting

```typescript
const defaultFormatting = {
    fontSize: 10,
    fontFamily: "Helvetica",
    alignment: "left",
    uppercase: false
};
```

## Complete Form Example

### Form 1040 Implementation

The system includes a complete Form 1040 implementation with the following fields:

1. **Taxpayer Information**:
   - First name and middle initial
   - Last name
   - Social Security Number

2. **Spouse Information** (if applicable):
   - First name and middle initial
   - Last name
   - Social Security Number

3. **Address Information**:
   - Street address
   - Apartment number
   - City, town, or post office

### Field Configuration Example

```typescript
// Taxpayer SSN field
new TaxFormField({
    id: "taxpayer.ssn",
    label: "Your Social Security number",
    type: "text",
    required: true,
    placeholder: "123-45-6789",
    position: new Position(680, 6.5, 250, 25),
    format: new Formatting({ 
        fontSize: 12, 
        alignment: "left" 
    }),
    binding: "taxpayer.ssn",
    validation: { maxLength: 11 },
    description: "Taxpayer's Social Security Number"
})
```

## Web Application Integration

### API Endpoints

#### GET /api/form
Returns the complete form schema including metadata and field definitions.

**Response Structure**:
```typescript
{
    formId: string;
    name: string;
    year: number;
    version: string;
    title: string;
    fields: ITaxFormField[];
}
```

#### GET /api/form/sample-data
Returns sample data for form pre-filling.

**Response Structure**:
```typescript
{
    taxpayer: {
        name: { first: string; last: string; };
        ssn: string;
    };
    spouse: {
        name: { first: string; last: string; };
        ssn: string;
    };
    address: {
        street: string;
        apt: string;
        city: string;
    };
}
```

### React Integration

#### Custom Hook: useFormData

```typescript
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
```

#### Main Component Usage

```typescript
export default function Form() {
    const { schema, sampleData, loading } = useFormData();

    const handleSubmit = (data: any) => {
        console.log("Form data:", data);
        // Process form submission
    };

    if (loading) return <div>Loading...</div>;

    return (
        <DynamicTaxForm
            schema={schema}
            initialData={sampleData}
            onSubmit={handleSubmit}
        />
    );
}
```

### Adding Validation Rules

1. **Extend validation interface**:
```typescript
interface IValidation {
    pattern?: string;
    minLength?: number;
    maxLength?: number;
    required?: boolean;
    custom?: (value: string) => boolean; // Add custom validation
    [key: string]: any;
}
```

2. **Implement validation logic**:
```typescript
const validateField = (field: ITaxFormField, value: string) => {
    if (field.validation?.custom) {
        return field.validation.custom(value);
    }
    // ... existing validation
};
```

### Adding New Form Types

1. **Create form factory**:
```typescript
const createSampleForm1040 = () => {
    const form = new Form({
        formId: "form_1040_2025",
        name: "Form 1040",
        year: 2025,
        version: "1.0.0",
        title: "Form 1040 (2024) - Annotation",
    });
    
    // Add fields specific to Form 1040
    return form;
};
```

2. **Add API endpoint**:
```typescript
// GET /api/form/1040
export async function GET() {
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
}
```

## Troubleshooting

### Common Issues

#### 1. Fields Not Positioning Correctly

**Problem**: Fields appear in wrong locations
**Solution**: 
- Verify coordinate values in schema
- Check container positioning (should be `position: relative`)
- Ensure no CSS conflicts with absolute positioning

#### 2. Data Not Binding Properly

**Problem**: Form values not updating data object
**Solution**:
- Verify binding paths use correct dot notation
- Check that `setValue` function is called on change
- Ensure data structure matches binding expectations

#### 3. Validation Not Working

**Problem**: Validation rules not enforced
**Solution**:
- Verify validation object structure
- Check that validation functions are properly implemented
- Ensure error display logic is connected

#### 4. API Errors

**Problem**: Form not loading or data not fetching
**Solution**:
- Check API endpoint responses in browser dev tools
- Verify server is running on correct port
- Check for CORS issues if calling external APIs

## Browser Compatibility

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **React Version**: 19.1.0
- **Next.js Version**: 15.5.6
- **TypeScript**: 5.x
- **ES6+ Features**: Required for optimal performance