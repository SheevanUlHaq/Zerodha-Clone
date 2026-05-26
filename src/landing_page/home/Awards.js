import React from "react";

function Awards(){
    return (
        <div className="container p-5">
            <div className="row" p-5>
                <div className="col p-5">
                    <img src="media/images/largestBroker.svg" alt="Home-Awards Image"></img>
                </div>
                <div className="col p-5">
                    <div className="row mb-5">
                        <h1 className="mb-3 mt-3">Largest stock broker in India</h1>
                        <p>2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
                    </div>
                    <div className="row mt-5">
                        <div className="col">
                            <ul>
                                <li className="m-1">Futures and Options</li>
                                <li className="m-1">Commodity derivatives</li>
                                <li className="m-1">Currency derivatives</li>
                            </ul>
                        </div>
                        <div className="col">
                            <ul>
                                <li className="m-1">Stocks & IPOs</li>
                                <li className="m-1">Direct mutual funds</li>
                                <li className="m-1">Bonds and Govt. Securities</li>
                            </ul>
                        </div>
                    </div>
                    <div className="row mt-3">
                        <img src="media/images/pressLogos.png" alt="Home-Press Image"></img>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Awards;