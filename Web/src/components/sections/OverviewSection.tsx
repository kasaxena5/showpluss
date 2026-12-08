import { SECTION_IDS } from "@/constants/routes";
import "@/styles/overview.css";

export default function OverviewSection() {
  return (
    <section id={SECTION_IDS.overview} className="overview" aria-labelledby="overview-heading">
      <div className="overview-content">
        <h2 id="overview-heading" className="overview-heading">
          Whether you are exhibiting or visiting,{" "}
          <span className="overview-heading-highlight">we open the door.</span>
        </h2>
        <p className="overview-description">
          Show Pluss Expos provides the Indian manufacturing industry and exporters
          with platforms that brings together buyers and sellers from around the
          world, through a portfolio of exhibitions.
          <br />
          <br />
          Show Pluss Expos not only assists Indian companies to meet their target
          business partners but also assists in exhibition design and fabrication.
          Many of our trade fairs are well-recognised by the industries they serve.
          Our events are not just big but have also been contributing to the
          industries, bringing together quality trade sellers and buyers from all
          over the world, acting as a catalyst for new ideas, ventures and business.
        </p>
      </div>
    </section>
  );
}
