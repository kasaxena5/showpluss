import ServiceCard from "@/components/cards/ServiceCard";
import CategoryChip from "@/components/chips/CategoryChip";
import CountryFlag from "@/components/flags/CountryFlag";
import { ASSETS } from "@/constants/assets";
import { SECTION_IDS } from "@/constants/routes";
import "@/styles/about-services.css";

const categories = [
  "Plastics, Printing & Packaging",
  "Building Material & Construction Equipments",
  "Engineering",
  "ICT & Telecom",
  "Oil & Gas",
  "Energy",
  "Health & Pharma",
  "Food Processing & Packaging",
  "Housewares",
  "Home Furnishings & Textiles",
  "Food & Drink",
  "Apparel",
  "Beauty & Cosmetics",
  "Fashion Accessories",
  "Leather",
  "Gifts & Handicrafts",
  "Food Ingredients",
];

const countries = [
  { label: "India", image: ASSETS.countries.india },
  { label: "China", image: ASSETS.countries.china },
  { label: "Japan", image: ASSETS.countries.japan },
  { label: "Australia", image: ASSETS.countries.australia },
  { label: "Singapore", image: ASSETS.countries.singapore },
  { label: "Vietnam", image: ASSETS.countries.vietnam },
  { label: "Sri Lanka", image: ASSETS.countries.sriLanka },
  { label: "Middle East", image: ASSETS.countries.middleEast },
  { label: "Turkey", image: ASSETS.countries.turkey },
  { label: "CIS Region", image: ASSETS.countries.cisRegion },
  { label: "Africa", image: ASSETS.countries.africa },
  { label: "Europe", image: ASSETS.countries.europe },
  { label: "USA", image: ASSETS.countries.usa },
];

function divideIntoRows<T>(items: T[], maxPerRow: number) {
  const rowCount = Math.ceil(items.length / maxPerRow);
  const rows: T[][] = [];
  let start = 0;

  for (let remaining = rowCount; remaining > 0; remaining--) {
    const size = Math.ceil((items.length - start) / remaining);
    rows.push(items.slice(start, start + size));
    start += size;
  }

  return rows;
}

export default function ServicesSection() {
  return (
    <section id={SECTION_IDS.services} className="services" aria-labelledby="services-heading">
      <div className="about-services-content">
        <h2 id="services-heading" className="about-services-heading services-heading">
          Our <span className="services-heading-highlight">Services</span>
        </h2>
        <ul className="services-grid">
          <ServiceCard
            title="International exhibitions"
            description="Representation of international exhibitions worldwide."
            image={ASSETS.illustrations.services.internationalExhibitions}
          />
          <ServiceCard
            title="Assisting Indian exhibitors and visitor delegations"
            description="To trade fairs overseas, and vice versa."
            image={ASSETS.illustrations.services.exhibitorDelegations}
          />
          <ServiceCard
            title="Travel assistance"
            description="Hotels, tickets, visas and tours for business travellers, handled for you."
            image={ASSETS.illustrations.services.travelAssistance}
          />
          <ServiceCard
            title="Trade fair logistics"
            description="Shipping and handling for your stand and products, so everything arrives on time."
            image={ASSETS.illustrations.services.tradeFairLogistics}
          />
          <ServiceCard
            title="Design & construction"
            description="Exhibition space designed and built in India and overseas."
            image={ASSETS.illustrations.services.designConstruction}
          />
          <ServiceCard
            title="Design & construction"
            description="Exhibition space designed and built in India and overseas."
            image={ASSETS.illustrations.services.travelDelegations}
          />
        </ul>
        <h3 className="services-subheading">Product segments we cater to</h3>
      </div>
      <div className="services-categories">
        <ul className="services-categories-accessible" aria-label="Product categories">
          {categories.map((label) => <CategoryChip key={label} label={label} />)}
        </ul>
        {[
          { name: "desktop", maxPerRow: 9 },
          { name: "tablet", maxPerRow: 6 },
          { name: "mobile", maxPerRow: 4 },
        ].map(({ name, maxPerRow }) => (
          <div className={`services-categories-layout services-categories-${name}`} aria-hidden="true" key={name}>
            {divideIntoRows(categories, maxPerRow).map((row, index) => (
              <div className="services-categories-row" key={index}>
                <div className="services-categories-track">
                  {[0, 1, 2, 3].map((copy) => (
                    <ul className="services-categories-group" key={copy}>
                      {row.map((label) => <CategoryChip key={label} label={label} />)}
                    </ul>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="about-services-content services-worldwide">
        <h3 className="about-services-heading">
          Exhibition design and management{" "}
          <span className="services-worldwide-highlight">worldwide</span>
        </h3>
        <div className="about-services-description">
          <p>
            We keep professional relationships with a large number of international
            and domestic trade associations, chambers of commerce and business
            councils. From the first event brief to full on-site support, our team
            gives you guidance, advice and a complete, professional service.
          </p>
        </div>
      </div>
      <div className="services-countries">
        <ul className="services-countries-accessible" aria-label="Countries and regions">
          {countries.map(({ label }) => <li key={label}>{label}</li>)}
        </ul>
        {[
          { name: "desktop", maxPerRow: 7 },
          { name: "tablet", maxPerRow: 5 },
          { name: "mobile", maxPerRow: 3 },
        ].map(({ name, maxPerRow }) => (
          <div className={`services-countries-layout services-countries-${name}`} aria-hidden="true" key={name}>
            {divideIntoRows(countries, maxPerRow).map((row, index) => (
              <div className="services-countries-row" key={index}>
                <div className="services-countries-track">
                  {[0, 1, 2, 3].map((copy) => (
                    <ul className="services-countries-group" key={copy}>
                      {row.map(({ label, image }) => (
                        <CountryFlag key={label} label={label} image={image} />
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
