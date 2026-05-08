import { Button } from '@mui/material'
import React from 'react'
import rec3 from "../img/Rectangle 3.png"
import rec4 from "../img/Rectangle 3 (1).png"
import elips from "../img/Ellipse 3.png"
import kur from "../img/d15f63e358c7ec8a35dafb1b5f9846bafb03ccad.png"
import NFTCrud from '../page/NFTCrud'
const Home = () => {
  return (
    <div className='max-w-[1400px] m-auto mt-[107px]'>
<section className='flex items-center justify-between'>
    <section>
        <h1 className='text-[64px] text-white font-bold'>EXPLORE, CREATE AND SELL YOU NFT'S ON SHIHAMI</h1>
        <p className='text-[25px] text-[#FFFFFFB3] mt-[19px]'>Shihami is the World’s first and largest NFT/Avatar marketplace</p>
    <div className="flex gap-6  p-10">
      
      <Button
        variant="contained"
        sx={{
          background: "linear-gradient(90deg, #ff00cc, #b300ff)",
          color: "#fff",
          padding: "14px 50px",
          fontSize: "20px",
          textTransform: "none",
          borderRadius: "0px",
          position: "relative",
          boxShadow: "none",
          overflow: "visible",

          "&::before": {
            content: '""',
            position: "absolute",
            top: "-6px",
            left: "-6px",
            width: "100%",
            height: "100%",
            border: "2px solid #ff00ff",
            zIndex: -1,
          },

          "&::after": {
            content: '""',
            position: "absolute",
            bottom: "-6px",
            right: "-6px",
            width: "100%",
            height: "100%",
            border: "2px solid #ff00ff",
            zIndex: -1,
          },

          "&:hover": {
            background: "linear-gradient(90deg, #ff00cc, #b300ff)",
            boxShadow: "0 0 20px #ff00ff",
          },
        }}
      >
        Explore More
      </Button>

      {/* Outline Button */}
      <Button
        variant="outlined"
        sx={{
          color: "#fff",
          border: "2px solid #b300ff",
          padding: "14px 50px",
          fontSize: "20px",
          textTransform: "none",
          borderRadius: "0px",
          position: "relative",
          overflow: "visible",

          "&::before": {
            content: '""',
            position: "absolute",
            top: "-6px",
            left: "-6px",
            width: "100%",
            height: "100%",
            border: "2px solid #ff00ff",
            zIndex: -1,
          },

          "&::after": {
            content: '""',
            position: "absolute",
            bottom: "-6px",
            right: "-6px",
            width: "100%",
            height: "100%",
            border: "2px solid #ff00ff",
            zIndex: -1,
          },

          "&:hover": {
            borderColor: "#ff00ff",
            boxShadow: "0 0 15px #ff00ff",
          },
        }}
      >
        Create
      </Button>
    </div>
    </section>
    <section>
          <section className="min-h-screen flex items-center justify-center">
      
      <div className="relative w-[850px] h-[500px]">

        {/* Left Card */}
        <div
          className="
          relative left-0 top-20 z-10
          w-[321px]
          h-[397px]
          left-[100px]
          rounded-[35px]
          bg-gradient-to-b from-[#2b1f3b] to-[#161021]
          border border-[#6b5c7e]
          overflow-hidden
          shadow-[0_0_40px_rgba(255,0,255,0.15)]
        "
        >
          <div className="p-4">
            <img
              src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=600"
              alt=""
              className="w-full h-[250px] object-cover rounded-[28px]"
            />
          </div>

          <div className="pb-8 text-center">
            <h2 className="text-white text-[30px] font-semibold">
              Bleeding Ghost
            </h2>

            <p className="text-[#d8d4df] text-[22px] mt-2">
              $ 152,793.17
            </p>
          </div>

          <div className="absolute bottom-0 left-0 w-full h-[120px] bg-gradient-to-t from-pink-500/40 to-transparent blur-2xl" />
        </div>

        {/* Center Card */}
        <div
          className="
          absolute left-[290px] top-0 z-20 scale-110
          w-[280px]
          rounded-[35px]
          bg-gradient-to-b from-[#2b1f3b] to-[#161021]
          border border-[#8b7ca3]
          overflow-hidden
          shadow-[0_0_50px_rgba(255,0,255,0.25)]
        "
        >
          <div className="p-4">
            <img
              src={rec3}
              alt=""
              className="w-full h-[270px] object-cover rounded-[28px]"
            />
          </div>

          <div className="pb-8 text-center">
            <h2 className="text-white text-[32px] font-semibold">
              Living Of The Art
            </h2>

            <p className="text-[#d8d4df] text-[22px] mt-2">
              $ 543,576.13
            </p>
          </div>

          <div className="absolute bottom-0 left-0 w-full h-[140px] bg-gradient-to-t from-pink-500/50 to-transparent blur-2xl" />
        </div>

        {/* Right Card */}
        <div
          className="
          absolute right-0 top-24 z-10
          w-[321px]
          h-[397px]
          r-[100px]
          rounded-[35px]
          bg-gradient-to-b from-[#2b1f3b] to-[#161021]
          border border-[#6b5c7e]
          overflow-hidden
          shadow-[0_0_40px_rgba(255,0,255,0.15)]
        "
        >
          <div className="p-4">
            <img
              src={rec4}
              alt=""
              className="w-full h-[250px] object-cover rounded-[28px]"
            />
          </div>

          <div className="pb-8 text-center">
            <h2 className="text-white text-[30px] font-semibold">
              Statue Of Vughae
            </h2>

            <p className="text-[#d8d4df] text-[22px] mt-2">
              $ 452,968.48
            </p>
          </div>

          <div className="absolute bottom-0 left-0 w-full h-[120px] bg-gradient-to-t from-pink-500/40 to-transparent blur-2xl" />
        </div>

      </div>
    </section>
    </section>
</section>


<section className='text-center'>
    <p className='text1'>Trade with world’s most trusted and fastest wallets</p>
    <h1 className='text-white text-[100px]'>Wallets We Support</h1>
</section>
<section className=" py-20">
  
  <div className="max-w-[1200px] mx-auto flex items-center justify-center gap-8">

    {/* Card 1 */}
    <div
      className="
      w-[200px]
      h-[250px]
      rounded-[20px]
      bg-gradient-to-b from-[#2a1f3d] to-[#1a1227]
      flex flex-col items-center justify-center
      shadow-[0_0_30px_rgba(255,255,255,0.03)]
    "
    >
      <div
        className="
        w-[120px]
        h-[120px]
        rounded-full
        bg-[#342945]
        flex items-center justify-center
      "
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg"
          alt=""
          className="w-[65px]"
        />
      </div>

      <h2 className="text-white text-[22px] mt-8">
        Metamask
      </h2>
    </div>

    {/* Card 2 */}
    <div
      className="
      w-[200px]
      h-[250px]
      rounded-[20px]
      bg-gradient-to-b from-[#2a1f3d] to-[#1a1227]
      flex flex-col items-center justify-center
    "
    >
      <div
        className="
        w-[120px]
        h-[120px]
        rounded-full
        bg-[#342945]
        flex items-center justify-center
      "
      >
        <img
          src="https://cryptologos.cc/logos/bnb-bnb-logo.png"
          alt=""
          className="w-[65px]"
        />
      </div>

      <h2 className="text-white text-[22px] mt-8">
        Binance
      </h2>
    </div>

    {/* Card 3 */}
    <div
      className="
      w-[200px]
      h-[250px]
      rounded-[20px]
      bg-gradient-to-b from-[#2a1f3d] to-[#1a1227]
      flex flex-col items-center justify-center
    "
    >
      <div
        className="
        w-[120px]
        h-[120px]
        rounded-full
        bg-[#342945]
        flex items-center justify-center
      "
      >
        <img
          src="https://trustwallet.com/assets/images/media/assets/TWT.png"
          alt=""
          className="w-[65px]"
        />
      </div>

      <h2 className="text-white text-[22px] mt-8">
        Trust Wallet
      </h2>
    </div>

    {/* Card 4 */}
    <div
      className="
      w-[200px]
      h-[250px]
      rounded-[20px]
      bg-gradient-to-b from-[#2a1f3d] to-[#1a1227]
      flex flex-col items-center justify-center
    "
    >
      <div
        className="
        w-[120px]
        h-[120px]
        rounded-full
        bg-[#342945]
        flex items-center justify-center
      "
      >
        <img
          src={elips}
          alt=""
          className="w-[65px]"
        />
      </div>

      <h2 className="text-white text-[22px] mt-8">
        Alpha
      </h2>
    </div>

    {/* Card 5 */}
    <div
      className="
      w-[200px]
      h-[250px]
      rounded-[20px]
      bg-gradient-to-b from-[#2a1f3d] to-[#1a1227]
      flex flex-col items-center justify-center
    "
    >
      <div
        className="
        w-[120px]
        h-[120px]
        rounded-full
        bg-[#342945]
        flex items-center justify-center
      "
      >
        <img
          src={kur}
          alt=""
          className="w-[65px] rounded-full"
        />
      </div>

      <h2 className="text-white text-[22px] mt-8">
        CoinGecko
      </h2>
    </div>

  </div>
</section>

<section className='text-center'>
<p className='text-[64px] text-[#F5FBF2]'>How it works</p>
</section>
<section className=" py-20">

  <section className="max-w-[1200px] mx-auto flex items-center justify-between">

    {/* Item 1 */}
    <div className="flex flex-col items-center relative">

      <div
        className="
        w-[80px]
        h-[80px]
        rounded-full
        bg-[#2a1f3d]
        flex items-center justify-center
      "
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.8}
          stroke="magenta"
          className="w-9 h-9"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5m-5 0h5m0 0v5m0-5h-5"
          />
        </svg>
      </div>

      <h2 className="text-white text-[28px] mt-6">
        Set Up Your Wallet
      </h2>

      {/* Line */}
      <div className="absolute top-[40px] left-[140px] w-[180px] border-t-2 border-dashed border-[#9a8bb0]" />

    </div>

    {/* Item 2 */}
    <div className="flex flex-col items-center relative">

      <div
        className="
        w-[80px]
        h-[80px]
        rounded-full
        bg-[#2a1f3d]
        flex items-center justify-center
      "
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.8}
          stroke="magenta"
          className="w-9 h-9"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 7h18M3 12h18M3 17h18"
          />
        </svg>
      </div>

      <h2 className="text-white text-[28px] mt-6 font-bold">
        Create Your Collection
      </h2>

      {/* Line */}
      <div className="absolute top-[40px] left-[210px] w-[180px] border-t-2 border-dashed border-[#9a8bb0]" />

    </div>

    {/* Item 3 */}
    <div className="flex flex-col items-center relative">

      <div
        className="
        w-[80px]
        h-[80px]
        rounded-full
        bg-[#2a1f3d]
        flex items-center justify-center
      "
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.8}
          stroke="magenta"
          className="w-9 h-9"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4v16m8-8H4"
          />
        </svg>
      </div>

      <h2 className="text-white text-[28px] mt-6 font-bold">
        Add Your NFTs
      </h2>

      {/* Line */}
      <div className="absolute top-[40px] left-[170px] w-[180px] border-t-2 border-dashed border-[#9a8bb0]" />

    </div>

    {/* Item 4 */}
    <div className="flex flex-col items-center">

      <div
        className="
        w-[80px]
        h-[80px]
        rounded-full
        bg-[#2a1f3d]
        flex items-center justify-center
      "
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.8}
          stroke="magenta"
          className="w-9 h-9"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3l7 4v10l-7 4-7-4V7l7-4z"
          />
        </svg>
      </div>

      <h2 className="text-white text-[28px] mt-6 font-bold">
        List Them For Sale
      </h2>

    </div>

  </section>
</section>
<section className="py-24 overflow-hidden">

  {/* Top Text */}
  <div className="text-center">

    <p className="text-[22px] text-white">
      Explore Our
      <span className="text-pink-500">
        {" "}Newly Released NFT Collection
      </span>
    </p>

    <h1
      className="
      text-white
      text-[110px]
      font-semibold
      mt-6
      leading-none
    "
    >
      Our Collection
    </h1>

  </div>

  {/* Cards */}
  <div
    className="
    relative
    mt-24
    flex
    items-center
    justify-center
    h-[500px]
  "
  >

    {/* Card 1 */}
    <div
      className="
      absolute
      left-[30px]
      w-[170px]
      h-[260px]
      rounded-[20px]
      overflow-hidden
      opacity-40
    "
    >
      <img
        src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=600"
        alt=""
        className="w-full h-full object-cover"
      />
    </div>

    {/* Card 2 */}
    <div
      className="
      absolute
      left-[90px]
      w-[220px]
      h-[330px]
      rounded-[22px]
      overflow-hidden
      border border-pink-500
    "
    >
      <img
        src="https://images.unsplash.com/photo-1578301979108-0d9ff7f5f6f8?q=80&w=600"
        alt=""
        className="w-full h-full object-cover"
      />
    </div>

    {/* Card 3 */}
    <div
      className="
      absolute
      left-[200px]
      z-10
      w-[280px]
      h-[420px]
      rounded-[24px]
      overflow-hidden
      border border-pink-500
    "
    >
      <img
        src="https://images.unsplash.com/photo-1514416432279-50fac261c406?q=80&w=600"
        alt=""
        className="w-full h-full object-cover"
      />
    </div>

    {/* Main Card */}
    <div
      className="
      relative
      z-20
      w-[340px]
      h-[500px]
      rounded-[26px]
      overflow-hidden
      border border-pink-500
      bg-[#25153d]
      shadow-[0_0_50px_rgba(255,0,255,0.25)]
    "
    >
      <img
        src="https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=600"
        alt=""
        className="w-full h-full object-cover"
      />
    </div>

    {/* Card 5 */}
    <div
      className="
      absolute
      right-[200px]
      z-10
      w-[280px]
      h-[420px]
      rounded-[24px]
      overflow-hidden
      border border-pink-500
    "
    >
      <img
        src="https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=600"
        alt=""
        className="w-full h-full object-cover"
      />
    </div>

    {/* Card 6 */}
    <div
      className="
      absolute
      right-[90px]
      w-[220px]
      h-[330px]
      rounded-[22px]
      overflow-hidden
      border border-pink-500
    "
    >
      <img
        src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=600"
        alt=""
        className="w-full h-full object-cover"
      />
    </div>

    {/* Card 7 */}
    <div
      className="
      absolute
      right-[30px]
      w-[170px]
      h-[260px]
      rounded-[20px]
      overflow-hidden
      opacity-40
    "
    >
      <img
        src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=600"
        alt=""
        className="w-full h-full object-cover"
      />
    </div>

  </div>

</section>
<NFTCrud/>
<br /><br /><br /><br />
<NFTCrud/>

<section className=" py-24 flex flex-col items-center">

  {/* Title */}
  <h1
    className="
    text-white
    text-[90px]
    font-bold
    mb-14
  "
  >
    Ready for Next NFT Drop?
  </h1>

  {/* Input Box */}
  <div
    className="
    w-[900px]
    h-[110px]
    border border-pink-500
    rounded-[25px]
    flex items-center
    justify-between
    px-6
    bg-gradient-to-r
    from-[#16071f]
    to-[#1b0825]
  "
  >

    {/* Input */}
    <input
      type="email"
      placeholder="info@gmail.com"
      className="
      bg-transparent
      outline-none
      text-white
      text-[32px]
      placeholder:text-gray-500
      w-full
    "
    />

    {/* Button */}
    <button
      className="
      w-[120px]
      h-[80px]
      rounded-[20px]
      bg-gradient-to-b
      from-pink-500
      to-purple-600
      flex items-center
      justify-center
      hover:scale-105
      duration-300
    "
    >

      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="white"
        viewBox="0 0 24 24"
        className="w-10 h-10"
      >
        <path d="M3 12h15"></path>
        <path d="M13 5l7 7-7 7"></path>
      </svg>

    </button>

  </div>

</section>
    </div>
  )
}

export default Home