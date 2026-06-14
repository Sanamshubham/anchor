import React, { useState, useMemo } from 'react';
import '../styles/SearchBox.css';

function SearchBox({ markets, selectedMarket, onSelectMarket }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMarkets = useMemo(() => {
    return markets.filter(market =>
      market.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [markets, searchTerm]);

  return (
    <aside className="search-box">
      <div className="search-input-container">
        <input
          type="text"
          placeholder="🔍 Search market name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="markets-list">
        <h3>📍 Available Markets</h3>
        {filteredMarkets.length > 0 ? (
          <ul>
            {filteredMarkets.map((market) => (
              <li
                key={market}
                className={`market-item ${selectedMarket === market ? 'active' : ''}`}
                onClick={() => {
                  onSelectMarket(market);
                  setSearchTerm('');
                }}
              >
                <span className="market-emoji">
                  {market}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="no-results">No markets found</p>
        )}
      </div>
    </aside>
  );
}

export default SearchBox;
