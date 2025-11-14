import * as Yup from 'yup';

export const buildSchema = (fields) => {
    const shape = fields.reduce((acc, field) => {
        // SPECIAL: handle custom "types" field (array of { type, price })
        if (field.key === 'types' || field.type === 'custom') {
            let arr = Yup.array().of(
                Yup.object({
                    type: Yup.string().trim().required('Enter a period (e.g., day or month)'),
                    price: Yup.number()
                        .typeError('Enter a valid amount')
                        .positive('Amount must be greater than 0')
                        .required('Enter the amount'),
                })
            );

            if (field.required) arr = arr.min(1, 'Add at least one Type & Price');

            acc[field.key] = arr;

            // Draft helpers used by the form (not strictly validated)
            acc[`${field.key}__draftType`] = Yup.string().nullable();
            acc[`${field.key}__draftPrice`] = Yup.mixed().nullable();

            return acc; // skip generic handling for this field
        }

        let validation;

        // base type
        switch (field.type) {
            case 'number':
                validation = Yup.number()
                    .typeError(`${field.label} must be a number`);
                break;
            case 'textarea':
            case 'text':
            default:
                validation = Yup.string();
        }

        // required
        if (field.required) {
            validation = validation.required(`${field.label} is required`);
        }

        // special cases
        if (field.key === 'email') {
            validation = Yup.string()
                .email('Invalid email')
                .required('Email is required');
        }

        // password validation
        if (field.key === 'password') {
            validation = Yup.string()
                .min(6, 'Password must be at least 6 characters')
                .required('Password is required');
        }

        acc[field.key] = validation;
        return acc;
    }, {});

    // confirm password must match
    if (fields.some((f) => f.key === 'confirmPassword')) {
        shape.confirmPassword = Yup.string()
            .oneOf([Yup.ref('password'), null], 'Passwords must match')
            .required('Confirm Password is required');
    }

    return Yup.object().shape(shape);
};




// schemaBuilder.js
// import * as Yup from "yup";

// export const buildSchema = (fields) => {
//   const shape = {};

//   fields.forEach((field) => {
//     // SPECIAL: the custom Type & Price field
//     if (field.key === "types" || field.type === "custom") {
//       let arr = Yup.array().of(
//         Yup.object({
//           type: Yup.string().trim().required("Enter a period (e.g., day or month)"),
//           price: Yup.number()
//             .typeError("Enter a valid amount")
//             .positive("Amount must be greater than 0")
//             .required("Enter the amount"),
//         })
//       );
//       if (field.required) arr = arr.min(1, "Add at least one Type & Price");

//       shape[field.key] = arr;

//       // Draft helpers (not validated)
//       shape[`${field.key}__draftType`] = Yup.string().nullable();
//       shape[`${field.key}__draftPrice`] = Yup.mixed().nullable();
//       return; // skip generic handling
//     }

//     // GENERIC fields
//     let validation;
//     switch (field.type) {
//       case "number":
//         validation = Yup.number().typeError(`${field.label} must be a number`);
//         break;
//       default:
//         validation = Yup.string();
//     }
//     if (field.required) validation = validation.required(`${field.label} is required`);
//     if (field.key === "email")
//       validation = Yup.string().email("Invalid email").required("Email is required");
//     if (field.key === "password")
//       validation = Yup.string().min(6, "Password must be at least 6 characters").required("Password is required");

//     shape[field.key] = validation;
//   });

//   if (fields.some((f) => f.key === "confirmPassword")) {
//     shape.confirmPassword = Yup.string()
//       .oneOf([Yup.ref("password"), null], "Passwords must match")
//       .required("Confirm Password is required");
//   }

//   return Yup.object().shape(shape);
// };





