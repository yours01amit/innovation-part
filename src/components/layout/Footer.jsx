// components/Footer.jsx
import { Link } from 'react-router-dom';
import { FaLinkedin, FaTwitter, FaFacebook, FaYoutube } from 'react-icons/fa';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-dark-bg text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-4">
            <Link to="/" className="text-2xl font-bold">
              <span className="text-primary">Tech</span>
              <span className="text-white">Corp</span>
            </Link>
            <p className="mt-4 text-gray-400 leading-relaxed">
              Leading the way in enterprise technology solutions, helping businesses transform and grow in the digital age.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-all hover:scale-110">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-all hover:scale-110">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-all hover:scale-110">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-all hover:scale-110">
                <FaYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold text-lg mb-4">Products</h3>
            <ul className="space-y-2">
              <li><Link to="/products/ai" className="text-gray-400 hover:text-primary transition">AI & Automation</Link></li>
              <li><Link to="/products/analytics" className="text-gray-400 hover:text-primary transition">Data Analytics</Link></li>
              <li><Link to="/products/security" className="text-gray-400 hover:text-primary transition">Cybersecurity</Link></li>
              <li><Link to="/products/digital" className="text-gray-400 hover:text-primary transition">Digital Experience</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-primary transition">About Us</Link></li>
              <li><Link to="/careers" className="text-gray-400 hover:text-primary transition">Careers</Link></li>
              <li><Link to="/news" className="text-gray-400 hover:text-primary transition">News</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-primary transition">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/blog" className="text-gray-400 hover:text-primary transition">Blog</Link></li>
              <li><Link to="/case-studies" className="text-gray-400 hover:text-primary transition">Case Studies</Link></li>
              <li><Link to="/whitepapers" className="text-gray-400 hover:text-primary transition">Whitepapers</Link></li>
              <li><Link to="/webinars" className="text-gray-400 hover:text-primary transition">Webinars</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400">
                <FiMail className="mt-1 flex-shrink-0" />
                <span>contact@techcorp.com</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <FiPhone className="mt-1 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <FiMapPin className="mt-1 flex-shrink-0" />
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>&copy; 2024 TechCorp. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-primary transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary transition">Terms of Service</Link>
            <Link to="/cookies" className="hover:text-primary transition">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;