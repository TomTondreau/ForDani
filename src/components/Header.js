import React from 'react';

const Header = () => {
  const playlistUrl = 'https://music.youtube.com/playlist?list=RDTMAK5uy_nuKPeaybq-IRcrMnaR-5TIfvKxB7fVJu0';

  return (
    <header className="flex justify-between items-center p-4 text-white">
      <h1 className="text-2xl font-bold">For Dani</h1>
      <a href={playlistUrl} target="_blank" rel="noopener noreferrer">
        <button className="bg-accent hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300">
          S.O.S Playlist to Relax
        </button>
      </a>
    </header>
  );
};

export default Header;