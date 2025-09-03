import React from "react";

const defaultFuncion = () => {
  console.log("button clicked");
};

const Button = ({
  btnContent,
  btnDetail,
  groupType = "group1",
  onClickHandler = defaultFuncion,
}) => {
  return (
    <div
      className={`button button-${groupType}`}
      onClick={() => onClickHandler(btnDetail.value, btnDetail.type)}
    >
      {btnContent}
    </div>
  );
};

export default Button;
