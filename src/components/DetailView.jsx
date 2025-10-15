import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Checkbox from './Checkbox';
import './DetailView.css';

const DetailView = ({ onBack }) => {
  const [selectedPages, setSelectedPages] = useState({
    all: false,
    page1: false,
    page2: false,
    page3: false,
    page4: false
  });

  const togglePage = (page) => {
    if (page === 'all') {
      const newValue = !selectedPages.all;
      setSelectedPages({
        all: newValue,
        page1: newValue,
        page2: newValue,
        page3: newValue,
        page4: newValue
      });
    } else {
      const newSelected = { ...selectedPages, [page]: !selectedPages[page] };
      const allPagesSelected = newSelected.page1 && newSelected.page2 && 
                                newSelected.page3 && newSelected.page4;
      newSelected.all = allPagesSelected;
      setSelectedPages(newSelected);
    }
  };

  const handleDone = () => {
    const selected = Object.entries(selectedPages)
      .filter(([key, value]) => value && key !== 'all')
      .map(([key]) => key.replace('page', 'Page '));
    
    if (selected.length > 0) {
      alert(`Selected: ${selected.join(', ')}`);
    } else {
      alert('No pages selected');
    }
  };

  return (
    <div className="detail-view-container">
      <div className="detail-view-header">
        <button className="detail-view-back" onClick={onBack}>
          <ArrowLeft size={16} />
          Back to list
        </button>
      </div>

      {/* All Pages */}
      <div className="detail-all-pages" onClick={() => togglePage('all')}>
        <span className="detail-all-pages-text">All pages</span>
        <Checkbox 
          checked={selectedPages.all} 
          onChange={() => togglePage('all')}
        />
      </div>

      {/* Individual Pages */}
      <div className="detail-pages-list">
        <div className="detail-page-item" onClick={() => togglePage('page1')}>
          <div className="detail-page-left">
            <span className="detail-page-text">Page 1</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>

            <Checkbox 
              checked={selectedPages.page1} 
              onChange={() => togglePage('page1')}
            />
          </div>
        </div>

        <div className="detail-page-item" onClick={() => togglePage('page2')}>
          <span className="detail-page-text">Page 2</span>
          <Checkbox 
            checked={selectedPages.page2} 
            onChange={() => togglePage('page2')}
          />
        </div>

        <div className="detail-page-item" onClick={() => togglePage('page3')}>
          <span className="detail-page-text">Page 3</span>
          <Checkbox 
            checked={selectedPages.page3} 
            onChange={() => togglePage('page3')}
          />
        </div>

        <div className="detail-page-item" onClick={() => togglePage('page4')}>
          <span className="detail-page-text">Page 4</span>
          <Checkbox 
            checked={selectedPages.page4} 
            onChange={() => togglePage('page4')}
          />
        </div>
      </div>

      {/* Done Button */}
      <button className="detail-done-button" onClick={handleDone}>
        Done
      </button>
    </div>
  );
};

export default DetailView;