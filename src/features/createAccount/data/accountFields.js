export const createAccountFields = [
    {
        key: "businessName",
        label: "Business Name",
        type: "text",
        placeholder: "Enter your business name",
        required: true
    },
    {
        key: "category",
        label: "Category Type",
        type: "dropdown",
        options: [
            { label: "Product", value: "product" },
            { label: "Service", value: "service" },
        ],
        placeholder: "Select your business category",
        required: true,
    },
    {
        key: "userType",
        label: "Account Type",
        type: "dropdown",
        options: [
            { label: "Business (B2B)", value: "B2B" },
            { label: "Individual (B2C)", value: "B2C" },
        ],
        placeholder: "Select your account type",
        required: true,
    },
    {
        key: "email",
        label: "Email Address",
        type: "text",
        placeholder: "Enter your email",
        required: true,
    },
    {
        key: "phone",
        label: "Phone Number",
        type: "number",
        placeholder: "Enter your phone number",
        required: true,
    },
    {
        key: "password",
        label: "Password",
        type: "password",
        placeholder: "Create password",
        required: true,
    },
    {
        key: "confirmPassword",
        label: "Confirm Password",
        type: "password",
        placeholder: "Confirm password",
        required: true,
    },
];