import React from "react";

const enterbar = () => {
  return (
    <div className="container my-5 bg-success p-5" >
      
      {/* Top Heading Row */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold">Recent posts</h4>
        <a href="#" className="text-primary text-decoration-none">
          View all
        </a>
      </div>

      {/* Cards Row */}
      <div className="row g-4">
        
        {/* Card 1 */}
        <div className="col-md-6">
          <div className="p-4 shadow-sm rounded bg-white">
            <h5 className="fw-bold">
              Making a design system from scratch
            </h5>
            <p className="text-muted">
              12 Feb 2020 | Design, Pattern
            </p>
            <p>
              Amet minim mollit non deserunt ullamco est sit aliqua dolor
              do amet sint...
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-6">
          <div className="p-4 shadow-sm rounded bg-white">
            <h5 className="fw-bold">
              Creating pixel perfect icons in Figma
            </h5>
            <p className="text-muted">
              12 Feb 2020 | Figma, Icon Design
            </p>
            <p>
              Amet minim mollit non deserunt ullamco est sit aliqua dolor
              do amet sint...
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default enterbar;