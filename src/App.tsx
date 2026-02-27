/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import BahasaHanduk from './pages/BahasaHanduk';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bahasa-handuk" element={<BahasaHanduk />} />
      </Routes>
    </Router>
  );
}
