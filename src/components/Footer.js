'use client';

import {
  GraduationCap,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Heart,
  ArrowRight
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">

        {/* About Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="text-yellow-400" size={30} />
            <h2 className="text-2xl font-bold text-white leading-tight">
              Shiksha Kranti <br /> Sewa Samiti
            </h2>
          </div>

          <p className="text-gray-400 mb-4">
            Transforming lives through education and empowering communities for a better tomorrow.
            Join us in our mission to make quality education accessible to all.
          </p>

          <div className="flex gap-4 mt-4">
            <Facebook size={22} className="cursor-pointer hover:text-white" />
            <Twitter size={22} className="cursor-pointer hover:text-white" />
            <Instagram size={22} className="cursor-pointer hover:text-white" />
            <Linkedin size={22} className="cursor-pointer hover:text-white" />
            <Youtube size={22} className="cursor-pointer hover:text-white" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Our Programs</li>
            <li className="hover:text-white cursor-pointer">Education</li>
            <li className="hover:text-white cursor-pointer">Donate</li>
            <li className="hover:text-white cursor-pointer">Volunteer</li>
            <li className="hover:text-white cursor-pointer">Members</li>
            <li className="hover:text-white cursor-pointer">Contact Us</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact Us</h3>

          <div className="space-y-4 text-gray-400">
            <p className="flex items-start gap-3">
              <MapPin size={20} className="text-yellow-400 mt-1" />
              123 Education Street, Bhopal, Madhya Pradesh, India 462001
            </p>

            <p className="flex items-center gap-3">
              <Phone size={20} className="text-yellow-400" /> +91 98765 43210
            </p>

            <p className="flex items-center gap-3">
              <Phone size={20} className="text-yellow-400" /> +91 98765 43211
            </p>

            <p className="flex items-center gap-3">
              <Mail size={20} className="text-yellow-400" /> info@shikshakranti.org
            </p>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Newsletter</h3>
          <p className="text-gray-400 mb-4">
            Subscribe to get updates about our programs and events.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 rounded-l-lg bg-gray-800 text-gray-200 outline-none"
            />
            <button className="bg-yellow-500 text-black px-4 rounded-r-lg hover:bg-yellow-600 flex items-center gap-1">
              Subscribe <ArrowRight size={18} />
            </button>
          </div>

          <p className="text-gray-400 mt-4 text-sm">
            <span className="font-semibold">Office Hours:</span><br />
            Mon - Fri: 9:00 AM - 6:00 PM <br />
            Sat: 9:00 AM - 2:00 PM
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-400">
        <p>© {currentYear} Shiksha Kranti Sewa Samiti. All rights reserved.</p>

        <p className="flex justify-center items-center gap-1 mt-1">
          Made with <Heart size={16} className="text-red-500" /> for education
        </p>

        <div className="flex justify-center gap-6 mt-2 text-sm">
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
