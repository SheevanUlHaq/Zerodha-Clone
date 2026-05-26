import React from "react";
import Navbar from "../Navbar"
import OpenAccount from "../OpenAccount"
import Footer from "../Footer"

import Hero from "./Hero";
import Awards from "./Awards";
import Stats from "./Stats";
import Pricing from "./Pricing";
import Education from "./Education";


function HomePage(){
    return(
        <div>
            <Hero />
            <OpenAccount />
            <Awards />
            <Stats />
            <Pricing />
            <Education />
            <OpenAccount />
        </div>
    )
}

export default HomePage;