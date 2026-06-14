import React, { useState } from 'react';
import { anchorData } from './data/data.js';
import AnchorDetails from './components/AnchorDetails';
import SearchBox from './components/SearchBox';
import './App.css';

function App() {
  const [selectedMarket, setSelectedMarket] = useState('SE21 - Thirupathi');
  const markets = Object.keys(anchorData);

  return (
    <div className="app">
      <header className="app-header">
        <h1>⚓ Anchor Details Finder</h1>
        <p>Search anchor specifications by market</p>
      </header>

      <div className="app-container">
        <SearchBox 
          markets={markets}
          selectedMarket={selectedMarket}
          onSelectMarket={setSelectedMarket}
        />

        <main className="main-content">
          <AnchorDetails 
            market={selectedMarket}
            data={anchorData[selectedMarket]}
          />
        </main>
      </div>

      <footer className="app-footer">
        <p>Available Markets: {markets.length} | Developed by Shubham Srivastav</p>
      </footer>
    </div>
  );
}

export default App;
