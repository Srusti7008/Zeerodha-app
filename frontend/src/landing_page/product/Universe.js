import React from "react";

function Universe() {
  return (
    <div className="container mt-5 p-5">
      <div className="row text-center  ">
        <h1>The Zerodha Universe</h1>
        <p className="mt-3">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
        <div className="col-4 p-3 mt-5">
          <img src="media/zerodhaFundhouse.png" style={{ width: "60%" }} />
          <p className="mt-3 text-muted" style={{ fontSize: "14px" }}>
            Our asset management venture
            <br />
            that is creating simple and transparent index <br />
            funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/sensibullLogo.svg" style={{ width: "60%" }} />
          <p className="mt-5 text-muted" style={{ fontSize: "14px" }}>
            Options trading platform that lets you
            <br />
            create strategies, analyze positions, and examine
            <br />
            data points like open interest, FII/DII, and more.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/goldenpiLogo.png" style={{ width: "60%" }} />
          <p className="mt-3 text-muted" style={{ fontSize: "14px" }}>
            Investment research platform
            <br />
            that offers detailed insights on stocks,
            <br />
            sectors, supply chains, and more.
          </p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img src="media/streakLogo.png" style={{ width: "60%" }} />
          <p className="mt-3 text-muted" style={{ fontSize: "14px" }}>
            Systematic trading platform
            <br />
            that allows you to create and backtest
            <br />
            strategies without coding.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/smallcaseLogo.png" style={{ width: "60%" }} />
          <p className="mt-3 text-muted" style={{ fontSize: "14px" }}>
            Thematic investing platform
            <br />
            that helps you invest in diversified
            <br />
            baskets of stocks on ETFs.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/dittoLogo.png" style={{ width: "50%" }} />
          <p className="mt-3 text-muted" style={{ fontSize: "14px" }}>
            Personalized advice on life
            <br />
            and health insurance. No spam
            <br />
            and no mis-selling.
          </p>
        </div>
        <div><button className='p-2 btn btn-primary fs-5 mt-5' style={{width:"20%", margin:"0 auto"}}>Sign up for free</button></div>
      </div>
    </div>
  );
}

export default Universe;
