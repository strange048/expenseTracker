import { useContext } from "react";
import expenseContext from "../Context";

const TransactionList = () => {
  const { mainList, setList } = useContext(expenseContext);

  const handleDelete = (id) => {
    setList(mainList.filter((item) => item.id !== id));
  };

  if (mainList.length === 0) {
    return (
      <div className="container mt-4 text-center">
        <p>No Transactions Yet</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h4>Transaction List</h4>

      <ul className="list-group">
        {mainList.map((item) => (
          <li
            key={item.id}
            className="list-group-item d-flex justify-content-between"
          >
            <div>
              ₹ {item.amount} | <span className={item.type === "Income" ? "text-success" : "text-danger"}>{item.type}</span>| {item.category} | {item.date} 
            </div>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => handleDelete(item.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;
