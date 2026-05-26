import React from "react";
import { Link } from "react-router-dom";

function Navbar(){
    return(
        <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom sticky-top">
            <div className="container-fluid">
                <Link to="/" >
                    <img src="media/images/logo.svg" className="px-5" style={{width:"15rem"}}></img>
                </Link>
                <div className="collapse navbar-collapse px-5 mx-5" id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link  mx-3" to="/signup" style={{fontSize:"1.2rem"}}>SignUp</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link  mx-3" to="/about" style={{fontSize:"1.2rem"}}>About</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link  mx-3" to="/products" style={{fontSize:"1.2rem"}}>Products</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link  mx-3" to="/pricing" style={{fontSize:"1.2rem"}}>Pricing</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link  mx-3" to="/support" style={{fontSize:"1.2rem"}}>Support</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;