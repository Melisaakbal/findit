// FAQ — owner: Melisa.
import Accordion from '../components/Accordion.jsx';
import './InfoPage.css';

const faqItems = [
  {
    question: 'Do I need an account to browse reports?',
    answer: 'No. Anyone can browse, search and filter lost and found reports without logging in.',
  },
  {
    question: 'Why do I need to log in to report an item?',
    answer: 'Only registered users can add reports. This keeps the listings more reliable.',
  },
  {
    question: 'How do I contact the person who posted a report?',
    answer: 'Open the report and use the contact email on the Item Details page. FindIt has no built-in messaging.',
  },
  {
    question: 'Do I have to add a photo?',
    answer: 'No, the photo is optional, but it helps others recognise the item.',
  },
  {
    question: 'What kinds of items can I report?',
    answer: 'Any belonging lost or found on campus: electronics, keys, ID cards, bags, clothing, books and more.',
  },
];

export default function FAQ() {
  return (
    <section className="info-page">
      <h1>Frequently Asked Questions</h1>
      <Accordion items={faqItems} />
    </section>
  );
}