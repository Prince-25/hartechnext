"use client"

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Home() {

  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // run animation only once
    });
  }, []);
  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section position-relative">
        <div
          id="carouselExampleFade"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src="/assets/images/banner-01.jpg"
                className="d-block w-100 carousel-item-img"
                alt="Banner 1"
              />
              <div className="carousel-caption d-flex flex-column align-items-start text-start container" data-aos="fade-up">
                <h1 className="carousel-caption-heading">
                  <span className="fw-bold">Journey With</span> Fast Internet
                </h1>
                <p className="carousel-caption-para">
                  We offer the excessive speed, secure, and dependable net
                  connection that helps you to do what you like online.
                </p>
                <div className="mt-3">
                  <a href="#" className="btn btn-danger me-2 read_more_btn">
                    READ MORE
                  </a>
                  <a href="#" className="btn btn-success contact_us_btn">
                    CONTACT US
                  </a>
                </div>
              </div>
            </div>

            <div className="carousel-item">
              <img
                src="/assets/images/banner-02.jpg"
                className="d-block w-100 carousel-item-img"
                alt="Banner 2"
              />
            </div>

            <div className="carousel-item">
              <img
                src="/assets/images/banner-03.jpg"
                className="d-block w-100 carousel-item-img"
                alt="Banner 3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        className="p-0 overflow-visible position-relative z-index-1"
        id="services"
        data-aos="fade-up"
      >
        <div className="container">
          <div className="service-style1 pt-6 pt-lg-0">
            <div className="row g-0 align-items-center">
              <div className="col-lg-4 mb-5 mb-lg-0">
                <div className="px-5">
                  <div className="section-heading text-start mb-0">
                    <span className="subtitle">Our Services</span>
                    <h2 className="mb-0 w-100 beta_heading">
                      Explore Our <span className="font-weight-400">Best Services</span>
                    </h2>
                  </div>
                </div>
              </div>

              <div className="col-lg-8">
                <div className="row g-0">
                  {[
                    { img: "icon-01.svg", title: "Broadband" },
                    { img: "icon-02.svg", title: "WIFI Internet" },
                    { img: "icon-03.svg", title: "Netfix TV Box" },
                    { img: "icon-04.svg", title: "Satellite TV" },
                  ].map((service, idx) => (
                    <div className="col-md-6" key={idx}>
                      <div className="card border-0 card-style1 h-100">
                        <div className="card-body">
                          <div className="card-icon">
                            <img
                              src={`/assets/images/${service.img}`}
                              className="mb-4"
                              alt={service.title}
                            />
                            <span className="round-shape"></span>
                          </div>
                          <h4 className="mb-4 card-icon-heading">
                            <a href="#">{service.title}</a>
                          </h4>
                          <p className="mb-0">
                            High-speed Internet access that is constantly on &
                            fast.
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        className="bg-light pt-16 pt-md-18 pt-lg-22 about-style1 overflow-visible about-section"
        id="about"
      >
        <div className="container">
          <div className="row align-items-xl-center">
            <div className="col-lg-6 mb-4" data-aos="fade-right">
              <div className="position-relative">
                <div className="text-center text-lg-end pe-xxl-1-9">
                  <img src="/assets/images/about-01.jpg" alt="About 1" />
                  <span className="about-shape1"></span>
                  <span className="about-shape2"></span>
                </div>
                <img
                  src="/assets/images/about-02.jpg"
                  className="border-radius-10 position-absolute top-15 d-none d-sm-block"
                  alt="About 2"
                />
                <div className="bg-white text-center border-radius-10 p-3 d-inline-block position-absolute bottom-10 left-10">
                  <h4 className="h1">
                    <span className="countup">28</span>+
                  </h4>
                  <span>Years of experience</span>
                </div>
              </div>
            </div>

            <div className="col-lg-6" data-aos="fade-left">
              <div className="ps-xl-6">
                <h2 className="h1 mb-4 font-weight-700">
                  Discover A Wider{" "}
                  <span className="font-weight-400">World Of Recreation</span>
                </h2>
                <p className="lead text-primary">
                  Broadband provider offers a higher-speed of data transmission.
                </p>
                <p className="mb-4 about-para">
                  We’ve streamlined our plans to give you the fastest internet
                  available at your address for one low monthly price.
                </p>
                <div className="about-list mb-3 active">
                  <div className="d-flex align-items-center">
                    <i className="ti-check text-primary display-26"></i>
                    <div className="ms-3">
                      <h4 className="h6 mb-0">Our fastest ever router</h4>
                    </div>
                  </div>
                </div>
                <div className="about-list mb-3">
                  <div className="d-flex align-items-center">
                    <i className="ti-check text-primary display-26"></i>
                    <div className="ms-3">
                      <h4 className="h6 mb-0">
                        Browse and download around the clock
                      </h4>
                    </div>
                  </div>
                </div>
                <div className="about-list">
                  <div className="d-flex align-items-center">
                    <i className="ti-check text-primary display-26"></i>
                    <div className="ms-3">
                      <h4 className="h6 mb-0">Superfast and ultra-reliable</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>




      {/* Records Section */}
      <section className="bg-primary counter-style1" id="our-records">
        <div className="container">
          <div className="row">
            {[
              { count: "100", label: "Internet Package" },
              { count: "823", label: "Satisfaction Clients" },
              { count: "250", label: "Available Channels" },
              { count: "964", label: "Projects Completed" },
            ].map((item, idx) => (
              <div className="col-sm-6 col-lg-3" key={idx}>
                <div className="d-flex" data-aos="fade-up">
                  <div className="flex-shrink-0">
                    <h3 className="h1 text-white mb-0 fw-bolder">
                      {item.count}
                    </h3>
                  </div>
                  <div className="flex-grow-1 ms-4">
                    <span className="text-white">{item.label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* why choose us */}

      <section
        className="py-0 counter-style1 we-deleiver-best"
        id="why-choose-us"
      >
        <div className="container-fluid px-lg-0">
          <div className="row g-0 overlap-column">
            {/* Left Column */}
            <div
              className="col-lg-6"
              data-aos="fade-right"
            >
              <div className="bg-dark py-6 py-lg-8 py-xl-10 py-xxl-13 px-1-9 px-xxl-9 border-radius-10 position-relative">
                <div className="w-lg-80 mx-auto why-choose-text">
                  <h2 className="h1 font-weight-700 text-white mb-4">
                    We Deliver The{" "}
                    <span className="font-weight-400">
                      Best Networking Devices
                    </span>
                  </h2>
                  <p className="mb-1-9 text-white opacity8">
                    Broadband is usually related and eliminates the want for
                    dial-up. Its significance is far-reaching; it lets in for
                    incredible and brief get entry to to information,
                    teleconferencing, information transmission, and greater in
                    numerous capacities. Broadband is a community connection
                    technology that provides you with to a high-pace connection
                    to the Internet. Broadband has come to be a need in each
                    workplace and domestic settings.
                  </p>
                  <div className="d-flex align-items-center mb-1-9">
                    {/* Icon Removed */}
                    <div className="flex-grow-1">
                      <h5 className="text-white">Try Free For 1 Month</h5>
                      <span className="text-white">
                        High-quality data of a wide bandwidth.
                      </span>
                    </div>
                  </div>
                  <a href="/aboutus" className="butn small">
                    Get Started
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div
              className="col-lg-6 bg-img cover-background border-radius-10"
              data-aos="fade-left"
              style={{ backgroundImage: "url(/assets/images/01.jpg)" }}
            >
              <span className="offer-shape1"></span>
              <span className="offer-shape2"></span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="our-team counter-style1" id="our-team">
        <div className="container position-relative">
          <div className="section-heading text-center">
            <span className="subtitle">Our Team</span>
            <h2>
              Meet Our <span className="font-weight-400">Skilled Team</span>
            </h2>
          </div>
          <div className="row mt-n1-9" >
            {[
              { img: "team-01.jpg", name: "Boaz Luth", role: "General Manager" },
              { img: "team-02.jpg", name: "Donna Everts", role: "Marketing Director" },
              { img: "team-03.jpg", name: "Alessio Zito", role: "Technician" },
              { img: "team-04.jpg", name: "Vana Erada", role: "Product Manager" },
            ].map((member, idx) => (
              <div className="col-sm-6 col-lg-3" key={idx}>
                <div className="card card-style3" data-aos="flip-up">
                  <div className="social-icon-wrapper">
                    <img src={`/assets/images/${member.img}`} alt={member.name} />
                  </div>
                  <div className="card-body py-4">
                    <h3 className="mb-1 h5">{member.name}</h3>
                    <span className="font-weight-500 team-position">
                      {member.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
