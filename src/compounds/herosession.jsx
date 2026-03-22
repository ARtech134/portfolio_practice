import React from "react";
import heroimg from "../assets/heroimg.jfif";

const HeroSession = () => {
  return (
    <div className="container-fluid py-5 overflow-hidden ">
      <div className="row align-items-center" style={{ minHeight: "60vh", padding: "0 10%" }}>
        
        {/* Left Side - Text */}
        <div className="col-lg-6 col-12 d-flex flex-column gap-4 text-center text-lg-start">
          <h1 className="fw-bold text-uppercase display-3">
            Hi, I am John,
            <br />
            Creative Technologist
          </h1>

          <p className="fs-5">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Libero reprehenderit <br/>dicta totam, saepe voluptates quas
            corporis provident omnis minima.
          </p>

          <div>
            <a
              href="#"
              className="btn btn-danger btn-lg fw-bold text-decoration-none px-4 py-3"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="col-lg-6 col-12 d-flex justify-content-center justify-content-lg-end mt-5 mt-lg-0">
          <img
            src={heroimg}
            alt="hero"
            className="rounded-circle img-fluid"
            style={{
              maxWidth: "400px",
              width: "100%",
              aspectRatio: "1/1",
              objectFit: "cover",
            }}
          />
        </div>

      </div>
    </div>
  );
};

export default HeroSession;