'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, Mail, Menu, X, PawPrint, User, Bell } from 'lucide-react';
import { useAuth, useUser, useRemoteConfig, useAnalytics } from '@/firebase';
import { signOut } from 'firebase/auth';
import { fetchAndActivate, getString } from 'firebase/remote-config';
import { logEvent } from 'firebase/analytics';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useUser();
  const auth = useAuth();
  const remoteConfig = useRemoteConfig();
  const analytics = useAnalytics();
  const [ctaText, setCtaText] = useState('Get a Quote');

  useEffect(() => {
    if (remoteConfig) {
        fetchAndActivate(remoteConfig)
            .then(() => {
                const newCtaText = getString(remoteConfig, 'header_cta_text');
                if (newCtaText) {
                    setCtaText(newCtaText);
                }
            })
            .catch((err) => {
                console.error('Remote Config fetch failed:', err);
            });
    }
  }, [remoteConfig]);

  const handleLogout = () => {
    signOut(auth);
  };
  
  const handleCtaClick = () => {
    if (analytics) {
        logEvent(analytics, 'cta_click', {
            button_text: ctaText,
            location: 'header',
        });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-card shadow-md">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2 text-sm">
            <div className="flex items-center space-x-4">
              <a href="tel:+14108009258" className="flex items-center hover:text-yellow-200 transition">
                <Phone className="w-3 h-3 mr-1" />
                <span className="hidden sm:inline">(410) 800-9258</span>
              </a>
              <a href="mailto:support@insurechimepets.com" className="flex items-center hover:text-yellow-200 transition">
                <Mail className="w-3 h-3 mr-1" />
                <span className="hidden sm:inline">support@insurechimepets.com</span>
              </a>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-xs hidden md:inline">🐾 Trusted by 50,000+ pet parents</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
                <PawPrint className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
                  InsureChime
                </h1>
                <p className="text-xs text-muted-foreground -mt-1 font-medium">by Evuro</p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/coverage" className="text-foreground hover:text-primary font-medium transition">
              Coverage
            </Link>
            <Link href="/symptom-checker" className="text-foreground hover:text-primary font-medium transition">
              Symptom Checker
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary font-medium transition">
              Contact Us
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 text-muted-foreground hover:text-primary transition relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            {user ? (
              <>
                <Link href="/dashboard" className="px-4 py-2 text-primary hover:text-orange-700 font-medium transition flex items-center">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="px-4 py-2 text-muted-foreground hover:text-primary font-medium transition flex items-center">
                  Logout
                </button>
              </>
            ) : (
               <Link href="/login" className="px-4 py-2 text-primary hover:text-orange-700 font-medium transition flex items-center">
                <User className="w-4 h-4 mr-2" />
                Login
              </Link>
            )}
            <Link href="/coverage" onClick={handleCtaClick} className="px-6 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all font-medium">
              {ctaText}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-muted-foreground hover:text-primary"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-t">
          <div className="px-4 py-4 space-y-3">
            <Link href="/coverage" className="block py-2 text-foreground hover:text-primary font-medium">
              Coverage
            </Link>
            <Link href="/symptom-checker" className="block py-2 text-foreground hover:text-primary font-medium">
              Symptom Checker
            </Link>
            <Link href="/contact" className="block py-2 text-foreground hover:text-primary font-medium">
              Contact Us
            </Link>
            <div className="pt-3 border-t space-y-2">
              {user ? (
                 <>
                  <Link href="/dashboard" className="w-full text-center block px-4 py-2 text-primary border border-primary rounded-lg font-medium">
                    Dashboard
                  </Link>
                   <button onClick={handleLogout} className="w-full text-center block px-4 py-2 text-muted-foreground rounded-lg font-medium">
                    Logout
                  </button>
                </>
              ) : (
                <Link href="/login" className="w-full text-center block px-4 py-2 text-primary border border-primary rounded-lg font-medium">
                  Login
                </Link>
              )}
              <Link href="/coverage" onClick={handleCtaClick} className="w-full text-center block px-4 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-lg font-medium">
                {ctaText}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}