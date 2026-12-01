import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Sectors from './pages/Sectors.jsx';
import Agribusiness from './pages/Agribusiness.jsx';
import RealEstate from './pages/RealEstate.jsx';
import Health from './pages/Health.jsx';
import Education from './pages/Education.jsx';
import Community from './pages/Community.jsx';
import Capital from './pages/Capital.jsx';
import Roadmap from './pages/Roadmap.jsx';
import { NotFound, Thanks } from './pages/Simple.jsx';

// The enquiry inbox is for staff only; keep it out of the visitors' bundle.
const Admin = lazy(() => import('./admin/Admin.jsx'));

export default function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={<Suspense fallback={null}><Admin /></Suspense>} />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="sectors" element={<Sectors />} />
        <Route path="agribusiness" element={<Agribusiness />} />
        <Route path="real-estate" element={<RealEstate />} />
        <Route path="health" element={<Health />} />
        <Route path="education" element={<Education />} />
        <Route path="community" element={<Community />} />
        <Route path="capital" element={<Capital />} />
        <Route path="roadmap" element={<Roadmap />} />
        <Route path="thanks" element={<Thanks />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
