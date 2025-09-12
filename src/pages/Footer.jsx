import React from 'react'
import { TypographyH1 } from "@/components/typography/TypographyH1";
import { TypographyH2 } from "@/components/typography/TypographyH2";
import { TypographyP }  from "@/components/typography/TypographyP";
import FooterMenu from '@/components/FooterMenu';
import { FaGlobe, FaGithub, FaLinkedinIn } from 'react-icons/fa';


export default function Footer() {
  return (
    <footer className="w-full flex flex-col justify-between nav-blur-bottom pt-20 pb-30">
      <section className="flex flex-col gap-8 w-full flex-1">
        {/* Main footer content */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
          {/* Logo & Title */}
          <div className="flex items-center">
          <img src="/logo.png" alt="Little Lemon Logo" className="h-24 sm:h-32 md:h-40 lg:h-48 w-auto object-contain" />
          <div>
            <TypographyH1 className="text-left text-4xl sm:text-5xl md:text-7xl">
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
        <div className="space-y-4 flex flex-col items-center justify-center">
              {/* <TypographyH2>Social Media</TypographyH2> */}
              <ul className='flex gap-6 justify-center items-center'>
                <li><a href="https://www.linkedin.com/in/leifmoore/" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500 "><FaGlobe/></a></li>
                <li><a href="https://leif.design/" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500 "><FaLinkedinIn/></a></li>
                <li><a href="https://github.com/leifmoore" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500"><FaGithub/></a></li>
              </ul>
          </div>
        <div className="w-full px-4">
          <p className="text-sm text-center">All rights reserved © Little Lemon Ltd. {new Date().getFullYear()}</p>
        </div>
      </section>
    </footer>
  )
}
