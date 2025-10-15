import React, { useState } from 'react';
import ListView from './components/ListView';
import DetailView from './components/DetailView';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('list'); // 'list' or 'detail'
  const [selectedItem, setSelectedItem] = useState(null);

  const handleItemClick = (index) => {
    setSelectedItem(index);
    setCurrentView('detail');
  };

  const handleBack = () => {
    setCurrentView('list');
    setSelectedItem(null);
  };

  return (
    <div className="app">
      {currentView === 'list' ? (
        <ListView onItemClick={handleItemClick} />
      ) : (
        <DetailView onBack={handleBack} />
      )}
    </div>
  );
}

export default App;