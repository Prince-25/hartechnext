"use client"

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Header() {
    const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsFixed(true);
      } else {
        setIsFixed(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header className={`header`}>
      <nav className={`navbar navbar-expand-lg bg-body-tertiary ${isFixed ? "scrolled" : ""}`}>
        <div className="container-fluid">
          <Link className="navbar-brand" href="/">
            <Image
              src="/assets/images/logo.png"
              alt="Logo"
              width={120}
              height={60}
              className="logo-img"
            />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link active" href="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="#services">
                  Services
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="#about">
                  About Us
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="#our-records">
                  Our Records
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="#why-choose-us">
                  Why Choose Us
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="#our-team">
                  What Our Clients Say
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="#contactus">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}