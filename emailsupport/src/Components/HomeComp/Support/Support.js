import React from 'react';
import './Support.css';

const options = [
  {
    title: 'Automate',
    description: 'Resolve 67% of support requests with Lyro AI right from your help desk',
    details:
      'Integrate Lyro AI Agent with your existing help desk and resolve 67% of support inquiries across chat, email, and social media in 12 languages.',
    button: 'Automate requests',
    image: 'images/maxim-ilyahov-0aRycsfH57A-unsplash.jpg', // Replace with your preferred Unsplash or local image
  },
  {
    title: 'Support',
    description: 'Streamline support with an AI customer service platform',
    details:
      'Use Lyro AI, live chat, and a multichannel inbox to automate common requests, handle complex tasks, and distribute work to human agents.',
    button: 'Optimize support',
    image: '/images/solen-feyissa-TaOGbz_S-Qw-unsplash.jpg',
  },
  {
    title: 'Convert',
    description: 'Enable self-service. Turn visitors into paying customers with automation',
    details:
      'Not all visitors need support. Provide self-service options, capture leads, and drive conversions with automated conversations.',
    button: 'Convert visitors',
    image: '/images/austin-distel-gUIJ0YszPig-unsplash.jpg',
  },
];

function SupportOptions() {
  return (
    <section className="support-section">
      <div className="supportheading">
        <h2>One platform. So many ways to improve your support</h2>
        <p>
          Ensure outstanding customer care, whether you handle 1,000 customer conversations or
          10,000 per day. Each Tidio product delivers great results—but together, they transform
          your support.
        </p>
      </div>
      <div className="support-cards">
        {options.map((option, idx) => (
          <div className="support-card" key={idx}>
            <div
              className="card-image"
              style={{ backgroundImage: `url(${option.image})` }}
            >
              <h3 className="card-title">{option.title}</h3>
            </div>
            <div className="card-body">
              <h4>{option.description}</h4>
              <p>{option.details}</p>
              <button className="button">{option.button} &rarr;</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SupportOptions;
