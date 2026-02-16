import React from "react";

const expenseContext = React.createContext({
  mainList: [],
  setList: () => {},
});

export default expenseContext