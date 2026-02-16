import React, { useContext } from "react";
import expenseContext from "../Context";

const Recent = () => {
  const { mainList } = useContext(expenseContext);
  const recentTransactions = mainList.slice(-5);
  return (
    <div className="container mt-4">

      
      <div className="card mt-4">
        <div className="card-body">
          <h5>Recent Transactions</h5>

          {recentTransactions.length === 0 ? (
            <p>No transactions yet</p>
          ) : (
            <ul className="list-group ">
              {recentTransactions.map((item) => (
                <li
                  key={item.id}
                  className="list-group-item d-flex justify-content-between"
                >
                  <span>
                    {item.category} | {item.date}
                  </span> 
                 {item.description&& <span>{item.description}</span>}

                  <span
                    className={
                      item.type === "Income"
                        ? "text-success"
                        : "text-danger"
                    }
                  >
                    ₹ {item.amount}
                  </span>
                </li>
              ))}
            </ul>
          )}

        </div>
      </div>

    </div>
  );
};

export default Recent;
