'use client'

import Image from 'next/image'

export default function Footer() {
  const socialLinks = [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/k_d_maan',
      label: 'Instagram',
      icon: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/instagram/default.svg',
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@Fitwithkdeep',
      label: 'YouTube',
      icon: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/youtube/default.svg',
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/kuldip.singh.maan.788312/',
      label: 'Facebook',
      icon: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/facebook/default.svg',
    },
    {
      name: 'WhatsApp',
      url: 'https://wa.me/919779907754',
      label: 'WhatsApp',
      icon: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/whatsapp/default.svg',
    },
  ]

  return (
    <footer className="relative bg-card border-t border-primary/10 py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Footer Top - Logo & Social Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-8 mb-10 sm:mb-12 lg:mb-16 pb-10 sm:pb-12 border-b border-primary/10">
          {/* Brand Logo Section */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0">
              <Image
                src="/kdmaan-logo.png"
                alt="KD MAAN Logo"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-black text-foreground">KD MAAN</h3>
              <p className="text-xs sm:text-sm text-primary font-semibold">Premium Fitness Coach</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-3 sm:gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 bg-gradient-to-br from-muted to-muted/60 rounded-full flex items-center justify-center hover:from-primary hover:to-amber-500 hover:text-primary-foreground transition-all duration-300 border border-primary/20 hover:border-primary/50 group p-2"
                title={social.label}
              >
                <img
                  src={social.icon}
                  alt={social.label}
                  className="w-full h-full group-hover:scale-110 transition-transform"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12 mb-10 sm:mb-12 lg:mb-16">
          {/* Brand Description */}
          <div className="col-span-2 sm:col-span-1 space-y-2 sm:space-y-4">
            <h4 className="font-bold text-foreground text-xs sm:text-sm uppercase tracking-wider">About</h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Transform your body and mind with premium fitness coaching designed for real results.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2 sm:space-y-4">
            <h4 className="font-bold text-foreground text-xs sm:text-sm uppercase tracking-wider">Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs sm:text-sm"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#registration"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs sm:text-sm"
                >
                  Register
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs sm:text-sm"
                >
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media - Detailed Links */}
          <div className="space-y-2 sm:space-y-4">
            <h4 className="font-bold text-foreground text-xs sm:text-sm uppercase tracking-wider">Follow</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.instagram.com/k_d_maan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs sm:text-sm"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@Fitwithkdeep"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs sm:text-sm"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/kuldip.singh.maan.788312/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs sm:text-sm"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-2 sm:space-y-4">
            <h4 className="font-bold text-foreground text-xs sm:text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="tel:+919779907754"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs sm:text-sm break-all"
                >
                  +91 97799 07754
                </a>
              </li>
              <li>
                <a
                  href="mailto:kdeepmaan63@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs sm:text-sm break-all"
                >
                  kdeepmaan63@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919779907754"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors text-xs sm:text-sm inline-flex items-center gap-1"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary/10 py-6 sm:py-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 sm:gap-8">
          {/* Legal Links */}
          <div className="flex flex-wrap gap-3 sm:gap-6 text-xs sm:text-sm">
            <a
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Terms
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Refunds
            </a>
          </div>

          {/* Copyright */}
          <p className="text-muted-foreground text-xs sm:text-sm">
            © 2026 KD MAAN. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
