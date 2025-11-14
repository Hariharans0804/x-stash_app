export const serviceManagementFields = [
    {
        key: 'name',
        label: 'Service Name',
        type: 'text',
        placeholder: "Enter Service Name",
        required: true,
    },
    {
        key: "description",
        label: "Service Description",
        type: "textarea",
        placeholder: "Enter category description",
        required: true,
    },
    {
        key: 'types',
        label: 'TYPE',
        type: 'custom', // <- special field handled manually
        required: true,
    },
]