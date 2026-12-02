import {
    Routes,
    Route,
} from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";

import Dashboard from "./pages/Dashboard";
import Documents from "./pages/Documents";
import Upload from "./pages/Upload";
import KnowledgeAssistant from "./pages/KnowledgeAssistant";
import QuestionGenerator from "./pages/QuestionGenerator";
import CompareDocuments from "./pages/CompareDocuments";
import History from "./pages/History";

const App = () => {

    return (
        <Routes>

            <Route element={<MainLayout />}>

                <Route
                    path="/"
                    element={<Dashboard />}
                />

                <Route
                    path="/documents"
                    element={<Documents />}
                />

                <Route
                    path="/upload"
                    element={<Upload />}
                />

                <Route
                    path="/assistant"
                    element={<KnowledgeAssistant />}
                />

                <Route
                    path="/questions"
                    element={<QuestionGenerator />}
                />

                <Route
                    path="/compare"
                    element={<CompareDocuments />}
                />

                <Route
                    path="/history"
                    element={<History />}
                />

            </Route>

        </Routes>
    );
};

export default App;