import React from 'react'
import { TypographyH1 } from "@/components/typography/TypographyH1";
import { TypographyH2 } from "@/components/typography/TypographyH2";
import { TypographyP }  from "@/components/typography/TypographyP";
import FooterMenu from '@/components/FooterMenu';
import { Instagram } from 'lucide-react';


export default function Footer() {
  return (
    <footer className="min-h-[calc(100vh-5rem)] w-full flex items-center nav-blur-bottom">
      <section className="flex flex-col gap-8 w-full">
        {/* Main footer content */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
          {/* Logo & Title */}
          <div className="flex items-center">
            <img src="/logo.png" alt="Little Lemon Logo" className="h-auto w-1/4 mr-4"/>
            <div>
            <TypographyH1 className="text-left">
              Little
                <br />
              <span className="text-[#FFE8B2]">
              Lemon</span>
            </TypographyH1>
            </div>
          </div>
          {/* Footer Menu (spans 3 columns on desktop) */}
          <div className="col-span-3">
            <FooterMenu/>
          </div>
        </div>
        <div className="w-full px-4">
          <p className="text-sm text-center">All rights reserved © Little Lemon Ltd. {new Date().getFullYear()}</p>
        </div>
      </section>
    </footer>
  )
}
