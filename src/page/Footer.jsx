import React from 'react'
import Logo from "../img/Logo.png"

const Footer = () => {
  return (
  <>
  <footer className="bg-[#0b0117] pt-24 pb-10 px-20 border-t border-[#2a1638] ">

  {/* Top */}
  <div className="flex items-start justify-between max-w-[1400px] m-auto">

    {/* Logo + Text */}
    <div className="max-w-[350px]">
<img src={Logo} alt="" />

      <p
        className="
        text-gray-400
        text-[22px]
        leading-[40px]
        mt-6
      "
      >
        Discover rare NFTs, collect digital art,
        and explore the future of blockchain
        marketplace with Shihami.
      </p>

      {/* Social */}
      <div className="flex items-center gap-5 mt-8">

        <div
          className="
          w-[60px]
          h-[60px]
          rounded-full
          bg-[#1d1029]
          border border-pink-500
          flex items-center justify-center
          text-white text-[24px]
          hover:bg-pink-500
          duration-300
          cursor-pointer
        "
        >
          F
        </div>

        <div
          className="
          w-[60px]
          h-[60px]
          rounded-full
          bg-[#1d1029]
          border border-pink-500
          flex items-center justify-center
          text-white text-[24px]
          hover:bg-pink-500
          duration-300
          cursor-pointer
        "
        >
          X
        </div>

        <div
          className="
          w-[60px]
          h-[60px]
          rounded-full
          bg-[#1d1029]
          border border-pink-500
          flex items-center justify-center
          text-white text-[24px]
          hover:bg-pink-500
          duration-300
          cursor-pointer
        "
        >
          I
        </div>

      </div>

    </div>

    {/* Links */}
    <div className="flex gap-28">

      {/* Marketplace */}
      <div>

        <h2 className="text-white text-[32px] font-semibold mb-8">
          Marketplace
        </h2>

        <ul className="space-y-5 text-gray-400 text-[22px]">

          <li className="hover:text-pink-500 cursor-pointer duration-300">
            Explore
          </li>

          <li className="hover:text-pink-500 cursor-pointer duration-300">
            Trending NFTs
          </li>

          <li className="hover:text-pink-500 cursor-pointer duration-300">
            Auctions
          </li>

          <li className="hover:text-pink-500 cursor-pointer duration-300">
            Collections
          </li>

        </ul>

      </div>

      {/* Company */}
      <div>

        <h2 className="text-white text-[32px] font-semibold mb-8">
          Company
        </h2>

        <ul className="space-y-5 text-gray-400 text-[22px]">

          <li className="hover:text-pink-500 cursor-pointer duration-300">
            About
          </li>

          <li className="hover:text-pink-500 cursor-pointer duration-300">
            Careers
          </li>

          <li className="hover:text-pink-500 cursor-pointer duration-300">
            Blog
          </li>

          <li className="hover:text-pink-500 cursor-pointer duration-300">
            Contact
          </li>

        </ul>

      </div>

      {/* Support */}
      <div>

        <h2 className="text-white text-[32px] font-semibold mb-8">
          Support
        </h2>

        <ul className="space-y-5 text-gray-400 text-[22px]">

          <li className="hover:text-pink-500 cursor-pointer duration-300">
            Help Center
          </li>

          <li className="hover:text-pink-500 cursor-pointer duration-300">
            Terms Of Service
          </li>

          <li className="hover:text-pink-500 cursor-pointer duration-300">
            Privacy Policy
          </li>

          <li className="hover:text-pink-500 cursor-pointer duration-300">
            FAQ
          </li>

        </ul>

      </div>

    </div>

  </div>

  {/* Bottom */}
  <div
    className="
    border-t border-[#24112f]
    mt-16
    pt-8
    flex items-center justify-between
  "
  >

    <p className="text-gray-500 text-[20px]">
      © 2026 SHIHAMI. All Rights Reserved.
    </p>

    <p className="text-gray-500 text-[20px]">
      Designed With ❤️ By Iskandar Front-end Developer
    </p>

  </div>

</footer>
  </>
  )
}

export default Footer