import React from "react";

function Hero(){
    return(
        <div className="container">
            <div className="row text-center border-bottom p-5 my-5">
                <h1>Pricing</h1>
                <p className="text-muted pb-3">Free equity investments and flat &#8377;20 traday and F&O trades </p>
            </div>
            <div className="row p-5 text-center">
                <div className="col p-5">
                    <img src="media/images/pricing0.svg"></img>
                    <h2 className="fs-3 pb-1">Free equity delivery</h2>
                    <p>All equity delivery investments (NSE, BSE), are absolutely free – ₹ 0 brokerage.</p>
                </div>
                <div className="col p-5">
                    <img src="media/images/pricingEquity.svg"></img>
                    <h2 className="fs-3 pb-1">Intraday and F&O trades</h2>
                    <p>Flat Rs. 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades.</p>
                </div>
                <div className="col p-5">
                    <img src="media/images/pricingMF.svg"></img>
                    <h2 className="fs-3 pb-1">Free direct mutual funds</h2>
                    <p>All direct mutual fund investments are absolutely free.</p>
                </div>
            </div>
        </div>
    );
}

export default Hero; 