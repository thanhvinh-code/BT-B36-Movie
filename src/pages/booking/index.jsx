// import React, { useState } from "react";

// const rows = ["A","B","C","D","E","F","G","H","I","J"];
// const cols = 12;

// export default function BookingPage() {
//   const [selectedSeats, setSelectedSeats] = useState([]);
//   const bookedSeats = ["A3", "B5", "C7"]; // ghế đã đặt

//   const toggleSeat = (seat) => {
//     if (bookedSeats.includes(seat)) return;

//     if (selectedSeats.includes(seat)) {
//       setSelectedSeats(selectedSeats.filter((s) => s !== seat));
//     } else {
//       setSelectedSeats([...selectedSeats, seat]);
//     }
//   };

//   return (
//     <div
//       className="min-h-screen flex justify-center items-start p-6 bg-gradient-to-b from-gray-900 via-black to-gray-900"
//     >
//       <div className="flex flex-col lg:flex-row gap-6 w-full max-w-6xl">
//         {/* Ghế bên trái */}
//         <div className="flex-1 bg-black/60 p-6 rounded-xl shadow-xl text-center text-white">
//           <h2 className="text-2xl font-bold mb-2">Màn hình</h2>
//           <div className="w-4/5 h-3 mx-auto bg-gray-300 rounded mb-6"></div>

//           {/* Ghế */}
//           {rows.map((row) => (
//             <div key={row} className="flex justify-center mb-2">
//               {Array.from({ length: cols }, (_, i) => {
//                 const seat = `${row}${i + 1}`;
//                 const isBooked = bookedSeats.includes(seat);
//                 const isSelected = selectedSeats.includes(seat);

//                 return (
//                   <div
//                     key={seat}
//                     onClick={() => toggleSeat(seat)}
//                     className={`w-8 h-8 m-1 rounded flex items-center justify-center text-xs cursor-pointer transition
//                       ${
//                         isBooked
//                           ? "bg-yellow-600 cursor-not-allowed"
//                           : isSelected
//                           ? "bg-green-400 text-black"
//                           : "bg-gray-600 hover:bg-blue-500 hover:scale-110"
//                       }`}
//                   >
//                     {i + 1}
//                   </div>
//                 );
//               })}
//             </div>
//           ))}

//           {/* Legend */}
//           <div className="flex justify-center gap-6 mt-6 text-sm">
//             <div className="flex items-center gap-2">
//               <div className="w-5 h-5 bg-gray-600 rounded"></div> Ghế trống
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="w-5 h-5 bg-green-400 rounded"></div> Ghế đang chọn
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="w-5 h-5 bg-yellow-600 rounded"></div> Ghế đã đặt
//             </div>
//           </div>
//         </div>

//         {/* Thông tin bên phải */}
//         <div className="lg:w-1/3 bg-black/80 text-white p-6 rounded-xl shadow-xl h-fit">
//           <h3 className="text-xl font-bold mb-4">Danh sách ghế bạn chọn</h3>
//           {selectedSeats.length === 0 ? (
//             <p className="text-gray-400 italic">Chưa chọn ghế nào</p>
//           ) : (
//             <ul className="mb-4 space-y-2">
//               {selectedSeats.map((seat) => (
//                 <li
//                   key={seat}
//                   className="flex justify-between border-b border-gray-500 pb-1"
//                 >
//                   <span>{seat}</span>
//                   <span>90.000đ</span>
//                 </li>
//               ))}
//             </ul>
//           )}
//           <p className="text-lg font-semibold">
//             Tổng tiền: {selectedSeats.length * 90000} đ
//           </p>
//           <button className="mt-6 w-full py-2 bg-orange-500 rounded-lg font-bold hover:bg-orange-600 transition">
//             Xác nhận đặt vé
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }



