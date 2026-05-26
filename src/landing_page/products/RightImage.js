import React from "react";

function RightImage({ product }) {
    return (
        <div className="container my-5">
            <div className="row align-items-center">

                <div className="col-6">
                    <h1>{product.productName}</h1>

                    <p className="text-muted">
                        {product.productDescription}
                    </p>

                    <div>
                        {product.tryDemo && (
                            <a href={product.tryDemo}>
                                Try demo <i className="fa-solid fa-right-long"></i>
                            </a>
                        )}

                        <a
                            href={product.learnMore}
                            className="mx-5"
                        >
                            Learn More <i className="fa-solid fa-right-long"></i>
                        </a>
                    </div>

                    {(product.googlePlay || product.appStore) && (
                        <div className="mt-3">

                            {product.googlePlay && (
                                <img
                                    src={product.googlePlay}
                                    alt=""
                                />
                            )}

                            {product.appStore && (
                                <img
                                    src={product.appStore}
                                    className="mx-4"
                                    alt=""
                                />
                            )}

                        </div>
                    )}
                </div>

                <div className="col-6">
                    <img
                        src={product.imageUrl}
                        className="img-fluid"
                        alt=""
                    />
                </div>

            </div>
        </div>
    );
}

export default RightImage;