import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import Crash from './components/Crash';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import SellProduct from './pages/SellProduct';
import Test from "./pages/Test";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from 'react-router-dom';

import './App.css';

function Content() {

  const location = useLocation();

  return (
    <ErrorBoundary key={location.pathname}>
      <Routes>

        <Route path="/" element={<Dashboard />} />
        <Route path="/test" element={<Test />} />
        <Route path="/products" element={<Products />} />

        <Route path="/orders" element={<Orders />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/sellproduct" element={<SellProduct />} />

        <Route path="/crash" element={<Crash />} />

      </Routes>
    </ErrorBoundary>
  );
}
function App() {
  return (
    <Router>

      <Navbar />

      <div className="flex min-h-screen bg-gray-100 text-black">

        <Sidebar />

        <main className="flex-1 p-6">
          <Content />
        </main>

      </div>

      <Footer />

    </Router>
  );
}

export default App;