import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useRevealAll } from './hooks';
import { Footer, Nav, WhatsAppFab } from './components/Layout';
import Home from './pages/Home';
import Country from './pages/Country';
import Offers from './pages/Offers';
import { About, Book, Contact, CountriesIndex, ServiceDetail, Services } from './pages/General';

export default function App() {
  const { pathname } = useLocation();
  useRevealAll(pathname);
  const svc = (to, label) => [['/services', 'Services'], [null, label]];
  const tours = (label) => [[null, label]];
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/visit-visa" element={<ServiceDetail pageKey="visit-visa" crumb={svc('', 'Visit Visa')} />} />
          <Route path="/services/business-visit-visa" element={<ServiceDetail pageKey="business-visa" crumb={svc('', 'Business Visit Visa')} />} />
          <Route path="/services/visit-visa-appointments" element={<ServiceDetail pageKey="visit-appointments" crumb={svc('', 'Visit Visa Appointments')} />} />
          <Route path="/services/business-visa-appointments" element={<ServiceDetail pageKey="business-appointments" crumb={svc('', 'Business Visa Appointments')} />} />
          <Route path="/group-tours" element={<ServiceDetail pageKey="group-tours" crumb={tours('Group Tours')} />} />
          <Route path="/private-tours" element={<ServiceDetail pageKey="private-tours" crumb={tours('Private Tours')} />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/countries" element={<CountriesIndex />} />
          <Route path="/countries/:slug" element={<Country />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-consultation" element={<Book />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
