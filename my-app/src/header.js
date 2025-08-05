import React from "react";

function Header({ scrollToAbout, scrollToContact, scroolingToHome, onLoginClick }) {
  return (
    <nav className="header" style={styles.header}>
      <ul style={styles.ul}>
        <li style={styles.li} onClick={scroolingToHome}>Home</li>
        <li style={styles.li} onClick={scrollToAbout}>About</li>
        <li style={styles.li} onClick={scrollToContact}>Contact</li>
        <li style={styles.li} onClick={onLoginClick}>Login</li> 
      </ul>
    </nav>
  );
}

const styles = {
  header: {
    backgroundColor: "blue",
    padding: "10px 0",
    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  ul: {
    listStyle: "none",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "40px",
    padding: 0,
    margin: 0,
  },
  li: {
    color: "white",
    fontSize: "18px",
    cursor: "pointer",
    transition: "color 0.3s ease",
  },
};

export default Header;
