import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Menu from './pages/Menu';
import CartDrawer from './components/CartDrawer';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/menu" element={<Menu />} />
      </Routes>
      <CartDrawer />
    </BrowserRouter>
  );
}

export default App;
