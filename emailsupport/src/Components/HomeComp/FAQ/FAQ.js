import React, { useState } from 'react';
import './FAQ.css';

const faqData = [
  {
    question: 'How do I contact email support?',
    answer: 'You can reach our email support team at support@example.com. We typically respond within 24 hours.',
  },
  {
    question: 'What information should I include in my support email?',
    answer: 'Include your name, account email, a detailed description of the issue, and any relevant screenshots or error messages.',
  },
  {
    question: 'When is email support available?',
    answer: 'Our email support is available 24/7. Response times may vary depending on the complexity of the issue.',
  },
  {
    question: 'Can I get real-time support through email?',
    answer: 'Email support is asynchronous. For real-time help, we recommend using our live chat or phone support options.',
  },
];

const EmailSupportFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="faq-section">
      <h2>Email Support FAQ</h2>
      <div className="faq-container">
        {faqData.map((faq, index) => (
          <div className={`faq-item ${activeIndex === index ? 'active' : ''}`} key={index}>
            <div className="faq-question" onClick={() => toggleFAQ(index)}>
              {faq.question}
              <span className="faq-toggle">{activeIndex === index ? '−' : '+'}</span>
            </div>
            {activeIndex === index && (
              <div className="faq-answer">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default EmailSupportFAQ;
