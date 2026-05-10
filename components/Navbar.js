export default function Navbar() {
  return (
    <div className="bg-black text-white p-4 flex justify-between">
      <h1 className="font-bold">AI Task Manager</h1>
      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }}
      >
        Logout
      </button>
    </div>
  );
}