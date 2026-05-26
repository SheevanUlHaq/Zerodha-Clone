import React from "react";

function Universe() {
  return (
    <div className="container p-5">

      <div className="row text-center mb-5">
        <h1>The Zerodha Universe</h1>
        <p className="text-muted">
          Extend your trading and investment experience even further with our
          partner platforms.
        </p>
      </div>

      <div className="row text-center">

        <div className="col-4 p-3">
          <div className="mb-5">
            <img
              src="media/images/smallcaseLogo.png"
              alt="smallcase"
              className="partner-img"
            />
            <p className="text-muted mt-3">
              Thematic investment platform
            </p>
          </div>

          <div>
            <img
              src="media/images/zerodhaFundhouse.png"
              alt="Fund House"
              className="partner-img"
            />
            <p className="text-muted mt-3">
              Asset management
            </p>
          </div>
        </div>

        <div className="col-4 p-3">
          <div className="mb-5">
            <img
              src="media/images/streakLogo.png"
              alt="Streak"
              className="partner-img"
            />
            <p className="text-muted mt-3">
              Algo & strategy platform
            </p>
          </div>

          <div>
            <img
              src="media/images/goldenPiLogo.png"
              alt="GoldenPi"
              className="partner-img"
            />
            <p className="text-muted mt-3">
              Bonds trading platform
            </p>
          </div>
        </div>

        <div className="col-4 p-3">
          <div className="mb-5">
            <img
              src="media/images/sensibullLogo.svg"
              alt="Sensibull"
              className="partner-img"
            />
            <p className="text-muted mt-3">
              Options trading platform
            </p>
          </div>

          <div>
            <img
              src="media/images/dittoLogo.png"
              alt="Ditto"
              className="partner-img"
            />
            <p className="text-muted mt-3">
              Insurance platform
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Universe;