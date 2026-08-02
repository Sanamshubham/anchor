import React, { useState } from 'react';
import { anchorData } from './data/data.js';
import { f3GuidelineData } from './data/f3Data.js';
import AnchorDetails from './components/AnchorDetails';
import SearchBox from './components/SearchBox';
import './App.css';

function App() {
  const initialMarket = Object.keys(anchorData)[0] || '';
  const [selectedMarket, setSelectedMarket] = useState(initialMarket);
  const [showF3Guideline, setShowF3Guideline] = useState(false);
  const markets = Object.keys(anchorData);

  const handleSelectMarket = (market) => {
    setSelectedMarket(market);
    setShowF3Guideline(false);
  };

  const handleSelectF3Guideline = () => {
    setShowF3Guideline(true);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>⚓ OSP Guidelines</h1>
        <p>Search Update specifications by market</p>
      </header>

      <div className="app-container">
        <SearchBox 
          markets={markets}
          selectedMarket={selectedMarket}
          onSelectMarket={handleSelectMarket}
          onSelectF3Guideline={handleSelectF3Guideline}
          showF3Guideline={showF3Guideline}
        />

        <main className="main-content">
          {showF3Guideline ? (
            <div className="anchor-details">
              <div className="market-header">
                <h2>📋 {f3GuidelineData.title}</h2>
                <p className="market-description">{f3GuidelineData.description}</p>
              </div>

              <div className="details-grid">
                {f3GuidelineData.sections.map((section, sectionIndex) => (
                  <section key={sectionIndex} className="detail-section">
                    <h3>{section.title}</h3>
                    <div className="detail-cards">
                      {section.items.map((item, itemIndex) => {
                        const renderCode = (value) => {
                          if (Array.isArray(value)) {
                            return value.map((line, index) => (
                              <span key={index} style={{ display: 'block' }}>{line}</span>
                            ));
                          }

                          if (typeof value === 'string' && value.includes('\n')) {
                            return value.split('\n').map((line, index) => (
                              <span key={index} style={{ display: 'block' }}>{line}</span>
                            ));
                          }

                          return value;
                        };

                        return (
                          <div key={itemIndex} className="detail-card other-card">
                            <div className="detail-icon">{item.icon}</div>
                            <div className="detail-content">
                              <h4>{item.heading}</h4>
                              <p className="detail-code">{renderCode(item.code)}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          ) : (
            <AnchorDetails 
              market={selectedMarket}
              data={anchorData[selectedMarket]}
            />
          )}
        </main>
      </div>

      <footer className="app-footer">
        <p>Available Markets: {markets.length} | Developed by Shubham Srivastav</p>
      </footer>
    </div>
  );
}

export default App;
