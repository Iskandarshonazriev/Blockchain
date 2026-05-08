import { useFormik } from "formik";

const User = () => {

  const formik = useFormik({
    initialValues: {
      fullName: "",
      userName: "",
      facebook: "",
      twitter: "",
      bio: "",
    },

    onSubmit: (values) => {
      console.log(values);
    },
  });

  return (
    <section className="bg-[#0b0117] min-h-screen text-white">

      {/* Banner */}
      <div className="relative">

        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1400"
          alt=""
          className="w-full h-[320px] object-cover"
        />

        {/* Followers */}
        <p className="absolute left-20 bottom-10 text-[22px]">
          431 Followers | 13 Following
        </p>

        {/* Camera */}
        <div
          className="
          absolute right-10 bottom-10
          w-[70px] h-[70px]
          rounded-full
          bg-white/20
          backdrop-blur-xl
          flex items-center justify-center
        "
        >
          📷
        </div>

        {/* Avatar */}
        <div
          className="
          absolute
          left-1/2
          -bottom-[70px]
          -translate-x-1/2
          text-center
        "
        >

          <img
            src="https://i.pravatar.cc/200"
            alt=""
            className="
            w-[140px]
            h-[140px]
            rounded-full
            border-[6px]
            border-[#0b0117]
            object-cover
          "
          />

          <h1 className="text-[35px] mt-5">
            Update Your Profile
          </h1>

        </div>

      </div>

      {/* Form */}
      <form
        onSubmit={formik.handleSubmit}
        className="
        max-w-[1100px]
        mx-auto
        pt-[180px]
        pb-24
      "
      >

        {/* Title */}
        <div>

          <h2 className="text-[36px] text-gray-300">
            User Profile Information
          </h2>

          <div className="w-full h-[1px] bg-[#2d1b3d] mt-8 mb-16"></div>

        </div>

        {/* Inputs */}
        <div className="grid grid-cols-2 gap-12">

          {/* Full Name */}
          <div>

            <label className="text-[28px] text-gray-300">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              placeholder="Faizan Sayani"
              value={formik.values.fullName}
              onChange={formik.handleChange}
              className="
              mt-5
              w-full
              h-[90px]
              rounded-[18px]
              border border-[#342048]
              bg-transparent
              px-8
              text-[24px]
              outline-none
            "
            />

          </div>

          {/* Username */}
          <div>

            <label className="text-[28px] text-gray-300">
              User Name
            </label>

            <div className="relative">

              <input
                type="text"
                name="userName"
                placeholder="Faizan123"
                value={formik.values.userName}
                onChange={formik.handleChange}
                className="
                mt-5
                w-full
                h-[90px]
                rounded-[18px]
                border border-[#342048]
                bg-transparent
                px-8
                text-[24px]
                outline-none
              "
              />

              <span className="absolute right-8 top-[50%] -translate-y-1/2 text-green-400 text-[28px]">
                ✔
              </span>

            </div>

          </div>

          {/* Facebook */}
          <div>

            <label className="text-[28px] text-gray-300">
              Facebook
            </label>

            <input
              type="text"
              name="facebook"
              placeholder="www.facebook.com"
              value={formik.values.facebook}
              onChange={formik.handleChange}
              className="
              mt-5
              w-full
              h-[90px]
              rounded-[18px]
              border border-[#342048]
              bg-transparent
              px-8
              text-[24px]
              outline-none
            "
            />

          </div>

          {/* Twitter */}
          <div>

            <label className="text-[28px] text-gray-300">
              Twitter
            </label>

            <input
              type="text"
              name="twitter"
              placeholder="www.twitter.com"
              value={formik.values.twitter}
              onChange={formik.handleChange}
              className="
              mt-5
              w-full
              h-[90px]
              rounded-[18px]
              border border-[#342048]
              bg-transparent
              px-8
              text-[24px]
              outline-none
            "
            />

          </div>

        </div>

        {/* Bio */}
        <div className="mt-14">

          <label className="text-[28px] text-gray-300">
            Bio
          </label>

          <textarea
            name="bio"
            placeholder="Write your bio..."
            value={formik.values.bio}
            onChange={formik.handleChange}
            className="
            mt-5
            w-full
            h-[300px]
            rounded-[18px]
            border border-[#342048]
            bg-transparent
            p-8
            text-[24px]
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
            text-[24px]
            bg-gradient-to-r
            from-pink-500
            to-purple-600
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

    </section>
  );
};

export default User;