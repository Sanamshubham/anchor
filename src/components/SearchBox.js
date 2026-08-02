import React, { useState, useMemo } from 'react';
import '../styles/SearchBox.css';

function SearchBox({ markets, selectedMarket, onSelectMarket, onSelectF3Guideline, showF3Guideline }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMarkets = useMemo(() => {
    return markets.filter(market =>
      market.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [markets, searchTerm]);

  const selectedValue = filteredMarkets.includes(selectedMarket) ? selectedMarket : '';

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
        {searchTerm && (
          <button
            type="button"
            className="clear-button"
            onClick={() => setSearchTerm('')}
          >
            ✕
          </button>
        )}
      </div>

      <div className="markets-list">
        <h3>📍 Available Markets</h3>
        {filteredMarkets.length > 0 ? (
          <select
            className="market-select"
            value={selectedValue}
            onChange={(e) => {
              onSelectMarket(e.target.value);
              setSearchTerm('');
            }}
          >
            <option value="" disabled>
              Select market...
            </option>
            {filteredMarkets.map((market) => (
              <option key={market} value={market}>
                {market}
              </option>
            ))}
          </select>
        ) : (
          <p className="no-results">No markets found</p>
        )}
      </div>

      <button
        type="button"
        className={`guideline-card ${showF3Guideline ? 'active' : ''}`}
        onClick={onSelectF3Guideline}
      >
        <h3>F3 Guideline</h3>
        {/* <p>EVQI NOTE / F3 should be followed for all markets except West. For West, use an EVQI list or Excel sheet.</p>
        <p>Capture these details in misc notes named <strong>EVQI Details</strong> in IQ and field notes in QGIS, and attach pictures in TI.</p> */}
      </button>
    </aside>
  );
}

export default SearchBox;
