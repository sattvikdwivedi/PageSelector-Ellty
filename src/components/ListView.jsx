import React, { useState } from 'react';
import Checkbox from './Checkbox';
import './ListView.css';

const ListView = ({ onItemClick }) => {
  const [checkedItems, setCheckedItems] = useState([
    false, false, true, true, true, true, true, false
  ]);

  const [activeItem, setActiveItem] = useState(3); // 4th item is active (index 3)

  const toggleCheck = (index, e) => {
    const newCheckedItems = [...checkedItems];
    newCheckedItems[index] = !newCheckedItems[index];
    setCheckedItems(newCheckedItems);
  };

  const handleItemClick = (index) => {
    setActiveItem(index);
    onItemClick(index);
  };

  return (
    <div className="list-view-container">
      {checkedItems.map((checked, index) => (
        <div 
          key={index}
          className="list-item-wrapper"
        >
          <div 
            className={`list-item ${index === activeItem ? 'active' : ''}`}
            onClick={() => handleItemClick(index)}
          >
            <span className="list-item-text">All pages</span>
            <Checkbox 
              checked={checked} 
              onChange={(e) => toggleCheck(index, e)}
            />
          </div>
          {index === activeItem && (
            <div className="list-item-size-indicator">
              370 × 42
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ListView;