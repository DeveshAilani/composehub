import { Routes, Route, Navigate } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import HomePage from './pages/HomePage'
import SubjectCurriculumPage from './pages/SubjectCurriculumPage'
import TopicPage from './pages/TopicPage'
import BookmarksPage from './pages/BookmarksPage'
import ProgressPage from './pages/ProgressPage'
import { ProgressProvider } from './contexts/ProgressContext'
import { BookmarkProvider } from './contexts/BookmarkContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { LayoutProvider } from './contexts/LayoutContext'
import { SUBJECTS } from './utils/subjects'

export default function App() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <BookmarkProvider>
          <LayoutProvider>
            <RootLayout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/subjects/:subjectSlug" element={<SubjectCurriculumPage />} />
                <Route path="/kotlin" element={<Navigate to="/subjects/kotlin" replace />} />
                <Route
                  path="/compose"
                  element={<Navigate to="/subjects/jetpack-compose" replace />}
                />
                <Route
                  path="/coroutines"
                  element={<Navigate to="/subjects/coroutines-internals" replace />}
                />
                <Route
                  path="/coroutines-internals"
                  element={<Navigate to="/subjects/coroutines-internals" replace />}
                />
                {SUBJECTS.map((subj) => (
                  <Route
                    key={subj.slug}
                    path={`/group-${String(subj.groupNumber).padStart(2, '0')}`}
                    element={<Navigate to={subj.route} replace />}
                  />
                ))}
                <Route path="/topics/:slug" element={<TopicPage />} />
                <Route path="/bookmarks" element={<BookmarksPage />} />
                <Route path="/progress" element={<ProgressPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </RootLayout>
          </LayoutProvider>
        </BookmarkProvider>
      </ProgressProvider>
    </ThemeProvider>
  )
}
