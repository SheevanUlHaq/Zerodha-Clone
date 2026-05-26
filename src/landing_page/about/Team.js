import React from "react";

function Team(){
    return(
        <div className="container">
            <h1 className="text-center" style={{fontSize:"3rem"}}>People</h1>
            <div className="row">
                <div className="col p-5 text-muted text-center">
                    <img  className="rounded-circle mb-4" src="media/images/nithinKamath.jpg" style={{width:"17rem"}}/>
                    <p>Nithin Kamath<br/>Founder , CEO</p>
                </div>
                <div className="col p-5 mt-5 text-muted">
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
                    <p>He is a member of the SEBI Secondary Market Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
                    <p>Playing basketball is his zen.</p>
                    <p>Connect on <a href="#">Homepage</a> / <a href="#">TradingQnA</a> / <a href="#">Twitter</a></p>
                </div>
            </div>
        </div>
    );
}

export default Team; 