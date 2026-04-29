import React from "react";

const Hobby = (props) => {
    const { index, name } = props;

    const getStyle = () => {
    // Top 3 (highlighted)
    if (index < 3) {
      return {
        background: "linear-gradient(135deg, #4CAF50, #81C784)",
        color: "white",
      };
    }

    // Middle group
    if (index < 7) {
      return {
        background: "linear-gradient(135deg, #2196F3, #64B5F6)",
        color: "white",
      };
    }

    // Last items
    return {
      background: "linear-gradient(135deg, #2196F3, #64B5F6)",
      color: "white",
    };
  };

  const hobbyStyle = {
    ...getStyle(),
    padding: "20px",
    width: "160px",
    textAlign: "center",
    borderRadius: "12px",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  };

  return (
    <h1
      style={hobbyStyle}
      onMouseEnter={(e) => {
        e.target.style.transform = "scale(1.1)";
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = "scale(1)";
      }}
    >
      {name}
    </h1>
  );
};
   

export default Hobby;


