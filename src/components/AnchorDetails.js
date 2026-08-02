import React from 'react';
import '../styles/AnchorDetails.css';

function AnchorDetails({ market, data }) {
  if (!data) {
    return <div className="no-data">No data available</div>;
  }

  const groupByType = (details) => {
    const groups = {
      sizing: [],
      anchor: [],
      downguy: [],
      guideline: [],
      other: []
    };

    const inferType = (detail) => {
      if (detail.type) {
        return detail.type;
      }

      const text = `${detail.title || ''} ${detail.code || ''} ${detail.description || ''}`.toLowerCase();

      if (text.includes('anchor')) {
        return 'anchor';
      }

      if (text.includes('down guy') || text.includes('downguy')) {
        return 'downguy';
      }

      if (text.includes('guy size')) {
        return 'sizing';
      }

      return 'guideline';
    };

    details.forEach(detail => {
      const type = inferType(detail);

      if (type === 'anchor') {
        groups.anchor.push(detail);
      } else if (type === 'downguy') {
        groups.downguy.push(detail);
      } else if (type === 'sizing') {
        groups.sizing.push(detail);
      } else {
        groups.other.push(detail);
      }
    });

    return groups;
  };

  const groups = groupByType(data.details);

  return (
    <div className="anchor-details">
      <div className="market-header">
        <h2>{data.emoji} {market}</h2>
        <p className="market-description">{data.description}</p>
      </div>

      <div className="details-grid">
        {/* Sizing Guidelines */}
        {groups.sizing.length > 0 && (
          <section className="detail-section">
            <h3>📏 Guy Sizing Guidelines</h3>
            <div className="detail-cards">
              {groups.sizing.map((detail, idx) => (
                <div key={idx} className="detail-card sizing-card">
                  <div className="detail-icon">{detail.icon}</div>
                  <div className="detail-content">
                    <h4>{detail.title}</h4>
                    <p className="detail-code">{detail.code}</p>
                    <p className="detail-description">{detail.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Anchors */}
        {groups.anchor.length > 0 && (
          <section className="detail-section">
            <h3>🔗 Anchors</h3>
            <div className="detail-cards">
              {groups.anchor.map((detail, idx) => (
                <div key={idx} className="detail-card anchor-card">
                  <div className="detail-icon">{detail.icon}</div>
                  <div className="detail-content">
                    <h4>{detail.title}</h4>
                    <p className="detail-code">{detail.code}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Down Guy */}
        {groups.downguy.length > 0 && (
          <section className="detail-section">
            <h3>📍 Down Guy</h3>
            <div className="detail-cards">
              {groups.downguy.map((detail, idx) => (
                <div key={idx} className="detail-card downguy-card">
                  <div className="detail-icon">{detail.icon}</div>
                  <div className="detail-content">
                    <h4>{detail.title}</h4>
                    <p className="detail-code">{detail.code}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Market Guidelines */}
        {groups.guideline.length > 0 && (
          <section className="detail-section">
            <h3>📋 Market Guidelines</h3>
            <div className="detail-cards">
              {groups.guideline.map((detail, idx) => (
                <div key={idx} className="detail-card other-card">
                  <div className="detail-icon">{detail.icon}</div>
                  <div className="detail-content">
                    <h4>{detail.title}</h4>
                    <p className="detail-code">{detail.code}</p>
                    <p className="detail-description">{detail.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Other Details */}
        {groups.other.length > 0 && (
          <section className="detail-section">
            <h3>📋 Other Details</h3>
            <div className="detail-cards">
              {groups.other.map((detail, idx) => (
                <div key={idx} className="detail-card other-card">
                  <div className="detail-icon">{detail.icon}</div>
                  <div className="detail-content">
                    <h4>{detail.title}</h4>
                    <p className="detail-code">{detail.code}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default AnchorDetails;
