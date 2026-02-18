function Sidebar() {
  return (
    <div className="w-64 bg-white shadow-md min-h-screen p-5">
      <h2 className="text-lg font-bold mb-6 text-blue-800">Menu</h2>

      <ul className="space-y-4">
        <li className="hover:text-blue-600 cursor-pointer">Dashboard</li>
        <li className="hover:text-blue-600 cursor-pointer">Patients</li>
        <li className="hover:text-blue-600 cursor-pointer">Doctors</li>
        <li className="hover:text-blue-600 cursor-pointer">Appointments</li>
      </ul>
    </div>
  );
}

export default Sidebar;
