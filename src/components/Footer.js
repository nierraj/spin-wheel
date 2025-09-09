import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-al-ansari-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-al-ansari-secondary rounded-full flex items-center justify-center">
                <span className="text-al-ansari-primary font-bold">AA</span>
              </div>
              <span className="text-2xl font-bold">Al Ansari Wallet</span>
            </div>
            <p className="text-gray-300 mb-4">
              Your trusted digital wallet for secure transactions and exciting rewards. 
              Spin the wheel and win amazing prizes!
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-al-ansari-secondary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-300 hover:text-al-ansari-secondary transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-al-ansari-secondary transition-colors">Money Transfer</a></li>
              <li><a href="#" className="text-gray-300 hover:text-al-ansari-secondary transition-colors">Bill Payment</a></li>
              <li><a href="#" className="text-gray-300 hover:text-al-ansari-secondary transition-colors">Mobile Recharge</a></li>
              <li><a href="#" className="text-gray-300 hover:text-al-ansari-secondary transition-colors">Rewards Program</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-al-ansari-secondary transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-300 hover:text-al-ansari-secondary transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-al-ansari-secondary transition-colors">Live Chat</a></li>
              <li><a href="#" className="text-gray-300 hover:text-al-ansari-secondary transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 Al Ansari Wallet. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;