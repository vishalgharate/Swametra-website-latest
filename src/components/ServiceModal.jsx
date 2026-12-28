import Modal from "./Modal";

export default function ServiceModal({ service, onClose, onGetStarted }) {
  const lists = [
    ["Key Features", service.features],
    ["Common Use Cases", service.useCases],
  ];

  return (
    <Modal title={service.title} onClose={onClose}>
      <p className="text-sm text-soft">{service.overview}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {lists.map(([heading, items]) => (
          <div key={heading}>
            <h3 className="text-sm font-semibold text-brand-orange">{heading}</h3>
            <ul className="mt-2 list-disc pl-5 text-sm text-soft">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <h3 className="mt-4 text-sm font-semibold text-brand-orange">Technologies</h3>
      <ul className="mt-2 flex flex-wrap gap-2">
        {service.tech.map((item) => (
          <li key={item} className="rounded-full border border-brand-blue/50 px-3 py-1 text-xs">{item}</li>
        ))}
      </ul>
      <button className="btn-orange mt-5 w-full" onClick={() => onGetStarted(service.title)}>
        Get Started
      </button>
    </Modal>
  );
}