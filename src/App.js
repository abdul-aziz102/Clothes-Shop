import './App.css';
import Navbar from './components/Navbar/Navbar';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Shop from './pages/Shop';
import Services from './pages/Services'; // New component
import About from './pages/About'; // New component
import Product from './pages/Product';
import Cart from './pages/Cart';
import LoginSignup from './pages/LoginSignup';
import Footer from './components/Footer/Footer';
import Collection from './pages/Collection';
import CheckoutPage from './pages/CheckoutPage';

function App() {
  return (
    <div className='screen'>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Shop/>}/>
          <Route path="/collection" element={<Collection />}/>
          <Route path="/services" element={<Services />}/> {/* New route */}
          <Route path="/about" element={<About />}/> {/* New route */}
          <Route path="/checkout" element={<CheckoutPage />}/> {/* New route */}

          <Route path="/product" element={<Product />}>
            <Route path=":productId" element={<Product />} />
          </Route>
          <Route path='/cart' element={<Cart />} />
          <Route path='/login' element={<LoginSignup />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;