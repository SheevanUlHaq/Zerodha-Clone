import React from "react";

function Education(){
    return (
        <div className="container pt-5 pb-5">
            <div className="row">
                <div className="col">
                    <img src="media/images/education.svg"></img>
                </div>

                <div className="col">
                    <div className="fs-2 fw-semibold">Free and open market education</div>

                    <div className="mt-5">
                        <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                        <a href="">Varsity <i className="fa-solid fa-right-long"></i></a>
                    </div>
                    <div className="mt-5">
                        <p>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                        <a href="">TradingQ&A <i className="fa-solid fa-right-long"></i></a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Education;