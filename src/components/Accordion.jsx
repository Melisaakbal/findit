// ACCORDION — owner: Melisa. Used on the FAQ page.
// Props: { items } where each item is { question, answer }.
import { useState } from 'react';
import './Accordion.css';

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  function handleClick(index) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div className="accordion-item" key={item.question}>
            <button
              className="accordion-question"
              aria-expanded={isOpen}
              onClick={() => handleClick(index)}
            >
              <span>{item.question}</span>
              <span>{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && <p className="accordion-answer">{item.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}