// //  2
// // pages/BookingPage.jsx
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function BookingPage() {
//   const [selectedSeats, setSelectedSeats] = useState([]);
//   const navigate = useNavigate();

//   // Giả lập ghế đã đặt sẵn
//   const bookedSeats = ["A3", "A7", "A15", "A20", "A25"];

//   const toggleSeat = (seat) => {
//     if (bookedSeats.includes(seat)) return; // Không cho chọn ghế đã đặt

//     if (selectedSeats.includes(seat)) {
//       setSelectedSeats(selectedSeats.filter((s) => s !== seat));
//     } else {
//       setSelectedSeats([...selectedSeats, seat]);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white flex justify-center items-start p-6">
//       <div className="grid grid-cols-3 gap-6 w-full max-w-6xl">
//         {/* Ghế bên trái */}
//         <div className="col-span-2 bg-gray-800 p-4 rounded-xl">
//           <h2 className="text-center text-xl font-bold mb-4">Màn hình</h2>
//           <div className="grid grid-cols-10 gap-2">
//             {Array.from({ length: 50 }, (_, i) => `A${i + 1}`).map((seat) => {
//               const isBooked = bookedSeats.includes(seat);
//               const isSelected = selectedSeats.includes(seat);

//               return (
//                 <button
//                   key={seat}
//                   onClick={() => toggleSeat(seat)}
//                   disabled={isBooked}
//                   className={`w-10 h-10 rounded font-bold
//                     ${
//                       isBooked
//                         ? "bg-red-500 cursor-not-allowed" // ghế đã đặt
//                         : isSelected
//                         ? "bg-green-500" // ghế đang chọn
//                         : "bg-gray-600 hover:bg-gray-400" // ghế trống
//                     }`}
//                 >
//                   {seat}
//                 </button>
//               );
//             })}
//           </div>

//           {/* Chú thích màu ghế */}
//           <div className="flex gap-6 mt-6 justify-center text-sm">
//             <div className="flex items-center gap-2">
//               <div className="w-5 h-5 bg-gray-600 rounded"></div> Ghế trống
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="w-5 h-5 bg-green-500 rounded"></div> Ghế đang chọn
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="w-5 h-5 bg-red-500 rounded"></div> Ghế đã đặt
//             </div>
//           </div>
//         </div>

//         {/* Danh sách ghế bên phải */}
//         <div className="bg-gray-900 p-4 rounded-xl">
//           <h3 className="text-lg font-bold mb-3">Danh sách ghế bạn chọn</h3>
//           <ul className="mb-3">
//             {selectedSeats.map((seat) => (
//               <li key={seat}>{seat}</li>
//             ))}
//           </ul>
//           <p className="font-bold">
//             Tổng tiền: {selectedSeats.length * 90000} đ
//           </p>
//           <button
//             onClick={() =>
//               navigate("/checkout", { state: { selectedSeats } })
//             }
//             disabled={selectedSeats.length === 0}
//             className={`mt-4 w-full py-2 rounded-lg ${
//               selectedSeats.length === 0
//                 ? "bg-gray-500 cursor-not-allowed"
//                 : "bg-orange-500 hover:bg-orange-600"
//             }`}
//           >
//             Xác nhận đặt vé
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const rows = "ABCDEFGHIJ".split(""); // 10 hàng
const cols = 12; // 12 ghế / hàng
const PRICE = 90000;

const formatVND = (n) => n.toLocaleString("vi-VN") + " đ";

export default function BookingPage() {
  const navigate = useNavigate();

  // Giả lập ghế đã đặt sẵn
  const bookedSeats = useMemo(
    () => new Set(["A3", "A7", "B5", "C1", "D12", "E6", "F8", "H4", "I9", "J11"]),
    []
  );

  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seatId) => {
    if (bookedSeats.has(seatId)) return; // ghế đã đặt -> không chọn
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
    );
  };

  // Thông tin phim demo (có thể lấy từ API)
  const movie = {
    title: "CYBER CINEMA – The Quantum Heist",
    poster:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=900&auto=format&fit=crop",
    cinema: "Cyber CGV – Vincom Center",
    room: "Phòng 3 – 2D",
    showtime: "19:30, 30/08/2025",
    price: PRICE,
  };

  const goCheckout = () => {
    navigate("/checkout", {
      state: {
        movie,
        selectedSeats,
        total: selectedSeats.length * movie.price,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 to-black text-white">
      <div className="mx-auto max-w-7xl p-6 lg:p-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <img src={movie.poster} alt="" className="w-16 h-24 object-cover rounded-md" />
          <div>
            <h1 className="text-2xl font-bold">{movie.title}</h1>
            <p className="text-gray-300">{movie.cinema} • {movie.room}</p>
            <p className="text-gray-300">Suất: {movie.showtime}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT: Seat map */}
          <div className="lg:col-span-2 bg-gray-900/60 rounded-2xl p-5 shadow-xl">
            <div className="text-center mb-4">
              <div className="inline-block px-5 py-2 rounded-lg bg-orange-500/90 text-black font-bold">
                MÀN HÌNH
              </div>
            </div>

            {/* Ghế */}
            <div className="space-y-2">
              {rows.map((r) => (
                <div key={r} className="flex items-center justify-center gap-2">
                  <span className="w-6 text-sm text-gray-400">{r}</span>
                  {[...Array(cols)].map((_, i) => {
                    const seatId = `${r}${i + 1}`;
                    const isBooked = bookedSeats.has(seatId);
                    const isSelected = selectedSeats.includes(seatId);

                    return (
                      <button
                        key={seatId}
                        onClick={() => toggleSeat(seatId)}
                        disabled={isBooked}
                        title={seatId}
                        className={[
                          "w-9 h-9 rounded-md text-[11px] font-semibold transition",
                          "flex items-center justify-center select-none",
                          isBooked
                            ? "bg-gray-600/70 border border-gray-500 cursor-not-allowed"
                            : isSelected
                            ? "bg-green-500 text-black shadow"
                            : "bg-white/90 text-black hover:bg-blue-400 hover:text-white hover:scale-105",
                        ].join(" ")}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-6 justify-center mt-6 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-white/90 border"></span>
                <span>Ghế trống</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-green-500"></span>
                <span>Ghế đang chọn</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-gray-600/70 border border-gray-500"></span>
                <span>Ghế đã đặt</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Summary */}
          <div className="bg-gray-900/80 rounded-2xl p-6 shadow-xl h-fit">
            <h2 className="text-xl font-bold mb-4">Chi tiết đặt vé</h2>
            <div className="space-y-1 text-sm text-gray-300">
              <p><span className="text-gray-400">Phim:</span> {movie.title}</p>
              <p><span className="text-gray-400">Rạp:</span> {movie.cinema}</p>
              <p><span className="text-gray-400">Phòng:</span> {movie.room}</p>
              <p><span className="text-gray-400">Suất:</span> {movie.showtime}</p>
              <p><span className="text-gray-400">Giá vé:</span> {formatVND(movie.price)}/ghế</p>
            </div>

            <hr className="border-gray-700 my-4" />

            <div className="space-y-2 max-h-48 overflow-auto pr-1">
              {selectedSeats.length === 0 ? (
                <p className="text-gray-400 italic">Chưa chọn ghế</p>
              ) : (
                selectedSeats.map((s) => (
                  <div key={s} className="flex justify-between text-sm">
                    <span>Ghế {s}</span>
                    <span>{formatVND(movie.price)}</span>
                  </div>
                ))
              )}
            </div>

            <hr className="border-gray-700 my-4" />

            <div className="flex justify-between font-semibold">
              <span>Tổng cộng</span>
              <span className="text-green-400">
                {formatVND(selectedSeats.length * movie.price)}
              </span>
            </div>

            <button
              onClick={goCheckout}
              disabled={selectedSeats.length === 0}
              className={`mt-5 w-full py-3 rounded-lg font-bold transition
                ${selectedSeats.length === 0
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600 text-black"}`}
            >
              Tiếp tục
            </button>
            {/* Nút về trang chủ */}
            <button
             onClick={() => navigate("/")}
             className="mt-2 w-full bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg"
            >
             Về trang chủ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
