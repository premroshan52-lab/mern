import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-green-500 text-white p-4 flex justify-between">

      <h1 className="text-xl font-bold">
        Campus Marketplace
      </h1>

      <div className="flex gap-6">
        <Link to="/productdetails">Product Details</Link>
        <Link to="/login">Login</Link>
         <Link to="/register">Register</Link>
         <Link to="/profile">Profile</Link>
      </div>

    </nav>
  );
}

export default Navbar;