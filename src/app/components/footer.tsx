'use client';
import React from 'react';
import Link from 'next/link';
import { Twitter, Instagram, Phone, Mail } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Logo } from './logo';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center space-x-2 mb-1">
              <Logo variant="circular" width={32} height={16} />
              <div>
                <h3 className="text-xs font-bold bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent leading-tight">
                  InsureChime
                </h3>
                <p className="text-[6px] text-gray-500 uppercase tracking-tighter leading-none">by Evuro Inc</p>
              </div>
            </div>
            <p className="text-[9px] text-gray-500 mb-1 max-w-sm leading-tight">
              Making pet care affordable and rewarding. Habitus-first insurance.
            </p>
            <div className="flex space-x-1.5">
              <a href="https://x.com/insurechimepets" target="_blank" rel="noopener noreferrer" className="w-5 h-5 bg-gray-800 rounded flex items-center justify-center hover:bg-primary transition">
                <Twitter className="w-2.5 h-2.5" />
              </a>
              <a href="https://www.instagram.com/insurechimepet" target="_blank" rel="noopener noreferrer" className="w-5 h-5 bg-gray-800 rounded flex items-center justify-center hover:bg-primary transition">
                <Instagram className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white text-[9px] font-bold uppercase tracking-wider mb-1.5">Products</h4>
            <ul className="space-y-0.5 text-[9px]">
               <li><Link href="/dog-insurance" className="hover:text-yellow-400 transition">Dog Insurance</Link></li>
                <li><Link href="/cat-insurance" className="hover:text-yellow-400 transition">Cat Insurance</Link></li>
                <li><Link href="/wellness-coverage" className="hover:text-yellow-400 transition">Wellness Plans</Link></li>
                <li><Link href="/compare-plans" className="hover:text-yellow-400 transition">Compare Plans</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-[9px] font-bold uppercase tracking-wider mb-1.5">Resources</h4>
            <ul className="space-y-0.5 text-[9px]">
              <li><Link href="/faq" className="hover:text-yellow-400 transition">Help Center</Link></li>
              <li><Link href="/dashboard?tab=claims" className="hover:text-yellow-400 transition">File a Claim</Link></li>
              <li><Link href="/research" className="hover:text-yellow-400 transition">AI Research</Link></li>
              <li><Link href="/law-library" className="hover:text-yellow-400 transition">Buzzwords</Link></li>
            </ul>
          </div>

           <div>
            <Dialog>
                <DialogTrigger asChild>
                    <h4 className="text-white text-[9px] font-bold uppercase tracking-wider mb-1.5 cursor-pointer hover:text-yellow-400 transition">Contact</h4>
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
                    </ul>
                </DialogContent>
            </Dialog>
            <ul className="space-y-0.5 text-[9px]">
               <li><Link href="/terms" className="hover:text-yellow-400 transition">Terms</Link></li>
               <li><Link href="/privacy-policy" className="hover:text-yellow-400 transition">Privacy</Link></li>
            </ul>
           </div>
        </div>
      </div>

      <div className="border-t border-gray-800/50 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex flex-col md:flex-row justify-between items-center text-[8px] text-gray-500 tracking-tight">
            <p>A product of Evuro Inc. © 2025 • design by Maximuseneca</p>
            <div className="flex space-x-3 mt-1 md:mt-0">
              <Link href="/privacy-policy" className="hover:text-gray-300">Privacy</Link>
              <Link href="/terms" className="hover:text-gray-300">Terms</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
