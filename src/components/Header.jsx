import React from 'react';
import TopBar from './TopBar';
import MainHeader from './MainHeader';
import NavigationBar from './NavigationBar';
import './Header.css'; 

const Header = () => {
  return (
    <header className="site-header">
      <TopBar />
      <MainHeader />
      <NavigationBar />
    </header>
  );
};

export default Header;