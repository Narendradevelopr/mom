import React, { useRef, useState } from "react";
import Header from "./header";
import Header2 from "./header2";
import Center from "./senter";
import Footer from "./footer";
import CarRentalForm from "./loginForm"; 

function App() {
  const Home = useRef(null);
  const aboutRef = useRef(null);
  const footerRef = useRef(null);

  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const scrollToHome = () => {
    Home.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    aboutRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToFooter = () => {
    footerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const openLoginModal = () => {
    setIsLoginOpen(true);
  };

  const closeLoginModal = () => {
    setIsLoginOpen(false);
  };

  return (
    <div>
      <Header
        scroolingToHome={scrollToHome}
        scrollToAbout={scrollToAbout}
        scrollToContact={scrollToFooter}
        onLoginClick={openLoginModal}
      />
      <div ref={Home}>
        <Header2 />
      </div>

      <div ref={aboutRef}>
        <Center />
      </div>

      <div ref={footerRef}>
        <Footer />
      </div>

      {isLoginOpen && (
        <div style={modalStyles.overlay}>
          <div style={modalStyles.modal}>
            <button onClick={closeLoginModal} style={modalStyles.closeBtn}>×</button>
            <CarRentalForm />
          </div>
        </div>
      )}
    </div>
  );
}

const modalStyles = {
  overlay: {
    position: "fixed",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2000,
  },
  modal: {
    position: "relative",
  },
  closeBtn: {
    position: "absolute",
    top: "10px",
    right: "15px",
    fontSize: "20px",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: "#333",
  },
};



export default App;
