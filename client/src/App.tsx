import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Health from "./pages/Health";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/health" element={<Health />} />
            </Routes>
        </Router>
    );
}

export default App;
