// export default function SuccessPage() {
//   return (
//     <div className="min-h-screen bg-green-900 text-white flex justify-center items-center">
//       <div className="bg-green-700 p-8 rounded-xl text-center">
//         <h1 className="text-3xl font-bold mb-4">🎉 Thanh toán thành công!</h1>
//         <p>Cảm ơn bạn đã đặt vé. Chúc bạn xem phim vui vẻ! 🍿🎬</p>
//       </div>
//     </div>
//   );
// }

import { useLocation, useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";

export default function SuccessPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.movie || !state?.selectedSeats || !state?.ticketCode) {
    navigate("/booking");
    return null;
  }

  const { movie, selectedSeats, total, buyer, ticketCode } = state;

  return (
    <div className="min-h-screen bg-green-50 flex items-center">
      <div className="max-w-xl mx-auto w-full p-6 lg:p-10">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          {/* Checkmark */}
          <div className="mx-auto w-16 h-16 rounded-full bg-green-600 flex items-center justify-center text-white text-3xl">
            ✓
          </div>
          <h1 className="text-2xl font-bold mt-4 text-green-700">
            Thanh toán thành công!
          </h1>
          <p className="text-gray-600 mt-1">Cảm ơn bạn đã đặt vé tại Cyber Cinema.</p>

          <div className="mt-6 flex gap-4 text-left">
            <img
              src={movie.poster}
              alt=""
              className="w-20 h-28 object-cover rounded-lg"
            />
            <div className="flex-1 text-sm">
              <p className="font-semibold">{movie.title}</p>
              <p className="text-gray-600">{movie.cinema}</p>
              <p className="text-gray-600">{movie.room}</p>
              <p className="text-gray-600">Suất: {movie.showtime}</p>
              <p className="text-gray-600">
                Ghế: <span className="font-semibold">{selectedSeats.join(", ")}</span>
              </p>
              <p className="text-gray-600">
                Mã vé: <span className="font-semibold">{ticketCode}</span>
              </p>
            </div>
          </div>

          <div className="mt-6">
            <QRCodeCanvas value={ticketCode} size={160} />
            <p className="text-xs text-gray-500 mt-2">
              Vui lòng trình mã QR tại quầy để check-in
            </p>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={() => navigate("/booking")}
              className="flex-1 py-3 rounded-lg bg-gray-100 hover:bg-gray-200 font-semibold"
            >
              Đặt thêm vé
            </button>
            <button
              onClick={() => navigate("/")}
              className="flex-1 py-3 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold"
            >
              Về trang chủ
            </button>
          </div>

          {buyer && (
            <p className="text-xs text-gray-500 mt-4">
              Vé đã gửi tới email: <span className="font-semibold">{buyer.email}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
