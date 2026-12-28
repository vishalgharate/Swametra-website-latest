import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function ComingSoon({ title }) {
  return (
    <main className="container-x flex min-h-[70vh] flex-col items-center justify-center text-center">
      <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
      <Link to="/#home" className="btn-orange mt-6">
        <ArrowLeft size={16} /> Back to Home
      </Link>
    </main>
  );
}
