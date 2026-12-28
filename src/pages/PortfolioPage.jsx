import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Portfolio from "../components/Portfolio";

export default function PortfolioPage({ onOpenEnquiry }) {
  return (
    <main className="min-h-[70vh] pt-5">
      <div className="container-x">
        <Link to="/#home" className="btn-outline"><ArrowLeft size={16} /> Back to Home</Link>
      </div>
      <Portfolio isPage onOpenEnquiry={onOpenEnquiry} />
    </main>
  );
}