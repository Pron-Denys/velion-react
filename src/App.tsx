import './App.css';
import { Routes, Route } from 'react-router-dom';
import NotFound from './components/NotFound';
import Layout from './components/Layout';
import { AccountInfo } from './components/account/AccountInfo';
import { HomeCatalog } from "./components/pages/HomeCatalog";
import { MediaCategoryPage } from "./components/pages/MediaCategoryPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="Home" element={<HomeCatalog />} />
        <Route path="Account" element={<AccountInfo />} />
        <Route path="Movies" element={<MediaCategoryPage type="Movie" />} />
        <Route path="TVShows" element={<MediaCategoryPage type="Series" />} />
        <Route path="Animation" element={<MediaCategoryPage type="Animation" />} />
        <Route path="Anime" element={<MediaCategoryPage type="Anime" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
