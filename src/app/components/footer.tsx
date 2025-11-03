
'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Twitter, Instagram, PawPrint } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

export function Footer() {
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribing with email:', email);
    // Here you would typically call an API to handle the subscription
    setIsSubscribing(false);
    setEmail('');
  };

  return (
    <>
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center shadow-lg">
                <PawPrint className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                  EVURO
                </h3>
                <p className="text-xs text-gray-400">Pet Insurance</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Making pet care affordable and rewarding. Comprehensive insurance coverage with benefits for healthy habits.
            </p>
            <div className="flex space-x-3">
              <a href="https://x.com/insurechime" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://instagram.com/insurechimepet" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/dog-insurance" className="hover:text-purple-400 transition">Dog Insurance</Link></li>
              <li><Link href="/cat-insurance" className="hover:text-purple-400 transition">Cat Insurance</Link></li>
              <li><Link href="/multi-pet-insurance" className="hover:text-purple-400 transition">Multi-Pet Plans</Link></li>
              <li><Link href="/wellness-coverage" className="hover:text-purple-400 transition">Wellness Add-Ons</Link></li>
              <li><Link href="/puppy-kitten-insurance" className="hover:text-purple-400 transition">Puppy & Kitten Insurance</Link></li>
              <li><Link href="/senior-pet-insurance" className="hover:text-purple-400 transition">Senior Pet Insurance</Link></li>
              <li><Link href="/compare-plans" className="hover:text-purple-400 transition">Compare Plans</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-purple-400 transition">Help Center</Link></li>
              <li><Link href="/dashboard#claims" className="hover:text-purple-400 transition">File a Claim</Link></li>
              <li><Link href="/law-library" className="hover:text-purple-400 transition">Law Library</Link></li>
              <li><Link href="#" className="hover:text-purple-400 transition">Pet Care Blog</Link></li>
              <li><Link href="#" className="hover:text-purple-400 transition">FAQs</Link></li>
              <li><Link href="/terms" className="hover:text-purple-400 transition">Terms of Service</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-purple-400 transition">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <Phone className="w-4 h-4 mt-1 mr-2 text-purple-400 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">Customer Support</p>
                  <a href="tel:+14108009258" className="hover:text-purple-400 transition">(410) 800-9258</a>
                  <p className="text-xs text-gray-500 mt-1">Mon-Fri 8AM-8PM</p>
                </div>
              </li>
              <li className="flex items-start">
                <button onClick={() => setIsSubscribing(true)} className="flex items-start text-left w-full">
                  <Mail className="w-4 h-4 mt-1 mr-2 text-purple-400 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">Email Support</p>
                    <span className="hover:text-purple-400 transition">evuro.inc@gmail.com</span>
                  </div>
                </button>
              </li>
              <li className="flex items-start">
                <MapPin className="w-4 h-4 mt-1 mr-2 text-purple-400 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">Office</p>
                  <p className="text-gray-400">414 Light Street, Suite #104</p>
                  <p className="text-gray-400">Baltimore, MD 21230</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-white font-semibold mb-2">Stay Updated</h4>
            <p className="text-sm text-gray-400 mb-4">Get pet care tips and exclusive offers delivered to your inbox.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit" className="px-6 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:shadow-lg transition font-medium">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>© 2024 Evuro Pet Insurance. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy-policy" className="hover:text-purple-400 transition">Privacy</Link>
              <Link href="/terms" className="hover:text-purple-400 transition">Terms</Link>
              <Link href="#" className="hover:text-purple-400 transition">Cookies</Link>
              <Link href="#" className="hover:text-purple-400 transition">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
    <Dialog open={isSubscribing} onOpenChange={setIsSubscribing}>
        <DialogContent className="sm:max-w-md bg-gray-900 text-white border-gray-700">
            <DialogHeader>
                <DialogTitle>Contact Us</DialogTitle>
                <DialogDescription>
                    Enter your email and message below. We'll get back to you shortly.
                </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubscribe} className="space-y-4">
                 <Input
                    type="email"
                    placeholder="Your Email"
                    className="bg-gray-800 border-gray-700 text-white"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <textarea
                    placeholder="Your Message..."
                    className="w-full min-h-[100px] bg-gray-800 border-gray-700 text-white rounded-md p-2"
                    required
                ></textarea>
                <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">Send Message</Button>
            </form>
        </DialogContent>
    </Dialog>
    </>
  );
}

    