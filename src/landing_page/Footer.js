import React from "react";

function Footer() {
    return (
        <div className="border-top py-5" style={{backgroundColor:"rgb(208,222,232)"}}>
            
            <div className="container">

                <div className="row">

                    <div className="col">
                        <img
                            src="media/images/logo.svg"
                            alt=""
                            className="mb-4"
                            style={{width:"10rem"}}
                        />

                        <p className="text-muted">
                            &copy;2010 - 2024, Not Zerodha Broking Ltd.
                        </p>

                        <p className="text-muted">
                            All rights reserved.
                        </p>
                    </div>

                    <div className="col">
                        <p className="fw-semibold">Company</p>

                        <ul className="list-unstyled text-muted">
                            <li><a href="#">About</a></li>
                            <li><a href="#">Products</a></li>
                            <li><a href="#">Pricing</a></li>
                            <li><a href="#">Referral programme</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Zerodha.tech</a></li>
                            <li><a href="#">Press & media</a></li>
                            <li><a href="#">Zerodha cares (CSR)</a></li>
                        </ul>
                    </div>

                    <div className="col">
                        <p className="fw-semibold">Support</p>

                        <ul className="list-unstyled text-muted">
                            <li><a href="#">Contact</a></li>
                            <li><a href="#">Support portal</a></li>
                            <li><a href="#">Z-Connect blog</a></li>
                            <li><a href="#">List of charges</a></li>
                            <li><a href="#">Downloads & resources</a></li>
                        </ul>
                    </div>

                    <div className="col">
                        <p className="fw-semibold">Account</p>

                        <ul className="list-unstyled text-muted">
                            <li><a href="#">Open an account</a></li>
                            <li><a href="#">Fund transfer</a></li>
                            <li><a href="#">60 day challenge</a></li>
                        </ul>
                    </div>

                </div>

                <div className="mt-5 text-muted" style={{fontSize:"0.9rem"}}>

                    <p>
                        Zerodha Broking Ltd.: Member of NSE & BSE –
                        SEBI Registration no.: INZ000031633
                        CDSL: Depository services through Zerodha Securities Pvt. Ltd.
                    </p>

                    <p>
                        Registered Address: Zerodha Broking Ltd.,
                        #153/154, 4th Cross, Dollars Colony,
                        Bengaluru - 560078, Karnataka, India.
                    </p>

                </div>

            </div>
        </div>
    );
}

export default Footer;