import React from "react";
import { Link } from "react-router-dom";
import HomePage from "./home/HomePage";

function NotFound(){
    return(
        <div className="container text-center p-5">
            <h2>Page not found</h2>
            <p className="text-muted mb-5">
                Sorry, the page you are looking for does not exist 
                or may have been moved.
            </p>

            <Link to="/" className="btn btn-primary">Go to Home Page</Link>
        </div>

    )
}

export default NotFound;