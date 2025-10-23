
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/index';
import Login from './pages/login';
import Signup from './pages/signup';
import LoginPhone from './pages/login/login-with-phone';
import LoginEmail from './pages/login/login-with-email';
import SignupForm from './pages/signup/signup-with-phone';
import MessagesPage from './pages/messages';
import ForumsMessages from './pages/forum-messages';
import ForumPage from './pages/forum.jsx';
import NotificationsPage from './pages/notifications';
import FriendsPage from './pages/friends';
import UserProfilePage from './pages/profile';
import AccountPage from './pages/account';
import { Provider } from './contexts/postingModal.jsx';
import Results from './pages/results.jsx';
import AlmostThere from './pages/login/almost-there/index.jsx';
import NotFoundPage from './pages/PageNotFound.jsx';
function App() {

  return (
    <Provider>
      <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} /> 
        <Route path="/login/login-with-phone" element={<LoginPhone />} />
        <Route path="/login/login-with-email" element={<LoginEmail />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signup/signup-with-phone" element={<SignupForm />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/forum" element={<ForumPage />} />
        <Route path="/forum-messages" element={<ForumsMessages />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/friends" element={<FriendsPage />} />
        <Route path="/profile" element={<UserProfilePage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/results" element={<Results />} />
        <Route path="/login/almost-there" element={<AlmostThere />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
    </Provider>
  )
}

export default App