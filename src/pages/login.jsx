function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white shadow-xl rounded-2xl p-10 w-[400px]">

        <h1 className="text-4xl font-bold text-center">
          Login
        </h1>

        <input
          className="border w-full p-3 rounded-xl mt-8"
          placeholder="Email"
        />

        <input
          className="border w-full p-3 rounded-xl mt-5"
          placeholder="Password"
          type="password"
        />

        <button className="w-full mt-6 bg-blue-600 text-white p-3 rounded-xl">
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;