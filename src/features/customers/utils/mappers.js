// Turn API customer → flat form values
export const flattenCustomerForForm = (c = {}) => ({
    name: c.name ?? '',
    phone: c.phone ?? '',
    email: c.email ?? '',
    street: c.address?.street ?? '',
    city: c.address?.city ?? '',
    state: c.address?.state ?? '',
    zipCode: c.address?.zipCode ?? '',
    country: c.address?.country ?? '',
    _id: c._id, // preserve if present
});

// Turn flat form values → API payload with nested address
export const shapeCustomerForAPI = (f = {}) => {
    const payload = {
        name: f.name?.trim(),
        phone: f.phone?.trim(),
        email: f.email?.trim(),
        address: {
            street: f.street?.trim(),
            city: f.city?.trim(),
            state: f.state?.trim(),
            zipCode: f.zipCode?.trim(),
            country: f.country?.trim(),
        },
    };
    if (f._id) payload._id = f._id;
    return payload;
};
