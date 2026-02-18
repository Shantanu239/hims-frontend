function Dashboard() {
  return (
    <div className="flex-1 p-10">
      <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold">Total Patients</h2>
          <p className="text-3xl text-blue-700 mt-2">120</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold">Total Doctors</h2>
          <p className="text-3xl text-green-600 mt-2">25</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold">Appointments Today</h2>
          <p className="text-3xl text-red-500 mt-2">18</p>
        </div>
      </div>

      {/* Patient Form */}
      <div className="bg-white p-8 rounded-2xl shadow-md max-w-xl">
        <h2 className="text-2xl font-semibold mb-6">
          Patient Registration
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Patient Name"
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            placeholder="Age"
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Select Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>

          <button className="w-full bg-blue-700 text-white p-3 rounded-lg hover:bg-blue-900 transition">
            Register Patient
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
