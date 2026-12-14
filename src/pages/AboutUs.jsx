// ABOUT US — owner: Melisa.
import './InfoPage.css';

export default function AboutUs() {
  return (
    <section className="info-page">
      <h1>About Us</h1>
      <p>
        FindIt is a campus lost-and-found web application. Headphones, keys,
        student cards and bags are often reported in scattered conversations,
        so owners and finders have a hard time connecting. FindIt keeps every
        report in one organized place.
      </p>

      <h2>Who is it for?</h2>
      <p>University students, academic staff and administrative staff.</p>

      <h2>Our team</h2>
      <ul>
        <li>Melisa Akbal: main interface and informational pages</li>
        <li>Ceren Gündoğdu: item listings, search and filters</li>
        <li>Asya Nehrin Çekinmez: accounts, reporting and Firebase</li>
      </ul>
    </section>
  );
}