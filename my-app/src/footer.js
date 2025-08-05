import React from "react";

function Footer() {
  return (
    <div className="Footer" style={styles.footerContainer}>
      <div style={styles.card}>
        <h4>About</h4>
        <p style={styles.text}>
          Imported cars are vehicles brought into a country from another nation
          for sale or personal use, requiring adherence to strict local
          regulations, including right-hand drive conversion, safety standards,
          and payment of high customs duties and taxes.
        </p>
      </div>

      <div style={styles.card}>
        <h4>Future</h4>
        <ul style={styles.list}>
          <li>Electrification</li>
          <li>Autonomous Driving</li>
          <li>Changing Consumer Needs</li>
          <li>Connected and Software-Defined Vehicles</li>
        </ul>
      </div>

      <div style={styles.card}>
        <h4>Informations</h4>
        <ul style={styles.list}>
          <li>About</li>
          <li>Contact</li>
          <li>Terms</li>
          <li>Privacy</li>
        </ul>
      </div>
    </div>
  );
}

const styles = {
  footerContainer: {
    display: "flex",
    justifyContent: "space-between",
    padding: "40px 80px",
    backgroundColor: "#303333ff",
    flexWrap: "wrap",
    gap: "20px",
  },
  card: {
    flex: "1",
    minWidth: "250px",
    maxWidth: "300px",
    padding: "20px",
    backgroundColor: "#878b8fff",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    display: "flex",                  
    flexDirection: "column",         
    alignItems: "center",            
  },
  list: {
    listStyleType: "none",
    padding: 0,
    margin: 0,
    lineHeight: "1.8",
  },
  text: {
    lineHeight: "1.6",
    marginTop: "10px",
  },
};

export default Footer;
