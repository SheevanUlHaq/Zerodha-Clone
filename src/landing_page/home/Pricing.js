import React from "react";

function Pricing(){
    return (
        <div className="container p-5 mb-5">
            <div className="row p-5">
                <div className="col-4">
                    <h2>Unbeatable pricing</h2>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href="">See Pricing <i class="fa-solid fa-right-long"></i></a>
                </div>
                <div className="col-3"></div>
                <div className="col-5 pricing-box text-center">
                    <div className="p-4" style={{border:"1px solid gray", width:"20rem"}}>
                        <h2 className="mb-5">₹0</h2>
                        <p>Free equity delivery and direct mutual funds</p>
                    </div>
                    <div className="p-4" style={{border:"1px solid gray", width:"20rem"}}>
                        <h2 className="mb-5">₹20</h2>
                        <p>Intraday and F&O</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Pricing;