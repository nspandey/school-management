'use client';
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SchoolDetails() {
  const router = useRouter();
  const { id } = router.query;
  const [school, setSchool] = useState(null);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/getSchoolById?id=${id}`)
      .then(res => res.json())
      .then(data => setSchool(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!school)
    return (
      <p className="text-center mt-20 text-gray-500 text-lg animate-pulse">
        Loading...
      </p>
    );

  return (
    <motion.div
    
      className="p-6 max-w-5xl mx-auto space-y-8"
    >
      {/* Back Link */}
      <div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="inline-block"
      >
        <Link
          href="/showSchools"
          className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-full shadow transition"
        >
          ← Back to Schools
        </Link>
      </div>

      {/* School Header */}
      <div
        className="flex flex-col md:flex-row gap-6 items-center bg-gradient-to-r from-indigo-50 to-indigo-100 p-6 rounded-3xl shadow-xl"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        {school.image && (
          <img
            src={school.image}
            alt={school.name}
            className="w-full md:w-64 h-52 object-cover rounded-xl shadow-lg"
          />
        )}
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700">
            {school.name}
          </h1>
          <p className="text-gray-700 mt-2 text-lg">
            {school.board} | {school.type} | Hostel:{" "}
            {school.hostel_facility ? "Yes" : "No"}
          </p>
          {/* Apply Now Button */}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}
            whileTap={{ scale: 0.95 }}
            className="mt-5 px-8 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-semibold shadow-lg hover:from-indigo-700 hover:to-indigo-600 transition"
          >
            Apply Now
          </motion.button>
        </div>
      </div>

      {/* School Info */}
      <motion.div
        className="bg-white p-6 rounded-2xl shadow-lg space-y-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-4">School Information</h2>
        <div className="space-y-2 text-gray-700">
          <p><span className="font-semibold">Address:</span> {school.address}, {school.city}, {school.state}</p>
          <p><span className="font-semibold">Contact:</span> {school.contact}</p>
          <p><span className="font-semibold">Email:</span> {school.email_id}</p>
          {school.review && <p><span className="font-semibold">Review:</span> {school.review}</p>}
          {school.principal_name && (
            <p><span className="font-semibold">Principal:</span> {school.principal_name} ({school.principal_contact})</p>
          )}
        </div>
      </motion.div>

      {/* Location Details */}
      <motion.div
        className="bg-white p-6 rounded-2xl shadow-lg space-y-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Location Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
          <p><span className="font-semibold">Nearest Railway Station:</span> {school.nearest_railway_station} ({school.nearest_railway_station_distance})</p>
          <p><span className="font-semibold">Nearest Police Station:</span> {school.nearest_police_station} ({school.nearest_police_station_distance})</p>
          <p><span className="font-semibold">Nearest Bank:</span> {school.nearest_bank} ({school.nearest_bank_distance})</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
