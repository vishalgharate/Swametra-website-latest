import { useState } from "react";
import Modal from "./Modal";
import { services } from "../data/services";
import FormField from "./FormField";
import { validateEnquiry } from "../utils/validation";

export default function ProjectModal({ type, service, onClose }) {
  const [values, setValues] = useState({ name: "", email: "", phone: "", service, details: "", budget: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const bind = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e) => setValues({ ...values, [name]: e.target.value }),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateEnquiry(values, "details");
    setErrors(found);
    if (Object.keys(found).length === 0) setSubmitted(true);
  };

  return (
    <Modal title={type === "start" ? "Start a Project" : "Let's Talk"} onClose={onClose}>
      {submitted ? (
        <div role="status">
          <p className="text-sm text-soft">
            Your details passed validation. This is a frontend demo, so the enquiry has <strong>not</strong> been sent
            or saved.
          </p>
          <button className="btn-orange mt-4" onClick={onClose}>Close</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="grid gap-3 sm:grid-cols-2">
          <FormField label="Full Name" autoComplete="name" {...bind("name")} />
          <FormField label="Email Address" type="email" autoComplete="email" {...bind("email")} />
          <FormField label="Phone Number" type="tel" autoComplete="tel" {...bind("phone")} />
          <FormField label="Service Interested In" as="select" {...bind("service")}>
            <option value="">Select a service</option>
            {services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
          </FormField>
          <div className="sm:col-span-2">
            <FormField label="Project Details" as="textarea" rows={3} {...bind("details")} />
          </div>
          <div className="sm:col-span-2">
            <FormField label="Budget (optional)" {...bind("budget")} />
          </div>
          <button type="submit" className="btn-orange sm:col-span-2">Submit Enquiry</button>
        </form>
      )}
    </Modal>
  );
}