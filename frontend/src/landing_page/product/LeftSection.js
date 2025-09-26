import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDamo,
  learnMore,
  googlrPlay,
  appStore,
}) {
  return (
    <div className="container p-5">
      <div className="row">
        <div className="col-5 p-5">
          <img src={imageURL} />
        </div>
        <div className="col-2"></div>
        <div className="col-5 p-5 mt-5">
          <h1>{productName}</h1>
          <p style={{width:"80%"}}>{productDesription}</p>
          <div>
            <a href={tryDamo} style={{ textDecoration: "none" }}>
              Try Demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
            <a
              href={learnMore}
              style={{ marginLeft: "50px", textDecoration: "none" }}
            >
              Learn More{" "}
              <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>

          <div className="mt-3">
            <a href={googlrPlay}>
              <img src="media\googlePlayBadge.svg" />
            </a>
            <a href={appStore}>
              <img
                src="media\appstoreBadge.svg"
                style={{ marginLeft: "50px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
