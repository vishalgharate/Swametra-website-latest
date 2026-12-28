export function validateEnquiry(values, messageKey) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Full name is required.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email.";
  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) errors.phone = "Phone number is required.";
  else if (!/^[+\d\s()-]+$/.test(values.phone) || digits.length < 7 || digits.length > 15) errors.phone = "Enter a valid phone number.";
  if (!values.service) errors.service = "Please select a service.";
  if (!values[messageKey].trim()) errors[messageKey] = "This field is required.";
  return errors;
}