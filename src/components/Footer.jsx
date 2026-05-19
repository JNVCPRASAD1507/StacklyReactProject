import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        position: "fixed",
        bottom: "0",
        left: "0",

        width: "100%",

        /* Glass Morphism */
        background: "rgba(114, 109, 109, 0.77)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderTop: "1px solid rgba(255, 255, 255, 0.2)",

        boxShadow: "0 -4px 20px rgba(0,0,0,0.15)",

        textAlign: "center",
        padding: "12px 20px",
        color: "#000",

        zIndex: 1000,
      }}
    >
      <h3
        style={{
          margin: 0,
          fontSize: "15px",
          fontWeight: "700",
          letterSpacing: "1px",
        }}
      >
        StacklyTech
      </h3>

     <h4> <p
        style={{
          margin: "5px 0",
          fontSize: "11px",
          opacity: 0.9,
          fontFamily: "Arial, sans-serif",
          fontStyle: "italic",
        //   fontWeight: "bold"
        }}
      >
        Building modern digital experiences using React.js
      </p>
      </h4>

      <p
        style={{
          margin: 0,
          fontSize: "10px",
          opacity: 0.7,
        }}
      >
        © 2026 All Rights Reserved
      </p>
    </footer>
  );
};

export default Footer;