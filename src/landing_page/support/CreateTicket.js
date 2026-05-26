import React from "react";

function CreateTicket() {
  return (
    <div className="container px-5 py-5 mt-5 mb-5">
      <div className="row">

        {/* Column 1 */}
        <div className="col-4 p-5">

          <h5 className="mb-4 fs-5">
            <i className="fa fa-plus-circle me-2"></i>
            Account Opening
          </h5>

          <p><a href="#" className="text-decoration-none fs-6">Online Account Opening</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Offline Account Opening</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Company, Partnership and HUF Account Opening</a></p>
          <p><a href="#" className="text-decoration-none fs-6">NRI Account Opening</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Charges at Zerodha</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Zerodha IDFC FIRST Bank 3-in-1 Account</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Getting Started</a></p>

          <div className="mt-5">
            <h5 className="mb-4 fs-5">
              <i className="fa fa-credit-card me-2"></i>
              Funds
            </h5>

            <p><a href="#" className="text-decoration-none fs-6">Adding Funds</a></p>
            <p><a href="#" className="text-decoration-none fs-6">Fund Withdrawal</a></p>
            <p><a href="#" className="text-decoration-none fs-6">Adding Bank Accounts</a></p>
            <p><a href="#" className="text-decoration-none fs-6">eMandates</a></p>
          </div>

        </div>

        {/* Column 2 */}
        <div className="col-4 p-5">

          <h5 className="mb-4 fs-5">
            <i className="fa fa-user me-2"></i>
            Your Zerodha Account
          </h5>

          <p><a href="#" className="text-decoration-none fs-6">Login Credentials</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Your Profile</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Account Modification</a></p>
          <p><a href="#" className="text-decoration-none fs-6">CMR & DP ID</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Nomination</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Transfer and Conversion of Shares</a></p>

          <div className="mt-5">

            <h5 className="mb-4 fs-5">
              <i className="fa fa-file-text me-2"></i>
              Console
            </h5>

            <p><a href="#" className="text-decoration-none fs-6">Portfolio</a></p>
            <p><a href="#" className="text-decoration-none fs-6">Corporate Actions</a></p>
            <p><a href="#" className="text-decoration-none fs-6">Funds Statement</a></p>
            <p><a href="#" className="text-decoration-none fs-6">Reports</a></p>

          </div>

        </div>

        {/* Column 3 */}
        <div className="col-4 p-5">

          <h5 className="mb-4 fs-5">
            <i className="fa fa-line-chart me-2"></i>
            Kite
          </h5>

          <p><a href="#" className="text-decoration-none fs-6">IPO</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Trading FAQs</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Margin / Leverage</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Charts and Orders</a></p>
          <p><a href="#" className="text-decoration-none fs-6">GTT Orders</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Basket Orders</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Kite API</a></p>
          <p><a href="#" className="text-decoration-none fs-6">Pi and Other Platforms</a></p>

          <div className="mt-5">

            <h5 className="mb-4 fs-5">
              <i className="fa fa-circle-o me-2"></i>
              Coin
            </h5>

            <p><a href="#" className="text-decoration-none fs-6">Understanding Mutual Funds</a></p>
            <p><a href="#" className="text-decoration-none fs-6">Coin App</a></p>
            <p><a href="#" className="text-decoration-none fs-6">About Coin</a></p>

          </div>

        </div>

      </div>
    </div>
  );
}

export default CreateTicket;