import React from "react";
import "./Contact.css";
import Link from "next/link";
import Navbar from "../Navbar/page";

export default function Contact() {
  return (
    <div className="L">
      <Navbar />

      <div className="kotak">
        <Link href="/" className="btn">
          ⟵ Home
        </Link>
      </div>

      <div className="content-wrap">
        <div className="araha">
          <p className="subtitle">Want to know something about the lab?</p>
          <h1 className="judul1">Contact Us</h1>
        </div>

        <div className="contact-container">
          <div className="contact-item">
            <div className="icon-wrap">
              <img src="/location.png" alt="location" className="contact-icon" />
            </div>
            <h3>Visit Us</h3>
            <p>Labtronix HQ</p>
          </div>

          <div className="divider" />

          <div className="contact-item">
            <div className="icon-wrap">
              <img src="/phone.png" alt="phone" className="contact-icon" />
            </div>
            <h3>Call Us</h3>
            <p>086767676767</p>
          </div>

          <div className="divider" />

          <div className="contact-item">
            <div className="icon-wrap">
              <img src="/mail.png" alt="email" className="contact-icon" />
            </div>
            <h3>Email Us</h3>
            <p>Labtronix67@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}