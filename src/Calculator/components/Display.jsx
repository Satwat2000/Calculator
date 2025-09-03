import React from "react";

const Display = (props) => {
  return (
    <div className="display-container">
      {props.showResult && (
        <>
          <div className="display-exp text">{props?.expression}</div>
          <div className="text">{props?.result}</div>
        </>
      )}
      {!props.showResult && (
        <div className="display-input text">{props?.expression}</div>
      )}
    </div>
  );
};

export default Display;
