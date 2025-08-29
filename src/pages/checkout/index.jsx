// // pages/CheckoutPage.jsx
// import { useLocation, useNavigate } from "react-router-dom";
// import { useState } from "react";

// export default function CheckoutPage() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const selectedSeats = location.state?.selectedSeats || [];

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     method: "Momo",
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     navigate("/payment", {
//       state: {
//         ...form,
//         seats: selectedSeats,
//         total: selectedSeats.length * 90000,
//       },
//     });
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 text-white flex justify-center items-center p-6">
//       <div className="bg-gray-800 p-6 rounded-xl w-full max-w-md">
//         <h2 className="text-xl font-bold mb-4">Thanh toán</h2>
//         <p>Ghế đã chọn: {selectedSeats.join(", ")}</p>
//         <p className="mb-4">Tổng tiền: {selectedSeats.length * 90000} đ</p>

//         <form onSubmit={handleSubmit} className="space-y-3">
//           <input
//             type="text"
//             placeholder="Họ tên"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//             className="w-full p-2 rounded bg-gray-700"
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//             className="w-full p-2 rounded bg-gray-700"
//           />
//           <input
//             type="tel"
//             placeholder="Số điện thoại"
//             value={form.phone}
//             onChange={(e) => setForm({ ...form, phone: e.target.value })}
//             className="w-full p-2 rounded bg-gray-700"
//           />
//           <select
//             value={form.method}
//             onChange={(e) => setForm({ ...form, method: e.target.value })}
//             className="w-full p-2 rounded bg-gray-700"
//           >
//             <option value="Momo">Thanh toán qua Momo</option>
//             <option value="ZaloPay">Thanh toán qua ZaloPay</option>
//             <option value="Credit">Thẻ tín dụng</option>
//           </select>
//           <button
//             type="submit"
//             className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg"
//           >
//             Tiếp tục thanh toán
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

import { useLocation, useNavigate } from "react-router-dom";

const formatVND = (n) => n.toLocaleString("vi-VN") + " đ";

export default function CheckoutPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.movie || !state?.selectedSeats) {
    // thiếu state -> quay lại booking
    navigate("/booking");
    return null;
  }

  const { movie, selectedSeats, total } = state;

  const goPayment = (method) => {
    navigate("/payment", {
      state: {
        movie,
        selectedSeats,
        total,
        method, // "Momo" | "ZaloPay" | "Credit"
        buyer: {
          name: "Khách Cyber",
          email: "guest@example.com",
          phone: "0900000000",
        },
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <div className="max-w-4xl mx-auto p-6 lg:p-10">
        <h1 className="text-2xl font-bold mb-6">Xác nhận đặt vé</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Thông tin phim */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow p-6">
            <div className="flex gap-4">
              <img
                src={movie.poster}
                alt=""
                className="w-24 h-36 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h2 className="text-xl font-bold">{movie.title}</h2>
                <p className="text-gray-600">{movie.cinema}</p>
                <p className="text-gray-600">{movie.room}</p>
                <p className="text-gray-600">Suất: {movie.showtime}</p>
              </div>
            </div>

            <hr className="my-4" />

            <div className="space-y-2 max-h-52 overflow-auto pr-1">
              {selectedSeats.map((s) => (
                <div key={s} className="flex justify-between text-sm">
                  <span>Ghế {s}</span>
                  <span>{formatVND(movie.price)}</span>
                </div>
              ))}
            </div>

            <hr className="my-4" />

            <div className="flex justify-between font-semibold">
              <span>Tổng cộng</span>
              <span className="text-green-600">{formatVND(total)}</span>
            </div>
          </div>

          {/* Phương thức thanh toán */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="font-semibold mb-3">Phương thức thanh toán</h3>
            <div className="space-y-3">
              <button
                onClick={() => goPayment("Momo")}
                className="w-full py-3 rounded-lg border hover:bg-gray-50"
              >
                Ví Momo
              </button>
              <button
                onClick={() => goPayment("ZaloPay")}
                className="w-full py-3 rounded-lg border hover:bg-gray-50"
              >
                Ví ZaloPay
              </button>
              <button
                onClick={() => goPayment("Credit")}
                className="w-full py-3 rounded-lg border hover:bg-gray-50"
              >
                Thẻ tín dụng (Visa/Master)
              </button>
            </div>

            <button
              onClick={() => navigate(-1)}
              className="mt-4 w-full py-2 text-sm text-gray-600 hover:text-gray-800"
            >
              ← Quay lại chọn ghế
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

