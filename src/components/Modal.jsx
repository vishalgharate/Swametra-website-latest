import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function Modal({ title, onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => ref.current && !ref.current.open && onClose()}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-brand-blue/50 bg-navy-card p-5 text-white backdrop:bg-black/70"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <h2 className="text-xl font-bold">{title}</h2>
        <button onClick={onClose} aria-label="Close" className="hover:text-brand-orange">
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
