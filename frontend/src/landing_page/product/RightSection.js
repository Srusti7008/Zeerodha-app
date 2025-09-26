import React from "react";

function RightSection({ productName, productDesription, imageURL, learnMore }) {
  return <div className="container  ">
    <div className="row p-5">
        <div className="col-6 p-5 mt-5 ">
            <h1 className="mt-5">{productName}</h1>
          <p className="" style={{width:"70%"}}>{productDesription}</p>
          <div>
            <a href={learnMore} style={{ textDecoration: "none" }}>
              learnMore<i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
        <div className="col-6 ">
            <img src={imageURL} />
        </div>
    </div>
  </div>
}

export default RightSection;
