// HOW IT WORKS — owner: Melisa.
import { Link } from 'react-router-dom';
import './InfoPage.css';
 
const findSteps = [
  'Search from the Home page, or open Lost Items or Found Items.',
  'Use the keyword search and the category filter to narrow the list.',
  'Open a report to see its description and contact email.',
  'Email the person who posted it to arrange the return.',
];
 
const reportSteps = [
  'Register or log in with your email.',
  'Open Report Item and choose Lost or Found.',
  'Add a title, description, category, location, date, contact email and an optional photo.',
  'Submit. Your report appears in the listings for everyone.',
];
 
export default function HowItWorks() {
  return (
    <section className="info-page">
      <h1>How It Works</h1>
 
      <h2>Finding an item</h2>
      <ol>
        {findSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
 
      <h2>Reporting an item</h2>
      <ol>
        {reportSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
 
      <Link to="/report" className="btn">
        Report an Item
      </Link>
    </section>
  );
}
 