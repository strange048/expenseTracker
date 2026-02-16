import React, { useContext } from "react";
import Header from "../Header";
import Recent from "../Recent"
import expenseContext from "../Context";

const Home = () => {
  const { mainList } = useContext(expenseContext);

  let totalIncome = 0;
  let totalExpense = 0;

  mainList.forEach((item) => {
    if (item.type === "Income") {
      totalIncome += item.amount;
    } else {
      totalExpense += item.amount;
    }
  });

  const totalBalance = totalIncome - totalExpense;

  return (
    <div className="m-2">
      <Header />

      <div className="row mt-4 g-3">
        <div className="col-md-4">
          <div className="card text-bg-success">
            <div className="card-body">
              <h5>Total Income</h5>
              <h3>₹ {totalIncome}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-bg-danger">
            <div className="card-body">
              <h5>Total Expenses</h5>
              <h3>₹ {totalExpense}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-bg-primary">
            <div className="card-body">
              <h5>Total Balance</h5>
              <h3>₹ {totalBalance}</h3>
            </div>
          </div>
        </div>
      </div>

      <Recent/>
    </div>
  );
};

export default Home;
