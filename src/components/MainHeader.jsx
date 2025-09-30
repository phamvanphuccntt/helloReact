import React from 'react';
import { FaSearch, FaCalendarAlt, FaChevronDown } from 'react-icons/fa'; // Dùng react-icons cho tiện lợi

const MainHeader = () => {
  return (
    <div className="main-header">
      <div className="content-wrapper">
        <img src="https://i.imgur.com/MK3eW3As.jpg" alt="Vinmec Logo" className="logo" />
        <div className="search-container">
          <FaSearch className="search-icon" />
          <input type="text" placeholder="Tìm kiếm..." />
        </div>
        <div className="actions">
          <FaCalendarAlt className="action-icon" />
          <div className="language-selector">
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/21/Flag_of_Vietnam.svg" alt="Vietnam Flag" />
            <FaChevronDown />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainHeader;