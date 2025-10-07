// You will need to install react-icons for the icons (e.g., npm install react-icons)
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";
// Assuming SocialIcon and FooterLinkColumn are imported
import SocialIcon from "./SocialIcon";
import FooterLinkColumn from "../components/FooterLinkColumn ";
import { getUserRole } from "../utility/auth";

const quickLinks = ["Tour and Travels", "About", "Contact", "My Bookings"];

const destinations = [
  "Maldives Tour",
  "Bali, Indonesia Tour",
  "Thailand Tour",
  "Philippines Tour",
  "Hawaii, USA Tour",
  "Switzerland Tour",
  "New Zealand Tour",
  "Costa Rica Tour",
];

const Footer = () => {
  const role = getUserRole();

  if (role === "admin") {
    return null;
  }

  return (
    <footer className="bg-gray-900 text-white pt-10 pb-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-between">
        {/* === Column 1: Company Info === */}
        <div className="w-full md:w-1/4 mb-8 md:mb-0 px-4">
          <div className="flex items-center mb-4">
            {/* Replace with your actual logo component or image */}
            <div className="text-xl font-bold text-blue-500 mr-2">GoFly</div>
            <span className="text-sm">Travel.co</span>
          </div>
          <p className="text-gray-400 text-sm mb-1">GoFly Travel Agency</p>
          <p className="text-gray-400 text-sm">
            Skyline Plaza, 5th Floor, 123 Main Street
          </p>
          <p className="text-gray-400 text-sm mb-4">
            Los Angeles, CA 90001, USA
          </p>

          <div className="flex mb-6">
            <SocialIcon icon={<FaFacebookF />} link="#" />
            <SocialIcon icon={<FaLinkedinIn />} link="#" />
            <SocialIcon icon={<FaInstagram />} link="#" />
          </div>

          <div className="inline-block relative mb-6">
            <select className="bg-gray-800 text-white py-1 px-3 border border-gray-700 rounded text-sm appearance-none pr-8">
              <option value="en">EN</option>
              {/* Add more language options */}
            </select>
            {/* Dropdown arrow placeholder */}
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
              &#9660;
            </div>
          </div>

          {/* Replace with actual Google Play badge image */}
          <div className="h-10 w-32 bg-black flex items-center justify-center text-xs border border-gray-700 rounded cursor-pointer">
            GET IN <span className="ml-1 font-semibold">Google Play</span>
          </div>
        </div>

        {/* === Column 2 & 3: Links and Destinations (using reusable component) === */}
        <FooterLinkColumn title="Quick Links" links={quickLinks} />
        <FooterLinkColumn title="Top Destination" links={destinations} />

        {/* === Column 4: Contact Info === */}
        <div className="w-full md:w-1/4 mb-8 md:mb-0 px-4">
          <h4 className="text-lg font-semibold text-white mb-5">
            Contact Info
          </h4>

          <SocialIcon icon={<FaWhatsapp />} label="WhatsApp">
            <div>
              <span className="text-gray-400 block text-sm">WhatsApp</span>
              <span className="text-white text-base font-medium">
                +91 345 533 865
              </span>
            </div>
          </SocialIcon>

          <SocialIcon icon={<FaEnvelope />} label="Mail Us">
            <div>
              <span className="text-gray-400 block text-sm">Mail Us</span>
              <span className="text-blue-400 text-base font-medium">
                info@example.com
              </span>
            </div>
          </SocialIcon>

          <SocialIcon icon={<FaPhoneAlt />} label="More Inquiry">
            <div>
              <span className="text-gray-400 block text-sm">More Inquiry</span>
              <span className="text-white text-base font-medium">
                +91 458 453 345
              </span>
            </div>
          </SocialIcon>
        </div>
      </div>

      {/* === Footer Bottom (Copyright and Payment) === */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-4 border-t border-gray-700 flex flex-wrap justify-between items-center text-xs text-gray-400">
        <p className="mb-2 md:mb-0">
          Copyright 2025 <strong className="text-white">Egans Lab</strong> | All
          Right Reserved.
        </p>

        <div className="flex items-center">
          <span className="mr-3">Accepted Payment Methods:</span>
          {/* Use actual payment logo images here */}
          <div className="flex space-x-2">
            <div className="h-5 w-8 bg-white rounded flex items-center justify-center">
              Visa
            </div>
            <div className="h-5 w-8 bg-white rounded flex items-center justify-center">
              MC
            </div>
            <div className="h-5 w-8 bg-white rounded flex items-center justify-center">
              PayPal
            </div>
            <div className="h-5 w-8 bg-white rounded flex items-center justify-center">
              G Pay
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
