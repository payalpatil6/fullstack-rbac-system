import { useForm } from "react-hook-form";
import api from "../api";

function Register() {

  const { register, handleSubmit } = useForm();

  const onSubmit = async (data: any) => {

    try {

      await api.post(
        "/auth/register",
        data
      );

      alert("Registered Successfully");

      window.location.href = "/";

    } catch (error) {

      alert("Registration Failed");

    }
  };

  return (

    <div className="flex justify-center items-center h-screen">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-[400px] flex flex-col gap-4 border p-6 rounded"
      >

        <h1 className="text-3xl text-center">
          Register
        </h1>

        <input
          {...register("name")}
          placeholder="Name"
          className="border p-2"
        />

        <input
          {...register("email")}
          placeholder="Email"
          className="border p-2"
        />

        <input
          {...register("password")}
          placeholder="Password"
          type="password"
          className="border p-2"
        />

        <select
          {...register("role")}
          className="border p-2"
        >
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <button className="bg-black text-white p-2 rounded">
          Register
        </button>

      </form>

    </div>
  );
}

export default Register;