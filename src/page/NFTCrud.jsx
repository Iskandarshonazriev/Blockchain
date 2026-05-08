import { useState } from "react";
import { useFormik } from "formik";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";

const NFTCrud = () => {
  const [nfts, setNfts] = useState([
    {
      id: 1,
      title: "Monkey Ape",
      author: "@JSmith",
      price: "4.89 ETH",
      image:
        "https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=600",
    },
    {
      id: 2,
      title: "Moonfall",
      author: "@JSmith",
      price: "4.89 ETH",
      image:
        "https://images.unsplash.com/photo-1514416432279-50fac261c406?q=80&w=600",
    },
     {
      id: 3,
      title: "Moonfall",
      author: "@JSmith",
      price: "4.89 ETH",
      image:
        "https://images.unsplash.com/photo-1514416432279-50fac261c406?q=80&w=600",
    },
     {
      id: 4,
      title: "Moonfall",
      author: "@JSmith",
      price: "4.89 ETH",
      image:
        "https://images.unsplash.com/photo-1514416432279-50fac261c406?q=80&w=600",
    },
     {
      id: 5,
      title: "Moonfall",
      author: "@JSmith",
      price: "4.89 ETH",
      image:
        "https://images.unsplash.com/photo-1514416432279-50fac261c406?q=80&w=600",
    },
     {
      id: 6,
      title: "Moonfall",
      author: "@JSmith",
      price: "4.89 ETH",
      image:
        "https://images.unsplash.com/photo-1514416432279-50fac261c406?q=80&w=600",
    },
     {
      id: 7,
      title: "Moonfall",
      author: "@JSmith",
      price: "4.89 ETH",
      image:
        "https://images.unsplash.com/photo-1514416432279-50fac261c406?q=80&w=600",
    },
     {
      id: 8,
      title: "Moonfall",
      author: "@JSmith",
      price: "4.89 ETH",
      image:
        "https://images.unsplash.com/photo-1514416432279-50fac261c406?q=80&w=600",
    },

  ]);

  const [editId, setEditId] = useState(null);

  const formik = useFormik({
    initialValues: {
      title: "",
      author: "",
      price: "",
      image: "",
    },

    onSubmit: (values, { resetForm }) => {
      if (editId) {
        setNfts(
          nfts.map((item) =>
            item.id === editId
              ? { ...values, id: editId }
              : item
          )
        );

        setEditId(null);
      } else {
        const newNFT = {
          id: Date.now(),
          ...values,
        };

        setNfts([...nfts, newNFT]);
      }

      resetForm();
    },
  });

  function deleteNFT(id) {
    setNfts(nfts.filter((item) => item.id !== id));
  }

  function editNFT(item) {
    setEditId(item.id);

    formik.setValues({
      title: item.title,
      author: item.author,
      price: item.price,
      image: item.image,
    });
  }

  return (
    <section className="min-h-screen p-10">
<Link to={"/create"}>
    <Button sx={{backgroundColor: "pink" , marginLeft:"90%"}} variant="contained">ADD +</Button>

</Link>

      <div className="grid grid-cols-4 gap-8">

        {nfts.map((item) => (
          <div
            key={item.id}
            className="
            bg-gradient-to-b
            from-[#2b1f3b]
            to-[#161021]
            rounded-[25px]
            p-5
            border border-[#3d2d55]
          "
          >

            {/* Image */}
            <div className="relative">

              <img
                src={item.image}
                alt=""
                className="
                w-full h-[260px]
                object-cover
                rounded-[20px]
              "
              />

              <div
                className="
                absolute top-4 right-4
                bg-black/40
                px-3 py-1
                rounded-full
                text-white
              "
              >
                ♡ 341
              </div>

            </div>

            {/* Info */}
            <div className="flex items-center gap-3 mt-5">

              <img
                src="https://i.pravatar.cc/100"
                alt=""
                className="w-[45px] h-[45px] rounded-full"
              />

              <div>
                <h2 className="text-white text-[32px]">
                  {item.title}
                </h2>

                <p className="text-gray-400 text-[18px]">
                  By {item.author}
                </p>
              </div>

            </div>

            {/* Price */}
            <div className="flex items-center justify-between mt-6">

              <p className="text-white text-[20px]">
                On Sale 🔥
              </p>

              <div className="text-right">

                <h3 className="text-white text-[24px]">
                  {item.price}
                </h3>

                <p className="text-gray-400 text-[16px]">
                  ($ 654,874.86)
                </p>

              </div>

            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-8">

            <Link to="/create">
              <button
                onClick={() => editNFT(item)}
                className="
                flex-1
                py-4
                border border-pink-500
                text-white
                bg-[#24132f]
              "
              >
                Edit
              </button>
            </Link>

              <button
                onClick={() => deleteNFT(item.id)}
                className="
                flex-1
                py-4
                bg-red-500
                text-white
              "
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default NFTCrud;