import React, { useState, useEffect } from 'react';
import './Popup.css';
import icon128 from '../../assets/img/icon-128.png';

const Popup = () => {
  const [currentTab, setCurrentTab] = useState(null);
  const [closeTab, setCloseTab] = useState(false);
  const [removeFromHistory, setRemoveFromHistory] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load preferences from chrome.storage
  useEffect(() => {
    Promise.all([
      new Promise((resolve) => {
        chrome.storage.sync.get('closeTab', (result) => {
          const value = result.closeTab === true; // Default to false if not set
          setCloseTab(value);
          resolve();
        });
      }),
      new Promise((resolve) => {
        chrome.storage.sync.get('removeFromHistory', (result) => {
          const value = result.removeFromHistory === true; // Default to false if not set
          setRemoveFromHistory(value);
          resolve();
        });
      }),
    ]).then(() => {
      setIsLoading(false);
    });
  }, []);

  // Get current tab info
  useEffect(() => {
    chrome.runtime.sendMessage({ action: 'getCurrentTab' }, (response) => {
      setCurrentTab(response.tab);
    });
  }, []);

  const handleCloseTabToggle = () => {
    const newValue = !closeTab;
    setCloseTab(newValue);
    chrome.storage.sync.set({ closeTab: newValue });
  };

  const handleRemoveFromHistoryToggle = () => {
    const newValue = !removeFromHistory;
    setRemoveFromHistory(newValue);
    chrome.storage.sync.set({ removeFromHistory: newValue });
  };

  // Handle opening incognito
  const handleOpenIncognito = () => {
    if (!currentTab) return;

    chrome.runtime.sendMessage(
      {
        action: 'openIncognito',
        url: currentTab.url,
        tabId: currentTab.id,
        closeTab,
        removeFromHistory,
      },
      (response) => {
        if (response && response.success) {
          // Close the popup after successful action
          window.close();
        }
      }
    );
  };

  if (isLoading) {
    return <div className="popup-container">Loading...</div>;
  }

  const isButtonDisabled = !currentTab;

  return (
    <div className="popup-container">
      <div className="popup-header">
        <img src={icon128} alt="favicon" className="header-favicon" />
        <h2>Go Incognito</h2>
      </div>

      <div className="popup-content">
        {currentTab ? (
          <>
            {/* Display current website */}
            <div className="website-info">
              <div className="favicon">
                <img
                  src={
                    currentTab.favIconUrl ||
                    'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3C/svg%3E'
                  }
                  alt="favicon"
                />
              </div>
              <div className="url-info">
                <div className="url-title">
                  {new URL(currentTab.url).hostname}
                </div>
                <div className="url-sub">
                  {new URL(currentTab.url).hostname}
                </div>
              </div>
            </div>

            {/* Toggles */}
            <div className="toggle-section">
              <div className="toggle-item">
                <div className="toggle-label">
                  <span className="toggle-title">Close the tab?</span>
                  <span className="toggle-description">
                    Remove current tab after switching
                  </span>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={closeTab}
                    onChange={handleCloseTabToggle}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="toggle-item">
                <div className="toggle-label">
                  <span className="toggle-title">
                    Remove site from history?
                  </span>
                  <span className="toggle-description">
                    Erase this visit from browser history
                  </span>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={removeFromHistory}
                    onChange={handleRemoveFromHistoryToggle}
                  />
                  <span className="slider"></span>
                </label>
              </div>
            </div>
          </>
        ) : (
          <div className="no-website">
            <p>No website detected</p>
            <p className="no-website-sub">
              Open a website to use this extension
            </p>
          </div>
        )}
      </div>

      {/* Button */}
      <button
        className={`open-button ${isButtonDisabled ? 'disabled' : ''}`}
        onClick={handleOpenIncognito}
        disabled={isButtonDisabled}
      >
        Open this tab in incognito
      </button>

      {/* Footer */}
      <div className="popup-footer">
        <span className="lang">EN</span>
      </div>
    </div>
  );
};

export default Popup;
