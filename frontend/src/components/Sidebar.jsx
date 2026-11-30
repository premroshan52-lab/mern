import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="w-48 bg-gray-200 p-5 min-h-screen">

      <h2 className="font-bold mb-4">Menu</h2>

      <div className="flex flex-col gap-4">
        <Link to="/">Dashboard</Link>
        <Link to="/about">About</Link>
        <Link to="/products">Products</Link>
        <Link to="/setting">Settings</Link>
        <Link to="/crash">Crash Test</Link>
      </div>

    </div>
  );
}

export default Sidebar;