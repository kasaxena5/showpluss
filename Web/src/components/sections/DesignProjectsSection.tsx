import Image from "next/image";
import FeatureCard from "@/components/cards/FeatureCard";
import ProjectCard from "@/components/cards/ProjectCard";
import { ASSETS } from "@/constants/assets";
import { SECTION_IDS } from "@/constants/routes";
import "@/styles/design-projects.css";

const showcaseImages = [
  { src: ASSETS.photographs.projectFairOaks, alt: "Fair Oaks machinery exhibition stand" },
  { src: ASSETS.photographs.projectShreeRamdhari, alt: "Shree Ramdhari Jewellers exhibition stand" },
  { src: ASSETS.photographs.projectNutKhut, alt: "Nut-Khut exhibition stand" },
  { src: ASSETS.photographs.projectThailandPavilion, alt: "Thailand tourism pavilion" },
  { src: ASSETS.photographs.projectSchoolExi, alt: "SchoolExI exhibition stand" },
  { src: ASSETS.photographs.projectLargeFormatStand, alt: "White Thailand tourism exhibition stand" },
  { src: ASSETS.photographs.projectCustomBooth, alt: "Medika Bazaar exhibition booth" },
];

export default function DesignProjectsSection() {
  return (
    <section id={SECTION_IDS.designProjects} className="design-projects" aria-labelledby="design-projects-heading">
      <div className="design-projects-content">
        <div className="design-projects-intro">
          <h2 id="design-projects-heading" className="design-projects-heading">
            Design &amp; <span className="design-projects-highlight">Products</span>
          </h2>
          <div className="design-projects-description">
            <p>
              We build customised exhibition stalls tailor-made to your requirements.
              Our in-house team of experienced, trained stall designers creates vivid
              concepts from a detailed understanding of your exhibition objective.
            </p>
            <p>
              Our designers and builders work within your brand guidelines, so your
              stand looks right at every fair. We keep pace with the changing needs of
              our clients and match international standards, providing complete design,
              production and management services to maximise your effectiveness on the
              fairground.
            </p>
          </div>
        </div>
        <div
          className="design-projects-showcase"
          role="region"
          aria-label="Exhibition project photographs"
          tabIndex={0}
        >
          <div className="design-projects-showcase-track">
            {[false, true].map((duplicate) => (
              <ul
                key={String(duplicate)}
                className="design-projects-showcase-group"
                aria-hidden={duplicate || undefined}
              >
                {showcaseImages.map((image) => (
                  <li key={image.src} className="design-projects-showcase-slide">
                    <Image
                      src={image.src}
                      alt={duplicate ? "" : image.alt}
                      fill
                      sizes="(max-width: 640px) 85vw, (max-width: 1731px) 63vw, 1091px"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <ul className="design-capabilities" aria-label="Capabilities">
          <FeatureCard text="Latest CAD technology, quality graphics and printing" />
          <FeatureCard text="Skilled, experienced and creative designers" />
          <FeatureCard text="Quality furniture rentals, Timely construction and delivery" />
          <FeatureCard text="Advanced administration and logistics system" />
          <FeatureCard text="Highly skilled workforce" />
          <FeatureCard text="Excellent design development" />
        </ul>
        <ul className="design-projects-grid" aria-label="Projects">
          <ProjectCard
            caption="Exhibition stand"
            image={ASSETS.photographs.projectExhibitionStand}
          />
          <ProjectCard
            caption="Custom booth"
            image={ASSETS.photographs.projectCustomBooth}
          />
          <ProjectCard
            caption="Brand-led design"
            image={ASSETS.photographs.projectBrandLedDesign}
          />
          <ProjectCard
            caption="Trade fair build"
            image={ASSETS.photographs.projectTradeFairBuild}
          />
          <ProjectCard
            caption="Stand graphics"
            image={ASSETS.photographs.projectStandGraphics}
          />
          <ProjectCard
            caption="Large-format stand"
            image={ASSETS.photographs.projectLargeFormatStand}
          />
        </ul>
      </div>
    </section>
  );
}
