import React from "react";
import { useForm } from "react-hook-form";

const UserInfoPage = () => {
  //         {
  //     "taiKhoan": "bc85movie",
  //     "matKhau": "123456",
  //     "hoTen": "lam tran",
  //     "email": "bc85movie@gmail.com",
  //     "soDT": "0911111111",
  //     "maLoaiNguoiDung": "KhachHang",
  //   }

  const { register, handleSubmit } = useForm({
    defaultValues: {
      taiKhoan: "",
      matKhau: "",
      hoTen: "",
      email: "",
      soDT: "",
      maLoaiNguoiDung: "",
    },
  });

  const handleSubmitValueForm = (dataForm) => {
    console.log("dataForm: ", dataForm);
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <h3>Thông tin người dùng</h3>

      <div className="border-2 rounded-2xl shadow-2xl p-8">
        <form
          onSubmit={handleSubmit(handleSubmitValueForm)}
          className="space-y-3"
        >
          {/* Tài khoản */}
          <div>
            <p className="w-full">Tài khoản</p>
            <input
              {...register("taiKhoan")}
              className="border p-2 rounded-2xl"
              type="text"
            />
          </div>
          {/* Mật khẩu */}
          <div>
            <p className="w-full">Mật khẩu</p>
            <input
              {...register("matKhau")}
              className="border p-2 rounded-2xl"
              type="text"
            />
          </div>
          {/* Họ tên */}
          <div>
            <p className="w-full">Họ tên</p>
            <input
              {...register("hoTen")}
              className="border p-2 rounded-2xl"
              type="text"
            />
          </div>
          {/* Email */}
          <div>
            <p className="w-full">Email</p>
            <input
              {...register("email")}
              className="border p-2 rounded-2xl"
              type="text"
            />
          </div>
          {/* Số điện thoại */}
          <div>
            <p className="w-full">Số điện thoại</p>
            <input className="border p-2 rounded-2xl" type="text" />
          </div>
          {/* Mã người dùng */}

          <div>
            <p className="w-full">Mã loại người dùng</p>
            <input className="border p-2 rounded-2xl" type="text" />
          </div>

          <button className="mt-3 bg-purple-400 p-2 rounded text-white">
            Cập nhật
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserInfoPage;
