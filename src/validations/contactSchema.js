import * as yup from "yup";

const contactSchema = yup.object().shape({
  name: yup
    .string()
    .trim()
    .required("Name is required")
    .min(7, "Name must be at least 7 characters"),

  lastName: yup
    .string()
    .trim()
    .required("Last name is required")
    .min(7, "Last name must be at least 7 characters"),

  email: yup
    .string()
    .required("Email is required")
    .email("Please enter a valid email address"),

  phone: yup
    .string()
    .required("Phone number is required")
    .matches(/^09\d{9}$/, "Please enter a valid phone number"),
});

export default contactSchema;
