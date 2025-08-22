import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <>
    <footer className="pt-0 bg-dark" id="contactus">
      {/* Top section */}
      <div className="container border-bottom border-color-light-white py-2-5 py-md-6 mb-6 mb-md-8 mb-lg-10">
        <div className="row justify-content-center mt-n1-9 align-items-center">
          {/* Logo */}
          <div
            className="col-sm-6 col-lg-3 mt-2-2 wow fadeIn"
            data-wow-delay="200ms"
            data-aos="fade-up"
          >
            <div className="footer-logo">
              <Link href="/" className="footer-logo">
                <Image
                  src="/assets/images/logo.png"
                  alt="Logo"
                  width={160}
                  height={60}
                />
              </Link>
            </div>
          </div>

          {/* Phone */}
          <div
            className="col-sm-6 col-lg-3 mt-2-2 wow fadeIn"
            data-wow-delay="400ms"
            data-aos="fade-up"
          >
            <div className="d-flex">
              <div className="flex-shrink-0 mt-2">
                <i className="fas fa-phone-alt text-white fs-2 d-block"></i>
              </div>
              <div className="flex-grow-1 borders-start border-color-light-white ps-4 ms-3">
                <h5 className="display-28 text-white">Phone Number</h5>
                <span className="text-white opacity9 display-30">
                  (+44) 123 456 789
                </span>
              </div>
            </div>
          </div>

          {/* Email */}
          <div
            className="col-sm-6 col-lg-3 mt-2-2 wow fadeIn"
            data-wow-delay="600ms"
            data-aos="fade-up"
          >
            <div className="d-flex">
              <div className="flex-shrink-0 mt-2">
                <i className="far fa-envelope-open text-white fs-2 d-block"></i>
              </div>
              <div className="flex-grow-1 borders-start border-color-light-white ps-4 ms-3">
                <h5 className="display-28 text-white">Email Address</h5>
                <span className="text-white opacity9 display-30">
                  info@example.com
                </span>
              </div>
            </div>
          </div>

          {/* Location */}
          <div
            className="col-sm-6 col-lg-3 mt-2-2 wow fadeIn"
            data-wow-delay="800ms"
            data-aos="fade-up"
          >
            <div className="d-flex">
              <div className="flex-shrink-0 mt-2">
                <i className="fas fa-map-marker-alt text-white fs-2 d-block"></i>
              </div>
              <div className="flex-grow-1 borders-start border-color-light-white ps-4 ms-3">
                <h5 className="display-28 text-white">Location</h5>
                <span className="text-white opacity9 display-30">
                  66 Guild Street 512B, North Town.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section */}
      <div className="container">
        <div className="row mt-n2-6">
          {/* Newsletter */}
          <div
            className="col-sm-6 col-lg-3 mt-2-6 wow fadeIn"
            data-wow-delay="200ms"
            data-aos="fade-right"
          >
            <h4 className="h5 text-white mb-1-9">
              <span className="me-2">|</span>Newsletter
            </h4>
            <p className="text-white mb-4 opacity9">
              We’re growing the last communications community to strength
              high-quality, secure, affordable, speedy connections to affect
              people’s lives anywhere.
            </p>
            <form className="quform newsletter-rounded">
              <div className="quform-elements">
                <div className="row">
                  <div className="col-md-12">
                    <div className="quform-element m-0 position-relative">
                      <div className="quform-input">
                        <input
                          className="form-control"
                          id="email_address"
                          type="email"
                          name="email_address"
                          placeholder="Subscribe with us"
                        />
                        <div className="quform-submit-inner">
                          <button
                            className="btn btn-white text-primary m-0 px-3"
                            type="submit"
                          >
                            <i className="fas fa-paper-plane"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Quick Links */}
          <div
            className="col-sm-6 col-lg-3 mt-2-6 wow fadeIn"
            data-wow-delay="400ms"
          >
            <div className="ps-sm-2-5">
              <h4 className="h5 text-white mb-1-9">
                <span className="me-2">|</span>Quick Links
              </h4>
              <ul className="footer-list-style">
                <li>
                  <Link href="/aboutus">About Us</Link>
                </li>
                <li>
                  <Link href="/our-services">Our Services</Link>
                </li>
                <li>
                  <Link href="/portfolio">Portfolio</Link>
                </li>
                <li>
                  <Link href="/pricing">Our Pricing</Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Services */}
          <div
            className="col-sm-6 col-lg-3 mt-2-6 wow fadeIn"
            data-wow-delay="600ms"
          >
            <div className="ps-lg-2-5">
              <h4 className="h5 text-white mb-1-9">
                <span className="me-2">|</span>Our Services
              </h4>
              <ul className="footer-list-style">
                <li>
                  <Link href="/broadband">Broadband</Link>
                </li>
                <li>
                  <Link href="/wifi-internet">WIFI Internet</Link>
                </li>
                <li>
                  <Link href="/netfix-tv-box">Netfix TV Box</Link>
                </li>
                <li>
                  <Link href="/satellite-tv">Satellite TV</Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Schedule */}
          <div
            className="col-sm-6 col-lg-3 mt-2-6 wow fadeIn"
            data-wow-delay="800ms"
            data-aos="fade-left"
          >
            <div className="ps-sm-2-5">
              <h4 className="h5 text-white mb-1-9">
                <span className="me-2">|</span>Schedule
              </h4>
              <ul className="footer-hour-list">
                <li>
                  <div>
                    <h4 className="h6 font-weight-500 text-white">
                      Monday - Friday
                    </h4>
                    <p className="mb-0 text-white display-30">
                      09:00 AM - 06:00 PM
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4 className="h6 font-weight-500 text-white">Saturday</h4>
                    <p className="mb-0 text-white display-30">
                      10:00 AM - 05:00 PM
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4 className="h6 font-weight-500 text-white">Sunday</h4>
                    <p className="mb-0 text-white display-30">Closed</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bar">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 text-center text-md-start mt-3 mt-md-0 order-2 order-md-1">
              <p className="d-inline-block text-white mb-0 display-30 display-lg-29">
                © {new Date().getFullYear()} Yodden Powered By{" "}
                <a href="#!" className="text-primary white-hover">
                  Website Design Templates
                </a>
              </p>
            </div>
            <div className="col-md-6 text-md-end order-1 order-md-2">
              <p className="text-white d-inline-block font-weight-600 mb-0 align-middle me-3">
                Follow Us:
              </p>
              <ul className="footer-social-style">
                <li>
                  <a href="#!">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                </li>
                <li>
                  <a href="#!">
                    <i className="fab fa-twitter"></i>
                  </a>
                </li>
                <li>
                  <a href="#!">
                    <i className="fab fa-youtube"></i>
                  </a>
                </li>
                <li>
                  <a href="#!">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>




      </>
  );
}
