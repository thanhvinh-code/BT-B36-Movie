// import React from "react";

// const RegisterPage = () => {
//   return <div>RegisterPage</div>;
// };

// export default RegisterPage;
import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({
    taiKhoan: "",
    matKhau: "",
    email: "",
    soDT: "",
    maNhom: "GP01", // mặc định 1 nhóm
    hoTen: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("https://domain.xyz/api/quanlynguoidung/dangky", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        alert("Đăng ký thành công!");
      } else {
        alert("Đăng ký thất bại!");
      }
    } catch (error) {
      console.error(error);
      alert("Có lỗi xảy ra!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">ĐĂNG KÝ</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="taiKhoan"
            placeholder="Tài khoản"
            value={form.taiKhoan}
            onChange={handleChange}
            className="w-full border p-2 rounded-md"
            required
          />

          <input
            type="password"
            name="matKhau"
            placeholder="Mật khẩu"
            value={form.matKhau}
            onChange={handleChange}
            className="w-full border p-2 rounded-md"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-2 rounded-md"
            required
          />

          <input
            type="text"
            name="soDT"
            placeholder="Số điện thoại"
            value={form.soDT}
            onChange={handleChange}
            className="w-full border p-2 rounded-md"
            required
          />

          <input
            type="text"
            name="hoTen"
            placeholder="Họ tên"
            value={form.hoTen}
            onChange={handleChange}
            className="w-full border p-2 rounded-md"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
          >
            Đăng ký 
          </button>

          <button
            type="button"
            onClick={() => (window.location.href = "/login")}
            className="w-full border py-2 rounded-lg hover:bg-gray-100"
          >
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  );
}
