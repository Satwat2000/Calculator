import { useEffect, useState } from "react";

const initialState = {
  result: null,
  expression: "0",
};

const useCalculaor = (props) => {
  const [state, setState] = useState(initialState);

  const onButtonClickHandler = (key, value, type) => {
    setState((prevState) => {
      console.log("apple", key, value, type);
      let exp = prevState.expression;
      let finalExp = "";
      if (type === "memFunc") {
        if (value === "clear") {
          return { ...prevState, result: null, expression: "0" };
        } else {
          let newExpression = exp ? exp.substring(0, exp.length - 1) : exp;
          return {
            ...prevState,
            result: null,
            expression: newExpression === "" ? "0" : newExpression,
          };
        }
      } else if (exp === "0") {
        return {
          ...prevState,
          result: null,
          expression: value,
        };
      } else if (value === "equal") {
        try {
          return {
            ...prevState,
            result: eval(prevState.expression),
          };
        } catch {
          return {
            ...prevState,
            result: "ERROR",
          };
        }
      } else if (type === "number") {
        try {
          let newExpression = `${exp}${value}`;
          eval(newExpression);
          return { ...prevState, result: null, expression: newExpression };
        } catch (e) {
          console.error(e);
          return { ...prevState };
        }
      } else if (["+", "-", "*", "/", "%", "."].includes(exp[exp.length - 1])) {
        return {
          ...prevState,
          result: null,
          expression: exp.substring(0, exp.length - 1) + value,
        };
      } else {
        return {
          ...prevState,
          result: null,
          expression: exp + value,
        };
      }
    });
  };

  return {
    onButtonClickHandler,
    result: state.result,
    expression: state.expression,
  };
};

export default useCalculaor;
