const PrivacyPolicy = () => {
  return (
    <section className="bg-[#0b0117] text-white min-h-screen">

      {/* Header */}
      <div className="text-center pt-20">

        <h1
          className="
          text-[90px]
          font-semibold
          tracking-wide
        "
        >
          Privacy Policy
        </h1>

        <p className="text-gray-400 text-[22px] mt-6">
          Before Trading And Investment, Please Have A Look At This
        </p>

      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto mt-24 px-10 pb-32">

        {/* Section 1 */}
        <div>

          <h2 className="text-[45px] mb-8">
            About NFTs
          </h2>

          <p
            className="
            text-gray-400
            text-[20px]
            leading-[45px]
          "
          >
            NFTs are individual tokens with valuable information stored in them.
            Because they hold a value primarily set by the market and demand,
            they can be bought and sold just like other physical types of art.
            NFTs’ unique data makes it easy to verify and validate their
            ownership and the transfer of tokens between owners. What You Need
            to Know. NFTs are unique cryptographic tokens that exist on a
            blockchain and cannot be replicated. NFTs can represent real-world
            items like artwork and real estate.
          </p>

          <div className="w-full h-[1px] bg-[#2b1839] mt-14"></div>

        </div>

        {/* Section 2 */}
        <div className="mt-20">

          <h2 className="text-[45px] mb-8">
            About Blockchain
          </h2>

          <p
            className="
            text-gray-400
            text-[20px]
            leading-[45px]
          "
          >
            NFTs are individual tokens with valuable information stored in them.
            Because they hold a value primarily set by the market and demand,
            they can be bought and sold just like other physical types of art.
            NFTs unique data makes it easy to verify and validate their
            ownership and the transfer of tokens between owners. NFTs can
            represent real-world items like artwork and real estate.
            “Tokenizing” these real-world tangible assets makes buying,
            selling, and trading them more efficient while reducing the
            probability of fraud.
          </p>

          <div className="w-full h-[1px] bg-[#2b1839] mt-14"></div>

        </div>

        {/* Section 3 */}
        <div className="mt-20">

          <h2 className="text-[45px] mb-8">
            Disclaimer Of Information
          </h2>

          <p
            className="
            text-gray-400
            text-[20px]
            leading-[45px]
          "
          >
            NFTs are individual tokens with valuable information stored in them.
            Because they hold a value primarily set by the market and demand,
            they can be bought and sold just like other physical types of art.
            NFTs unique data makes it easy to verify and validate their
            ownership and the transfer of tokens between owners.
          </p>

          <p
            className="
            text-gray-400
            text-[20px]
            leading-[45px]
            mt-10
          "
          >
            What You Need to Know. NFTs are unique cryptographic tokens that
            exist on a blockchain and cannot be replicated. NFTs can represent
            real-world items like artwork and real estate. “Tokenizing” these
            real-world tangible assets makes buying, selling, and trading them
            more efficient while reducing the probability of fraud.
          </p>

          <p
            className="
            text-gray-400
            text-[20px]
            leading-[45px]
            mt-10
          "
          >
            NFTs unique data makes it easy to verify and validate their
            ownership and the transfer of tokens between owners. NFTs can
            represent real-world items like artwork and real estate.
          </p>

          <div className="w-full h-[1px] bg-[#2b1839] mt-14"></div>

        </div>

        {/* Section 4 */}
        <div className="mt-20">

          <h2 className="text-[45px] mb-8">
            Your Information Is Save With Us
          </h2>

          <p
            className="
            text-gray-400
            text-[20px]
            leading-[45px]
          "
          >
            NFTs are individual tokens with valuable information stored in them.
            Because they hold a value primarily set by the market and demand,
            they can be bought and sold just like other physical types of art.
            NFTs unique data makes it easy to verify and validate their
            ownership and the transfer of tokens between owners.
          </p>

        </div>

      </div>

      {/* Subscribe */}
      <div className="pb-24 flex flex-col items-center">

        <h1
          className="
          text-[70px]
          font-semibold
          mb-10
        "
        >
          Ready For Next NFT Drop?
        </h1>

        {/* Input */}
        <div
          className="
          w-[700px]
          h-[90px]
          rounded-[18px]
          border border-pink-500
          flex items-center justify-between
          px-5
          bg-[#14081f]
        "
        >

          <input
            type="email"
            placeholder="info@gmail.com"
            className="
            bg-transparent
            outline-none
            text-[22px]
            text-white
            w-full
            placeholder:text-gray-500
          "
          />

          <button
            className="
            w-[90px]
            h-[60px]
            rounded-[12px]
            bg-gradient-to-r
            from-pink-500
            to-purple-600
            text-white
            text-[30px]
          "
          >
            ▶
          </button>

        </div>

      </div>

    </section>
  );
};

export default PrivacyPolicy;