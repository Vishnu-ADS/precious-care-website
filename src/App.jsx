import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import PrivateDutyNursing from "./pages/PrivateDutyNursing";
import CompanionCare from "./pages/CompanionCare";
import PersonalCare from "./pages/PersonalCare";
import Housekeeping from "./pages/Housekeeping";
import MedicaidWaiver from "./pages/MedicaidWaiver";
import ServiceAreas from "./pages/ServiceAreas";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import Training from "./pages/Training";
import Blog from "./pages/Blog";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/private-duty-nursing" element={<PrivateDutyNursing />} />
          <Route path="/companion-care" element={<CompanionCare />} />
          <Route path="/personal-care" element={<PersonalCare />} />
          <Route path="/housekeeping" element={<Housekeeping />} />
          <Route path="/medicaid-waiver-programs" element={<MedicaidWaiver />} />
          <Route path="/service-areas" element={<ServiceAreas />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/training" element={<Training />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
