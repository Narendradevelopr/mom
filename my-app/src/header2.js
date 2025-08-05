import React from "react";

function Header2() {
  return (
    <div className="header2" style={styles.header2}>
      <img
        src="https://images.hindustantimes.com/auto/img/2022/10/17/600x338/Nissan_X-Trail-2022_1665994845216_1665994845372_1665994845372.jpg"
        alt="car"
        className="img"
        style={styles.img}
      />
    </div>
  );
}

const styles = {
  header2: {
    backgroundColor: "lightblue",
    width: "100%",
    padding: "20px 0",
    display: "flex",
    justifyContent: "center",
  },
  img: {
    width: "90%",
    maxWidth: "800px",
    height: "auto",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
  },
};

export default Header2;
