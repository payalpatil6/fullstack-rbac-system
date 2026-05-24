function Dashboard() {

  const role = localStorage.getItem("role");

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    window.location.href = "/";
  };

  return (

    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}

      <div className="bg-black text-white px-10 py-5 flex justify-between items-center shadow">

        <div>

          <h1 className="text-3xl font-bold">
            RBAC System
          </h1>

          <p className="text-sm text-gray-300">
            Role Based Authentication Dashboard
          </p>

        </div>

        <button
          onClick={logout}
          className="bg-white text-black px-4 py-2 rounded"
        >
          Logout
        </button>

      </div>

      {/* Main Content */}

      <div className="p-10">

        {/* Welcome Card */}

        <div className="bg-white rounded-xl shadow p-6 mb-8">

          <h2 className="text-3xl font-bold mb-3">
            Welcome 👋
          </h2>

          <p className="text-gray-600">
            Logged in as:
            <span className="font-bold ml-2">
              {role}
            </span>
          </p>

        </div>

        {/* Stats Cards */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          <div className="bg-white p-6 rounded-xl shadow">

            <h3 className="text-xl font-bold mb-2">
              Authentication
            </h3>

            <p className="text-green-600">
              JWT Verified
            </p>

          </div>

          <div className="bg-white p-6 rounded-xl shadow">

            <h3 className="text-xl font-bold mb-2">
              Authorization
            </h3>

            <p className="text-blue-600">
              RBAC Enabled
            </p>

          </div>

          <div className="bg-white p-6 rounded-xl shadow">

            <h3 className="text-xl font-bold mb-2">
              Status
            </h3>

            <p className="text-purple-600">
              Active Session
            </p>

          </div>

        </div>

        {/* Role Section */}

        {role === "USER" && (

          <div className="bg-white rounded-xl shadow p-6 border-l-8 border-green-500">

            <h2 className="text-2xl font-bold mb-4 text-green-600">
              USER Dashboard
            </h2>

            <ul className="space-y-3">

              <li>
                ✅ Access to User Content
              </li>

              <li>
                ✅ Protected Routes Enabled
              </li>

              <li>
                ✅ JWT Authentication Working
              </li>

              <li>
                ✅ Role-Based Access Working
              </li>

            </ul>

          </div>

        )}

        {role === "ADMIN" && (

          <div className="bg-white rounded-xl shadow p-6 border-l-8 border-red-500">

            <h2 className="text-2xl font-bold mb-4 text-red-600">
              ADMIN Dashboard
            </h2>

            <ul className="space-y-3">

              <li>
                ✅ Admin Access Granted
              </li>

              <li>
                ✅ Secure API Authorization
              </li>

              <li>
                ✅ JWT Authentication Working
              </li>

              <li>
                ✅ RBAC Successfully Implemented
              </li>

            </ul>

          </div>

        )}

      </div>

    </div>

  );
}

export default Dashboard;