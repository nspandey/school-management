'use client';
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from 'react';
import Link from "next/link";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 6; // schools per page

  const fetchSchools = async () => {
    const res = await fetch(`/api/getSchools?search=${search}&page=${page}&limit=${limit}`);
    const data = await res.json();
    setSchools(data.schools);
    setTotal(data.total);
  };

  useEffect(() => {
    fetchSchools();
  }, [search, page]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className='p-6'>
      <h1 className='text-2xl font-bold text-center mb-6'>Schools List</h1>

      {/* Search Bar */}
      <div className='flex justify-center mb-6'>
        <input
          type='text'
          placeholder='Search by name, city, or state...'
          className='border p-2 rounded-lg w-full max-w-md focus:ring-2 focus:ring-indigo-400 outline-none'
          value={search}
          onChange={e => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {/* Schools Grid */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        {schools.map(school => (
          <Link key={school.id} href={`/schools/${school.id}`} className='cursor-pointer'>
            <motion.div 
              whileHover={{ scale: 1.03, boxShadow: "0px 8px 20px rgba(0,0,0,0.15)" }}
              className='border rounded-lg shadow p-4 transition'
            >
              {school.image && (
                <img
                  src={school.image}
                  alt={school.name}
                  className='w-full h-40 object-cover rounded'
                />
              )}
              <h2 className='text-lg font-bold mt-2'>{school.name}</h2>
              <p className='text-gray-600'>
                {school.address}, {school.city}, {school.state}
              </p>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 space-x-2 flex-wrap items-center">
          {/* Prev Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className={`px-4 py-2 rounded-lg border transition flex items-center gap-1 font-medium ${
              page === 1
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-white text-indigo-600 hover:bg-indigo-50"
            }`}
          >
            ← Prev
          </motion.button>

          {/* Page Numbers */}
          <AnimatePresence initial={false}>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .slice(Math.max(0, page - 3), Math.min(totalPages, page + 2))
              .map((p) => (
                <motion.button
                  key={p}
                  onClick={() => setPage(p)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className={`px-4 py-2 rounded-lg border font-medium transition ${
                    page === p
                      ? "bg-indigo-600 text-white shadow-lg"
                      : "bg-white text-indigo-600 hover:bg-indigo-50"
                  }`}
                >
                  {p}
                </motion.button>
              ))}
          </AnimatePresence>

          {/* Next Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className={`px-4 py-2 rounded-lg border transition flex items-center gap-1 font-medium ${
              page === totalPages
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-white text-indigo-600 hover:bg-indigo-50"
            }`}
          >
            Next →
          </motion.button>
        </div>
      )}
    </div>
  );
}
