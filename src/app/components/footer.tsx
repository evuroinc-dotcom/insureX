
'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Twitter, Instagram, PawPrint } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';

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
        <div className="flex flex-col items-center md:items-start text-center md:text-left mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
                <PawPrint className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                  InsureChime
                </h3>
                <p className="text-xs text-gray-400">by Evuro Inc</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4 max-w-sm">
              Making pet care affordable and rewarding. Comprehensive insurance coverage with benefits for healthy habits.
            </p>
            <div className="flex space-x-3">
              <a href="https://x.com/insurechimepets" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary transition">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://instagram.com/insurechimepets" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary transition">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Products */}
          <div>
            <h4 className="text-white font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm">
               <li><Link href="/dog-insurance" className="hover:text-yellow-400 transition">Dog Insurance</Link></li>
                <li><Link href="/cat-insurance" className="hover:text-yellow-400 transition">Cat Insurance</Link></li>
                <li><Link href="/puppy-kitten-insurance" className="hover:text-yellow-400 transition">Puppy & Kitten Plans</Link></li>
                <li><Link href="/senior-pet-insurance" className="hover:text-yellow-400 transition">Senior Pet Plans</Link></li>
                <li><Link href="/multi-pet-insurance" className="hover:text-yellow-400 transition">Multi-Pet Discount</Link></li>
                <li><Link href="/wellness-coverage" className="hover:text-yellow-400 transition">Wellness Coverage</Link></li>
                <li><Link href="/compare-plans" className="hover:text-yellow-400 transition">Compare Plans</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/faq" className="hover:text-yellow-400 transition">Help Center</Link></li>
              <li><Link href="/dashboard#claims" className="hover:text-yellow-400 transition">File a Claim</Link></li>
              <li><Link href="/research" className="hover:text-yellow-400 transition">AI Research</Link></li>
              <li><Link href="/contact" className="hover:text-yellow-400 transition">Live Chat</Link></li>
              <li><Link href="/law-library" className="hover:text-yellow-400 transition">Insurance Buzzwords</Link></li>
              <li><Link href="/terms" className="hover:text-yellow-400 transition">Terms of Service</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-yellow-400 transition">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
           <div>
            <Dialog>
                <DialogTrigger asChild>
                    <h4 className="text-white font-semibold mb-4 cursor-pointer hover:text-yellow-400 transition inline-block">Get in Touch</h4>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md bg-gray-900 text-white border-gray-700">
                    <DialogHeader>
                        <DialogTitle>Contact Information</DialogTitle>
                        <DialogDescription>
                            We're here to help. Reach out to us through any of the channels below.
                        </DialogDescription>
                    </DialogHeader>
                    <ul className="space-y-4 pt-4">
                      <li className="flex items-start">
                        <Phone className="w-4 h-4 mt-1 mr-3 text-yellow-400 flex-shrink-0" />
                        <div>
                          <p className="text-white font-medium">Customer Support</p>
                          <a href="tel:+14108009258" className="hover:text-yellow-400 transition">(410) 800-9258</a>
                          <p className="text-xs text-gray-500 mt-1">Mon-Fri 8AM-8PM</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                          <Mail className="w-4 h-4 mt-1 mr-3 text-yellow-400 flex-shrink-0" />
                          <div>
                            <p className="text-white font-medium">Email Support</p>
                            <a href="mailto:support@insurechimepets.com" className="hover:text-yellow-400 transition">support@insurechimepets.com</a>
                          </div>
                      </li>
                      <li className="flex items-start">
                        <MapPin className="w-4 h-4 mt-1 mr-3 text-yellow-400 flex-shrink-0" />
                        <div>
                          <p className="text-white font-medium">Office</p>
                          <p className="text-gray-400">1234 Lake View</p>
                          <p className="text-gray-400">Delray Beach, Florida 33340</p>
                        </div>
                      </li>
                    </ul>
                </DialogContent>
            </Dialog>
           </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>A product of Evuro Inc. © 2025</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy-policy" className="hover:text-yellow-400 transition">Privacy</Link>
              <Link href="/research" className="hover:text-yellow-400 transition">Research</Link>
              <Link href="/terms" className="hover:text-yellow-400 transition">Terms</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
