// // pages/PaymentPage.jsx
// import { useLocation, useNavigate } from "react-router-dom";
// import { QRCodeCanvas } from "qrcode.react";
// import { useEffect, useState } from "react";

// export default function PaymentPage() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { name, seats, total, method } = location.state || {};

//   const [timeLeft, setTimeLeft] = useState(60); // 60s đếm ngược

//   // Tạo QR giả lập
//   const qrValue =
//     method === "Momo"
//       ? `momo://payment?amount=${total}&orderId=1234`
//       : method === "ZaloPay"
//       ? `zalopay://payment?amount=${total}&orderId=5678`
//       : null;

//   // Xử lý đếm ngược
//   useEffect(() => {
//     if (timeLeft <= 0) {
//       alert("⏰ Hết hạn thanh toán! Vui lòng đặt lại vé.");
//       navigate("/checkout");
//       return;
//     }

//     const timer = setInterval(() => {
//       setTimeLeft((prev) => prev - 1);
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [timeLeft, navigate]);

//   return (
//     <div className="min-h-screen bg-black text-white flex justify-center items-center p-6">
//       <div className="bg-gray-800 p-6 rounded-xl w-full max-w-md text-center">
//         <h2 className="text-2xl font-bold mb-4">Xác nhận thanh toán</h2>
//         <p>Khách hàng: {name}</p>
//         <p>Ghế: {seats?.join(", ")}</p>
//         <p>Phương thức: {method}</p>
//         <p className="mb-6">Tổng tiền: {total} đ</p>

//         {/* QR hiển thị nếu chọn Momo/ZaloPay */}
//        {qrValue && (
//          <div className="flex flex-col items-center mb-6">
//           <p className="mb-2">📱 Quét mã QR bằng {method} để thanh toán</p>
//           <QRCodeCanvas value={qrValue} size={200} />
//          </div>
//         )}

//         {/* Đồng hồ đếm ngược */}
//         <p className="text-red-400 font-bold mb-4">
//           ⏳ Thời gian còn lại: {timeLeft}s
//         </p>

//         <div className="space-x-3">
//           <button
//             onClick={() => navigate("/success")}
//             className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg"
//           >
//             ✅ Thanh toán thành công
//           </button>
//           <button
//             onClick={() => navigate("/checkout")}
//             className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
//           >
//             ❌ Hủy thanh toán
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";

const formatVND = (n) => n.toLocaleString("vi-VN") + " đ";

export default function PaymentPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.movie || !state?.selectedSeats || !state?.method) {
    navigate("/booking");
    return null;
  }

  const { movie, selectedSeats, total, method, buyer } = state;
  const [timeLeft, setTimeLeft] = useState(60);

  // Tạo data QR giả lập
  const qrValue =
    method === "Momo"
      ? `momo://payment?amount=${total}&orderId=CYB12345`
      : method === "ZaloPay"
      ? `zalopay://payment?amount=${total}&orderId=CYB67890`
      : null;

  useEffect(() => {
    if (timeLeft <= 0) {
      alert("⏰ Hết hạn thanh toán! Vui lòng thực hiện lại.");
      navigate("/checkout", { state: { movie, selectedSeats, total } });
      return;
    }
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft, navigate, movie, selectedSeats, total]);

  const paySuccess = () => {
    // Tạo mã vé demo
    const ticketCode = "VE" + Math.floor(Math.random() * 1e8).toString().padStart(8, "0");
    navigate("/success", {
      state: {
        movie,
        selectedSeats,
        total,
        buyer,
        ticketCode,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex items-center">
      <div className="max-w-4xl mx-auto w-full p-6 lg:p-10">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Box QR / Thẻ */}
          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <h2 className="text-xl font-bold mb-2">
              {method === "Credit" ? "Thông tin thẻ" : "Quét mã để thanh toán"}
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Số tiền: <span className="font-semibold">{formatVND(total)}</span>
            </p>

            {qrValue ? (
              <div className="flex flex-col items-center">
                <QRCodeCanvas value={qrValue} size={220} />
                <p className="mt-3 text-gray-500 text-sm">
                  Mở {method} trên điện thoại để quét mã
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-left">
                <input
                  type="text"
                  placeholder="Số thẻ (16 số)"
                  className="w-full border rounded-lg p-3"
                />
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-1/2 border rounded-lg p-3"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    className="w-1/2 border rounded-lg p-3"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Tên in trên thẻ"
                  className="w-full border rounded-lg p-3"
                />
              </div>
            )}

            {/* Countdown + progress */}
            <div className="mt-6">
              <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-2 bg-red-500 transition-all"
                  style={{ width: `${(timeLeft / 60) * 100}%` }}
                />
              </div>
              <p className="mt-2 text-sm text-red-600 font-semibold">
                ⏳ Thời gian còn lại: {timeLeft}s
              </p>
            </div>
          </div>

          {/* Box tóm tắt */}
          <div className="bg-white rounded-2xl shadow p-6">
            <div className="flex gap-4">
              <img
                src={movie.poster}
                alt=""
                className="w-20 h-28 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h3 className="font-bold">{movie.title}</h3>
                <p className="text-gray-600 text-sm">{movie.cinema}</p>
                <p className="text-gray-600 text-sm">{movie.room}</p>
                <p className="text-gray-600 text-sm">Suất: {movie.showtime}</p>
              </div>
            </div>

            <hr className="my-4" />

            <div className="space-y-1 text-sm max-h-40 overflow-auto pr-1">
              {selectedSeats.map((s) => (
                <div key={s} className="flex justify-between">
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

            <div className="mt-5 flex gap-3">
              <button
                onClick={paySuccess}
                className="flex-1 py-3 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold"
              >
                ✅ Thanh toán thành công
              </button>
              <button
                onClick={() =>
                  navigate("/checkout", { state: { movie, selectedSeats, total } })
                }
                className="flex-1 py-3 rounded-lg bg-gray-200 hover:bg-gray-300 font-semibold"
              >
                ❌ Hủy / Quay lại
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate("/booking")}
          className="mt-6 text-sm text-gray-600 hover:text-gray-800"
        >
          ← Chọn lại ghế
        </button>
      </div>
    </div>
  );
}

