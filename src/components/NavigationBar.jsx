import React from 'react';

const NavigationBar = () => {
  const navItems = [
    'Chuyên khoa',
    'Hướng dẫn khách hàng',
    'Phát triển bền vững',
    'Về Vinmec',
    'Chuyên trang sức khoẻ',
  ];

  return (
    <nav className="navigation-bar">
      <div className="content-wrapper">
        {navItems.map((item, index) => (
          <a key={index} href={`#${item.toLowerCase().replace(/\s/g, '-')}`}>
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default NavigationBar;