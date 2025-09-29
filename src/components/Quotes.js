import React, { useState, useEffect } from 'react';

const quotes = [
  // 90s Hip Hop
  { author: 'Nas', quote: 'The world is yours.' },
  { author: 'DMX', quote: 'To live is to suffer, but to survive, well, that\'s to find meaning in the suffering.' },
  { author: 'Tupac Shakur', quote: 'Reality is wrong. Dreams are for real.' },
  { author: 'The Notorious B.I.G.', quote: 'It was all a dream.' },
  // Post Malone
  { author: 'Post Malone', quote: 'Be a good person. That\'s it.' },
  { author: 'Post Malone', quote: 'You just go with the flow because life is just all about how you feel.' },
  { author: 'Post Malone', quote: 'In order to find yourself, who you really are, you have to be with yourself; you have to be alone.' },
  { author: 'Post Malone', quote: 'The most important thing is to be happy.' },
];

const Quotes = () => {
  const [quote, setQuote] = useState({});

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  }, []);

  return (
    <div className="text-center p-4 text-white">
      <p className="text-lg">"{quote.quote}"</p>
      <p className="text-sm italic">- {quote.author}</p>
    </div>
  );
};

export default Quotes;