import { Routes, Route } from 'react-router-dom';
import NotFound from './components/NotFound';
import Layout from './components/Layout';
import { AccountInfo } from './components/Account/AccountInfo';
import { HomeCatalog } from "./components/pages/HomeCatalog";
import { MediaCategoryPage } from "./components/pages/MediaCategoryPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="Home" element={<HomeCatalog />} />
        <Route path="Account" element={<AccountInfo />} />
        <Route path="Movies" element={<MediaCategoryPage type="movie" />} />
        <Route path="TVShows" element={<MediaCategoryPage type="series" />} />
        <Route path="Animation" element={<MediaCategoryPage type="animation" />} />
        <Route path="Anime" element={<MediaCategoryPage type="anime" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
