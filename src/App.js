import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import WelcomePage from './components/WelcomePage';
import RegisterPage from './components/RegisterPage';
import InstructionsPage from './components/InstructionsPage';
import TamilVarnamalaPage from './components/TamilVarnamalaPage';
import SingleWordPage from './components/SingleWordPage';
import StoryPage from './components/StoryPage';
import SentencePage from './components/SentencePage';
import Login from './components/Login';
import Register from './components/Register';
import PostSentencesInstructions from './components/PostSentencesInstructions';
import PreKInstructions from './components/PreKInstructions';
import MiddleKaInstructions from './components/MiddleKaInstructions';
import PreSentencesKaInstructions from './components/PreSentencesKaInstructions';
import PreStoryInstructions from './components/PreStoryInstructions';
import KaWordsPage from './components/KaWordsPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/welcome" element={<WelcomePage />} />
        <Route path="/instructions" element={<InstructionsPage />} />
        <Route path="/varnamala" element={<TamilVarnamalaPage />} />
        <Route path="/word/:letter/:word" element={<SingleWordPage />} />
        <Route path="/word/:letter/instructions" element={<PreKInstructions />} />
        <Route path="/word/:letter/sentences" element={<SingleWordPage key="sentences-list" />} />
        <Route path="/word/:letter/sentences/:index" element={<SingleWordPage key="sentences" />} />
        <Route path="/word/:letter/sentences/instructions" element={<PostSentencesInstructions />} />
        <Route path="/word/:letter/middle-instructions" element={<MiddleKaInstructions />} />
        <Route path="/word/:letter/pre-sentences-instructions" element={<PreSentencesKaInstructions />} />
        <Route path="/word/:letter/pre-story-instructions" element={<PreStoryInstructions />} />
        <Route path="/word/:letter/sentence" element={<SentencePage />} />
        <Route path="/word/:letter/sentence/:index" element={<SentencePage />} />
        <Route path="/word/:letter/story" element={<StoryPage />} />
        <Route path="/ka-words" element={<KaWordsPage />} />
        <Route path="/old-register" element={<RegisterPage />} />
      </Routes>
    </Router>
  );
}

export default App;
