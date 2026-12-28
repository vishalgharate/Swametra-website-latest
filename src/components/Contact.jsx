import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import FormField from "./FormField";
import { validateEnquiry } from "../utils/validation";
import { services } from "../data/services";
import { company } from "../data/company";

const empty = { name: "", email: "", phone: "", service: "", message: "" };

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const bind = (name) => ({
    name,
    id: `contact-${name}`,
    value: values[name],
    error: errors[name],
    onChange: (e) => {
      setValues({ ...values, [name]: e.target.value });
      setSuccess(false);
    },
  });

  // Backend aane par yahin API call lagani hai.
  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateEnquiry(values, "message");
    setErrors(found);
    const valid = Object.keys(found).length === 0;
    setSuccess(valid);
    if (valid) setValues(empty);
  };

  return (
    <section id="contact" className="container-x py-8">
      <div className="card-glow grid gap-6 p-4 sm:p-6 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 className="text-2xl font-bold">Contact <span className="text-brand-orange">Us</span></h2>
          <p className="mt-2 text-sm text-soft">Tell us about your requirement.</p>
          <address className="mt-5 space-y-4 text-sm not-italic">
            <a href={`mailto:${company.email}`} className="flex gap-3 break-all hover:text-brand-orange"><Mail size={18} className="shrink-0 text-brand-orange" />{company.email}</a>
            <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="flex gap-3 hover:text-brand-orange"><Phone size={18} className="shrink-0 text-brand-orange" />{company.phone}</a>
            <p className="flex gap-3"><MapPin size={18} className="shrink-0 text-brand-orange" />{company.address}</p>
          </address>
        </div>
        <form onSubmit={handleSubmit} noValidate className="grid content-start gap-3 sm:grid-cols-2">
          <FormField label="Full Name" autoComplete="name" {...bind("name")} />
          <FormField label="Email Address" type="email" autoComplete="email" {...bind("email")} />
          <FormField label="Phone Number" type="tel" autoComplete="tel" {...bind("phone")} />
          <FormField label="Service" as="select" {...bind("service")}>
            <option value="">Select a service</option>
            {services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
          </FormField>
          <div className="sm:col-span-2"><FormField label="Message" as="textarea" rows={3} {...bind("message")} /></div>
          <button type="submit" className="btn-orange justify-self-start">Submit <Send size={14} /></button>
          {success && (
            <p role="status" className="text-sm text-green-400 sm:col-span-2">
              Form checked successfully. This is a demo, so your message was not sent or saved. Please email us at {company.email}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}