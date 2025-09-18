import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react'; 

const Footer = () => {
  return (
    <footer className="bg-white text-black-400 pt-12 pb-6 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">FOOTER</h2>
          <p className="text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius aut earum minus cum velit ducimus maiores perspiciatis molestiae a alias sed error corporis, nulla in quidem amet. Quos, sit quaerat?
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-black mb-4">Navigation</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-red-600 transition">Home</a></li>
            <li><a href="#" className="hover:text-red-600 transition">About</a></li>
            <li><a href="#" className="hover:text-red-600 transition">Services</a></li>
            <li><a href="#" className="hover:text-red-600 transition">Features</a></li>
            <li><a href="#" className="hover:text-red-600 transition">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-black mb-4">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: <a href="mailto:support@empmgr.com" className="hover:text-white">support@empmgr.com</a></li>
            <li>Phone: <a href="tel:+911234567890" className="hover:bg-red-300">+91 12345 67890</a></li>
            <li>Address: Bengaluru, India</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-black mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-400 transition"><Facebook size={20} /></a>
            <a href="#" className="hover:text-blue-400 transition"><Instagram size={20} /></a>
            <a href="#" className="hover:text-blue-300 transition"><Twitter size={20} /></a>
            <a href="#" className="hover:text-blue-500 transition"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()}  All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
