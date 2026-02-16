import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie"

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate()
  const onLogout = ()=>{
  Cookies.remove("jwt_token")
  navigate("/login")
  }

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">

       
        <Link className="navbar-brand" to="/">
          <img
            src="https://res.cloudinary.com/dgzksmwpz/image/upload/v1771136544/Screenshot_2026-02-15_115204_sgp8xd.png"
            alt="logo"
            height="50"
          />
        </Link>


        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

       
        <div className="collapse navbar-collapse" id="navbarContent">

          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

    
            <li className="nav-item">
              <Link
                to="/"
                className={
                  location.pathname === "/"
                    ? "nav-link active"
                    : "nav-link"
                }
              >
                Home
              </Link>
            </li>

            
            <li className="nav-item">
              <Link
                to="/transactions"
                className={
                  location.pathname === "/transactions"
                    ? "nav-link active"
                    : "nav-link"
                }
              >
                Transactions
              </Link>
            </li>

          </ul>

          
          <button className="btn btn-outline-primary" onClick={onLogout}>
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Header;
