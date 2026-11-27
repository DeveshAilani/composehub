import { Routes, Route, Navigate } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import HomePage from './pages/HomePage'
import TopicPage from './pages/TopicPage'
import BookmarksPage from './pages/BookmarksPage'
import ProgressPage from './pages/ProgressPage'
import { ProgressProvider } from './contexts/ProgressContext'
import { BookmarkProvider } from './contexts/BookmarkContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { LayoutProvider } from './contexts/LayoutContext'

export default function App() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <BookmarkProvider>
          <LayoutProvider>
            <RootLayout>
              <Routes>
                <Route path="/" element={<HomePage />} />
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
