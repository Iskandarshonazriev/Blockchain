import { useFormik } from "formik";
import { useState } from "react";

const Create = () => {

const [title,setTitle] = useState("")
const [author,setAuthor] = useState("")
const [price,setPrice] = useState("")

const [description,setDesc] = useState("")

    const [nfts, setNfts] = useState([]);
  const formik = useFormik({
    initialValues: {
      itemName: "",
      externalLink: "",
      collection: "",
      supply: "",
      blockchain: "",
      description: "",
    },

   onSubmit: (values, { resetForm }) => {

  const newNFT = {
    id: Date.now(),
    ...values,
  };

  setNfts([...nfts, newNFT]);

  resetForm();
},
  });

  return (
    <section className="bg-[#0b0117] min-h-screen text-white px-10">

      {/* Top */}
      <div className="text-center pt-20">

        <h1
          className="
          text-[85px]
          font-semibold
        "
        >
          Create Your Own Masterpiece
        </h1>

        <p className="text-gray-400 text-[22px] mt-6">
          Get Onboard And Earn Money Like A Pro
        </p>

      </div>

      <form
        onSubmit={formik.handleSubmit}
        className="
        max-w-[1400px]
        mx-auto
        mt-24
      "
      >

        {/* Upload */}
        <div
          className="
          border border-dashed border-gray-500
          rounded-[20px]
          h-[350px]
          flex flex-col items-center justify-center
          bg-gradient-to-r
          from-[#1a1028]
          to-[#221432]
        "
        >

          <div
            className="
            w-[80px]
            h-[80px]
            rounded-[18px]
            bg-[#32203f]
            flex items-center justify-center
            text-[40px]
          "
          >
            📁
          </div>

          <h2 className="text-[30px] mt-8">
            Drag And Drop Your NFT File Here
          </h2>

          <p className="text-gray-400 text-[18px] mt-4">
            Png, Jpg, Gif, Video Or Any File Up To 100mb
          </p>

          <label
            className="
            mt-8
            text-pink-500
            text-[20px]
            cursor-pointer
            underline
          "
          >
            Browse

            <input
              type="file"
              className="hidden"
            />

          </label>

        </div>

        {/* Inputs */}
        <div className="grid grid-cols-2 gap-16 mt-20">

          {/* Item Name */}
          <div>

            <label className="text-[26px] text-gray-300">
              Item Name
            </label>

            <input
              type="text"
              name="itemName"
              placeholder="Enter Item Name"
              value={formik.values.itemName}
              onChange={formik.handleChange}
              className="
              mt-5
              w-full
              h-[90px]
              rounded-[18px]
              border border-[#342048]
              bg-transparent
              px-8
              text-[22px]
              outline-none
            "
            />

          </div>

          {/* External Link */}
          <div>

            <label className="text-[26px] text-gray-300">
              External Link
            </label>

            <input
              type="text"
              name="externalLink"
              placeholder="https://yoursite.com/item/123"
              value={formik.values.externalLink}
              onChange={formik.handleChange}
              className="
              mt-5
              w-full
              h-[90px]
              rounded-[18px]
              border border-[#342048]
              bg-transparent
              px-8
              text-[22px]
              outline-none
            "
            />

          </div>

          {/* Collection */}
          <div>

            <label className="text-[26px] text-gray-300">
              Collection
            </label>

            <input
              type="text"
              name="collection"
              placeholder="Select Collection"
              value={formik.values.collection}
              onChange={formik.handleChange}
              className="
              mt-5
              w-full
              h-[90px]
              rounded-[18px]
              border border-[#342048]
              bg-transparent
              px-8
              text-[22px]
              outline-none
            "
            />

          </div>

          {/* Supply */}
          <div>

            <label className="text-[26px] text-gray-300">
              Supply
            </label>

            <input
              type="number"
              name="supply"
              placeholder="1"
              value={formik.values.supply}
              onChange={formik.handleChange}
              className="
              mt-5
              w-full
              h-[90px]
              rounded-[18px]
              border border-[#342048]
              bg-transparent
              px-8
              text-[22px]
              outline-none
            "
            />

          </div>

          {/* Blockchain */}
          <div>

            <label className="text-[26px] text-gray-300">
              Blockchain
            </label>

            <input
              type="text"
              name="blockchain"
              placeholder="Ethereum"
              value={formik.values.blockchain}
              onChange={formik.handleChange}
              className="
              mt-5
              w-full
              h-[90px]
              rounded-[18px]
              border border-[#342048]
              bg-transparent
              px-8
              text-[22px]
              outline-none
            "
            />

          </div>

        </div>

        {/* Description */}
        <div className="mt-16">

          <label className="text-[26px] text-gray-300">
            Description
          </label>

          <textarea
            name="description"
            placeholder="Provide A Detailed Description Of Your Item"
            value={formik.values.description}
            onChange={formik.handleChange}
            className="
            mt-5
            w-full
            h-[280px]
            rounded-[18px]
            border border-[#342048]
            bg-transparent
            p-8
            text-[22px]
            outline-none
            resize-none
          "
          ></textarea>

        </div>

        {/* Button */}
        <div className="flex justify-end mt-14">

          <button
            type="submit"
            className="
            px-14 py-5
            bg-gradient-to-r
            from-pink-500
            to-purple-600
            text-white
            text-[22px]
            rounded-[12px]
            border border-pink-400
            hover:scale-105
            duration-300
          "
          >
            Update Profile
          </button>

        </div>

      </form>

      {/* Subscribe */}
     <div className="grid grid-cols-3 gap-10 mt-24">

  {nfts.map((item) => (
    <div
      key={item.id}
      className="
      bg-gradient-to-b
      from-[#1a1028]
      to-[#221432]
      p-6
      rounded-[20px]
      border border-[#342048]
    "
    >

      <div
        className="
        h-[220px]
        rounded-[16px]
        bg-[#2d1c3f]
        flex items-center justify-center
        text-[70px]
      "
      >
        🖼️
      </div>

      <h2 className="text-[30px] mt-6">
        {item.itemName}
      </h2>

      <p className="text-gray-400 mt-3">
        {item.collection}
      </p>

      <p className="text-pink-500 mt-3">
        {item.blockchain}
      </p>

      <p className="text-gray-300 mt-5">
        Supply: {item.supply}
      </p>

      <p className="text-gray-500 mt-5 leading-8">
        {item.description}
      </p>

    </div>
  ))}

</div>

    </section>
  );
};

export default Create;