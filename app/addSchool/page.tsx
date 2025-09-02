"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

type FormData = {
  name: string;
  address: string;
  city: string;
  state: string;
  contact: string;
  email_id: string;
  image: FileList;
};

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  const [message, setMessage] = useState("");
  const router = useRouter();

  const onSubmit = async (data: FormData) => {
    let imagePath = "";

    // Upload to Cloudinary first
    if (data.image && data.image[0]) {
      const formData = new FormData();
      formData.append("image", data.image[0]);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadRes.json();
      imagePath = uploadData.filePath; // Cloudinary URL
    }

    // Save school details to MySQL
    const res = await fetch("/api/schools", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        image: imagePath,
      }),
    });

    const result = await res.json();
    setMessage(result.message);

    if (res.ok) {
      router.push("/showSchools");
    }
  };


  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white p-8 rounded-2xl shadow-2xl space-y-5 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">
          ✨ Add School
        </h2>

        <input {...register("name", { required: true })} placeholder="School Name"
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none text-black" />
        {errors.name && <p className="text-red-500 text-sm">Name is required</p>}

        <input {...register("email_id", { required: true, pattern: /^\S+@\S+$/i })}
          placeholder="Email" className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none text-black" />
        {errors.email_id && <p className="text-red-500 text-sm">Valid email required</p>}

        <input
          {...register("contact", {
            required: "Contact number is required",
            pattern: {
              value: /^[0-9]{10,15}$/,
              message: "Enter a valid contact number",
            },
          })}
          placeholder="Contact Number"
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none text-black"
        />
        {errors.contact && <p className="text-red-500 text-sm">{errors.contact.message}</p>}

        <input
          {...register("address", { required: "Address is required" })}
          placeholder="Address"
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none text-black"
        />
        {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}

        <input
          {...register("city", { required: "City is required" })}
          placeholder="City"
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none text-black"
        />
        {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}

        <input
          {...register("state", { required: "State is required" })}
          placeholder="State"
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none text-black"
        />
        {errors.state && <p className="text-red-500 text-sm">{errors.state.message}</p>}

        <input
          type="file"
          {...register("image", {
            required: "Image is required",
            validate: {
              fileType: (files) =>
                files && files[0] && ["image/jpeg", "image/png", "image/jpg"].includes(files[0].type)
                  ? true
                  : "Only JPG, JPEG, PNG files are allowed",
            },
          })}
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none text-black"
        />
        {errors.image && <p className="text-red-500 text-sm">{errors.image.message}</p>}

       <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-lg"
        >
          🚀 Submit
        </motion.button>

        {message && <p className="text-green-600 text-center font-semibold mt-3">{message}</p>}
      </motion.form>
    </div>
  );
}
