import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function BirthdayCard() {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

  const sisterName = "Shahzeen Fatima";
  const yourName = "Abdul Ahad Baig";

  const pages = [
    {
      title: "Dear Sister 💖",
      content: [
        "Happy Birthday to you! 🎉",
        "May your life be full of joy ✨",
        "You are truly special 🌸"
      ]
    },
    {
      title: "Wishes ✨",
      content: [
        "Stay happy always 😊",
        "May all your dreams come true 🌈",
        "Keep shining like a star ⭐"
      ]
    },
    {
      title: "Final Note 💌",
      content: [
        "Enjoy your special day 🎂",
        "Lots of love and blessings ❤️",
        "Stay strong and smiling always 🌷"
      ]
    }
  ];

  const nextPage = () => {
    if (page < pages.length - 1) setPage(page + 1);
  };

  const prevPage = () => {
    if (page > 0) setPage(page - 1);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 relative overflow-hidden">

      {/* decorations */}
      <div className="absolute top-10 left-10 text-4xl">🎈</div>
      <div className="absolute top-20 right-16 text-4xl">🌸</div>
      <div className="absolute bottom-20 left-20 text-4xl">🧸</div>
      <div className="absolute bottom-10 right-10 text-4xl">🎀</div>

      {/* CLOSED BOOK */}
      {!open ? (
        <motion.div
          onClick={() => setOpen(true)}
          initial={{ rotateY: 0, scale: 0.9 }}
          animate={{ rotateY: [0, 10, -10, 0], scale: 1 }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="cursor-pointer w-72 h-96 bg-amber-800 rounded-xl shadow-2xl flex items-center justify-center relative"
          style={{ perspective: 1000 }}
        >
          <div className="absolute left-0 top-0 h-full w-4 bg-amber-950 rounded-l-xl"></div>

          <div className="text-center text-white">
            <p className="text-2xl font-bold">📖 Birthday Book</p>
            <p className="text-sm mt-2">Click to open</p>
          </div>
        </motion.div>
      ) : (
        /* OPEN BOOK */
        <div className="flex items-center gap-2" style={{ perspective: 1200 }}>

          {/* LEFT PAGE */}
          <motion.div
            key={page}
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="w-72 h-96 bg-white rounded-l-2xl shadow-2xl p-5 border-r"
          >
            <h2 className="text-xl font-bold text-pink-600 mb-3">
              {pages[page].title}
            </h2>

            <p className="mb-2 text-gray-700">
              Dear <span className="font-semibold">{sisterName}</span>,
            </p>

            <div className="space-y-2 text-gray-600 text-sm">
              {pages[page].content.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                >
                  • {line}
                </motion.p>
              ))}
            </div>
          </motion.div>

          {/* RIGHT PAGE */}
          <div className="w-72 h-96 bg-pink-50 rounded-r-2xl shadow-2xl p-5 flex flex-col justify-between">
            <div>
              <h3 className="text-pink-700 font-bold">Page {page + 1}</h3>
              <p className="text-gray-600 mt-2">
                Turn pages to see more wishes 📖✨
              </p>
            </div>

            <div className="bg-white p-3 rounded-xl shadow">
              <p className="text-sm">From your brother</p>
              <p className="font-bold text-pink-700">{yourName}</p>
            </div>

            {/* controls */}
            <div className="flex justify-between mt-4">
              <button
                onClick={prevPage}
                className="px-3 py-1 bg-pink-200 rounded"
              >
                ◀ Prev
              </button>

              <button
                onClick={nextPage}
                className="px-3 py-1 bg-pink-200 rounded"
              >
                Next ▶
              </button>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
