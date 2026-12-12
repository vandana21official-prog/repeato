import logo from "../../assets/logo.png";
import {
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaMapMarkerAlt
} from "react-icons/fa";

import "./footer.css";

const copyrightYear = new Date().getFullYear();

function Footer() {
  const footerSections = [
    {
      title: "Quick Links",
      links: [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Restaurants", path: "/restaurants" },
        { name: "Rewards", path: "/rewards" }
      ]
    },
    {
      title: "Customer Support",
      links: [
        { name: "Help & Support", path: "/support" },
        { name: "FAQs", path: "/faq" },
        { name: "Contact Us", path: "/contact" },
        { name: "My Orders", path: "/orders" }
      ]
    },
    {
      title: "Restaurant Partners",
      links: [
        { name: "Partner With Us", path: "/partner" },
        { name: "Partner Login", path: "/partner-login" }
      ]
    },
    {
      title: "Customers",
      links: [
        { name: "Login / Sign Up", path: "/login" },
        { name: "Takeaway", path: "/takeaway" },
        { name: "Reward Points", path: "/rewards" }
      ]
    }
  ];

  return (
    <footer className="repeato-footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>
            <img src={logo} alt="" width="44" height="44" />
            repeato<span>.</span>
          </h2>

          <h4>Order. Earn. Repeat.</h4>

          <p>
            Enjoy your favourite food, discover
            restaurants, and earn exciting rewards
            on your orders.
          </p>

          <div className="footer-social">
            <a
              href="https://www.instagram.com/repeato.online?hvrq=NG1vYm1rYXc2bDd4"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com/company/repeatoonline/posts/?feedView=all"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {footerSections.map((section) => (
          <div className="footer-section" key={section.title}>
            <h3>{section.title}</h3>

            <ul>
              {section.links.map((link) => (
                <li key={link.name}>
                  <a href={link.path}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer-section footer-contact">
          <h3>Contact Us</h3>

          <p>
            <FaEnvelope /> Contact our support team
          </p>

          <p>
            <FaMapMarkerAlt /> Bengaluru, India
          </p>

          <a href="/contact">Get in touch</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {copyrightYear} Repeato.
          All rights reserved.
        </p>

        <div className="footer-legal">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
