import React from "react";

function Hero() {
  return (
    <div
      id="supportWrapper"
      style={{
        backgroundColor: "rgb(81, 122, 171)",
        color: "white",
        padding: "50px 100px",
      }}
    >
      <div className="row mb-5">
        <div className="col-6">
          <h4>Support Portal</h4>
        </div>

        <div className="col-6 text-end">
          <a href="#" style={{ color: "white" }}>
            Track Tickets
          </a>
        </div>
      </div>

      <div className="row">
        <div className="col-6">
          <h2
            style={{
              fontSize: "35px",
              lineHeight: "1.5",
              marginBottom: "30px",
            }}
          >
            Search for an answer or browse help topics to create a ticket
          </h2>

          <input
            type="text"
            placeholder="Eg: how do I activate F&O, why is my order getting rejected..."
            className="form-control p-3"
          />

          <div className="mt-4">
            <a href="#" className="me-3 text-white">
              Track account opening
            </a>

            <a href="#" className="me-3 text-white">
              Track segment activation
            </a>

            <a href="#" className="me-3 text-white">
              Intraday margins
            </a>

            <a href="#" className="text-white">
              Kite user manual
            </a>
          </div>
        </div>

        <div className="col-6 ps-5">
          <h2>Featured</h2>

          <ol style={{ lineHeight: "2.5" }}>
            <li>
              <a href="#" className="text-white">
                Current Takeovers and Delisting – January 2024
              </a>
            </li>

            <li>
              <a href="#" className="text-white">
                Latest Intraday leverages – MIS & CO
              </a>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}

export default Hero;
