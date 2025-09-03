import React from "react";
import "./style.css";
import Display from "./Display";
import Button from "./Button";
import useCalculaor from "../hooks/useCalculator";

const Calculator = (props) => {
  const { onButtonClickHandler, result, expression } = useCalculaor(props);
  const numberRow = [
    [
      { key: "calc", value: null, type: "modal" },
      { key: "0", value: 0, type: "number" },
      { key: ".", value: ".", type: "decimal" },
    ],
    [
      { key: "1", value: 1, type: "number" },
      { key: "2", value: 2, type: "number" },
      { key: "3", value: 3, type: "number" },
    ],
    [
      { key: "4", value: 4, type: "number" },
      { key: "5", value: 5, type: "number" },
      { key: "6", value: 6, type: "number" },
    ],
    [
      { key: "7", value: 7, type: "number" },
      { key: "8", value: 8, type: "number" },
      { key: "9", value: 9, type: "number" },
    ],
  ];

  const operatorGroup1 = [
    { key: "/", value: "/", type: "basicOp" },
    { key: "x", value: "*", type: "basicOp" },
    { key: "+", value: "+", type: "basicOp" },
    { key: "-", value: "-", type: "basicOp" },
    { key: "=", value: "equal", type: "basicOp" },
  ];

  const opratorGroup2 = [
    { key: "%", value: "+", type: "basicOp" },
    { key: "C", value: "clear", type: "memFunc" },
    { key: "del", value: "del", type: "memFunc" },
  ];

  return (
    <div className="calc-wrapper">
      <div className="calc-container calc-view-sm">
        <Display
          showResult={result !== null}
          result={result}
          expression={expression}
        />
        <div className="flex button-section">
          <div className="flex flex-col-rev">
            {numberRow.map((rowData, rowIndex) => (
              <div key={`rowIndex-${rowIndex}`} className="flex">
                {rowData.map((btnData, colIndex) => {
                  return (
                    <Button
                      key={`group1-${rowIndex}-${colIndex}`}
                      btnContent={btnData.key}
                      btnDetail={btnData}
                      groupType="group1"
                      onClickHandler={() =>
                        onButtonClickHandler(
                          btnData.key,
                          btnData.value,
                          btnData.type
                        )
                      }
                    />
                  );
                })}
              </div>
            ))}
            <div className="flex">
              {opratorGroup2.map((btnData, index) => (
                <Button
                  key={`group2-${index}}`}
                  btnContent={btnData.key}
                  btnDetail={btnData}
                  groupType={"group3"}
                  onClickHandler={() =>
                    onButtonClickHandler(
                      btnData.key,
                      btnData.value,
                      btnData.type
                    )
                  }
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col">
            {operatorGroup1.map((btnData, index) => (
              <Button
                key={`group3-${index}}`}
                btnContent={btnData.key}
                btnDetail={btnData}
                groupType={"group2"}
                onClickHandler={() =>
                  onButtonClickHandler(btnData.key, btnData.value, btnData.type)
                }
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
