import ConfirmPage from './Pages/ConfirmPage';
import HomePage from './Pages/HomePage';
// import  from './Pages/AdminPage';
import BookPage from './Pages/BookPage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SelectDateTime from './Pages/SelectDateTime';
import DemoBanner from './components/DemoBanner';

function App() {
  return (
    <div className="no-scrollbar">
      <DemoBanner />
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/confirm" element={<ConfirmPage />} />
          <Route path="/select-date" element={<SelectDateTime />} />
          <Route path="/book" element={<BookPage />} />
          {/* <Route path="/admin" element={<AdminPage />} /> */}
        </Routes>
      </Router>
    </div>
  );
}

export default App;
