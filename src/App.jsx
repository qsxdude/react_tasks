import { Route, Routes } from 'react-router-dom';
import Header from './Header';
import Home from './Home';
import Edit from './Edit';
import About from './About';
import NotFound from './NotFound';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/edit/:id" element={<Edit />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;