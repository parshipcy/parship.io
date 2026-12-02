import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ErrorPage } from './pages/ErrorPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { HomePage } from './pages/HomePage';
import { OssPage } from './pages/OssPage';
import { ProjectPage } from './pages/ProjectPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResumePage } from './pages/ResumePage';
import { HOME_SECTION_PATH_REDIRECTS } from './utils/homeSectionNav';
import './style.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {HOME_SECTION_PATH_REDIRECTS.map((id) => (
          <Route
            key={id}
            path={`/${id}`}
            element={<Navigate to={`/?section=${id}`} replace />}
          />
        ))}
        <Route path="/opensource" element={<OssPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/project" element={<Navigate to="/projects" replace />} />
        <Route path="/project/:slug" element={<ProjectPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
}
