import React from "react";

import Hero from "./Hero";
import LeftImage from "./LeftImage";
import RightImage from "./RightImage";
import Universe from "./Universe";

const kite={
    imageUrl: "media/images/kite.png",
    productName: "Kite",
    productDescription: "Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices.",
    tryDemo: "/demo",
    learnMore: "/kite",
    googlePlay: "media/images/googlePlayBadge.svg",
    appStore: "media/images/appstoreBadge.svg"
}

const coin = {
    imageUrl: "media/images/coin.png",

    productName: "Coin",

    productDescription:
        "Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices.",

    tryDemo: "/demo",

    learnMore: "/coin",

    googlePlay: "media/images/googlePlayBadge.svg",

    appStore: "media/images/appstoreBadge.svg"
};


const varsity = {
    imageUrl: "media/images/varsity.png",

    productName: "Varsity mobile",

    productDescription:
        "An easy to grasp collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go.",

    tryDemo: "/demo",

    learnMore: "/varsity",

    googlePlay: "media/images/googlePlayBadge.svg",

    appStore: "media/images/appstoreBadge.svg"
};

const consoleObj = {
    imageUrl: "media/images/console.png",

    productName: "Console",

    productDescription:
        "The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations.",

    tryDemo: "",

    learnMore: "/console",

    googlePlay: "",

    appStore: ""
};


const kiteConnectAPI = {
    imageUrl: "media/images/kiteconnect.png",

    productName: "Kite Connect API",

    productDescription:
        "Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase.",

    tryDemo: "",

    learnMore: "/kite-connect",

    googlePlay: "",

    appStore: ""
};

function ProductsPage(){
    return(
        <div>
            <Hero />
            <LeftImage product={kite}/>
            <RightImage product={consoleObj}/>
            <LeftImage product={coin}/>
            <RightImage product={kiteConnectAPI}/>
            <LeftImage product={varsity}/>
            <p className="text-center pt-5">Want to know more about our technology stack? Check out the Zerodha.tech blog.</p>
            <Universe />
        </div>
    );
}

export default ProductsPage; 