import { useState, useContext } from "react";
import { v4 as uuid } from "uuid";
import expenseContext from "../Context";
import Header from "../Header";
import TransactionList from "../TransactionList";

const TransactionForm = () => {
  const [type, setType] = useState("Income");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const { mainList, setList } = useContext(expenseContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    const transactionData = {
      id: uuid(),
      type,
      amount: Number(amount),
      description,
      category,
      date,
    };

    setList([...mainList, transactionData]);

    setAmount("");
    setDescription("");
    setCategory("");
    setDate("");

    setType("Income");
  };

  return (
    <div>
      <Header />
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow p-4">
              <h4 className="text-center mb-4">Add Transaction</h4>

              <form onSubmit={handleSubmit}>
                <div className="mb-3 text-center">
                  <div className="btn-group w-100">
                    <button
                      type="button"
                      className={`btn ${type === "Income" ? "btn-success" : "btn-outline-success"}`}
                      onClick={() => setType("Income")}
                    >
                      Income
                    </button>

                    <button
                      type="button"
                      className={`btn ${type === "Expense" ? "btn-danger" : "btn-outline-danger"}`}
                      onClick={() => setType("Expense")}
                    >
                      Expense
                    </button>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Amount</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Description (Optional)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Category</label>
                  <select
                    className="form-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  >
                    <option value="">Select category</option>
                    <option>Business</option>
                    <option>Salary</option>
                    <option>Investment</option>
                    <option>Others</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Select Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-primary">
                    Add Transaction
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <TransactionList />
    </div>
  );
};

export default TransactionForm;
