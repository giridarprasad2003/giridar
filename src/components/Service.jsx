import React from "react";

function Service() {
  return (
    <div className="service">
      <div className="service-container">
        <h1>OUR SERVICES</h1>
        <h3>Newel Residential Remodeling</h3>

        <p className="service-intro">
          We specialize in high-quality residential remodeling services designed
          to enhance comfort, functionality, and long-lasting value for your
          home.
        </p>

        <div className="service-list">
          <div className="service-box">
            <h4>Kitchen Remodeling</h4>
            <p>
              Transform your kitchen with modern designs, premium materials,
              and smart layouts tailored to your lifestyle.
            </p>
          </div>

          <div className="service-box">
            <h4>Bathroom Renovation</h4>
            <p>
              Create a relaxing and elegant bathroom with quality fixtures,
              efficient layouts, and stylish finishes.
            </p>
          </div>

          <div className="service-box">
            <h4>Home Additions</h4>
            <p>
              Expand your living space seamlessly with professionally planned
              and executed home additions.
            </p>
          </div>

          <div className="service-box">
            <h4>Living Room Remodeling</h4>
            <p>
              Upgrade your living areas with improved layouts, lighting, and
              finishes that reflect your personal style.
            </p>
          </div>

          <div className="service-box">
            <h4>Exterior Remodeling</h4>
            <p>
              Enhance curb appeal with exterior upgrades including siding,
              roofing, windows, and outdoor living spaces.
            </p>
          </div>

          <div className="service-box">
            <h4>Custom Renovations</h4>
            <p>
              From concept to completion, we deliver custom renovation solutions
              built around your unique needs and vision.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Service;
