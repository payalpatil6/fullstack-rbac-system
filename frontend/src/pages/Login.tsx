import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import api from "../api";

function Login() {

  const { register, handleSubmit } = useForm();

  const onSubmit = async (data: any) => {

    try {

      const response = await api.post(
        "/auth/login",
        data
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "role",
        response.data.role
      );

      window.location.href = "/dashboard";

    } catch (error) {

      alert("Invalid Credentials");

    }
  };

  return (

    <div className="flex justify-center items-center h-screen">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-[400px] flex flex-col gap-4 border p-6 rounded"
      >

        <h1 className="text-3xl text-center">
          Login
        </h1>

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

        <button className="bg-black text-white p-2 rounded">
          Login
        </button>

        <Link
          to="/register"
          className="text-blue-500 text-center"
        >
          Create New Account
        </Link>

      </form>

    </div>
  );
}

export default Login;