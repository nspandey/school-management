"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { motion } from "framer-motion";

export default function AddSchool() {
  const { register, handleSubmit, reset } = useForm();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("address", data.address);
    formData.append("city", data.city);
    formData.append("state", data.state);
    formData.append("contact", data.contact);
    formData.append("email_id", data.email_id);
    formData.append("image", data.image[0]);

    const res = await fetch("/api/addSchool", {
      method: "POST",
      body: formData,
    });

    const result = await res.json();
    setLoading(false);

    if (res.ok) {
      setMessage("✅ " + result.message);
      reset();
      setTimeout(() => setMessage(""), 4000);
    } else {
      setMessage("❌ " + (result.error || "Something went wrong"));
      setTimeout(() => setMessage(""), 4000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-100 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8"
      >
        <h1 className="text-3xl font-extrabold text-center text-indigo-600 mb-6">
          🏫 Add School
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">School Name</label>
            <input
              {...register("name", { required: true })}
              placeholder="Enter school name"
              className="w-full border rounded-lg px-4 py-2 text-gray-800 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Address</label>
            <input
              {...register("address", { required: true })}
              placeholder="Enter address"
              className="w-full border rounded-lg px-4 py-2 text-gray-800 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          {/* City + State */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">City</label>
              <input
                {...register("city", { required: true })}
                placeholder="City"
                className="w-full border rounded-lg px-4 py-2 text-gray-800 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">State</label>
              <input
                {...register("state", { required: true })}
                placeholder="State"
                className="w-full border rounded-lg px-4 py-2 text-gray-800 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Contact + Email */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Contact</label>
              <input
                {...register("contact", { required: true })}
                placeholder="Phone number"
                className="w-full border rounded-lg px-4 py-2 text-gray-800 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Email</label>
              <input
                {...register("email_id", { required: true })}
                type="email"
                placeholder="School email"
                className="w-full border rounded-lg px-4 py-2 text-gray-800 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">School Image</label>
            <input
              {...register("image", { required: true })}
              type="file"
              className="w-full border rounded-lg px-4 py-2 bg-gray-50 cursor-pointer text-gray-800 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            whileTap={{ scale: 0.95 }}
            disabled={loading}
            className={`w-full py-3 rounded-lg text-white font-semibold shadow-md transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {loading ? "Submitting..." : "Add School"}
          </motion.button>
        </form>

        {/* Success/Error Message */}
        {message && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 text-center font-medium ${
              message.startsWith("✅") ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
