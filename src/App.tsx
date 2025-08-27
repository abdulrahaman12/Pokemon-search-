import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Layout from "./layout/Layout";
import SearchPage from "./pages/SearchPage";
import ResultsPage from "./pages/Resultspage";
import { SearchContextProvider } from "./context/SearchContext";

const Placeholder = ({ title }: { title: string }) => (
  <div className="flex items-center justify-center h-screen font-['Poppins']">
    <h1 className="text-2xl font-bold">
      {title} page is under construction 🚧
    </h1>
  </div>
);

function App() {
  return (
    <>
      <Router>
        <SearchContextProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<SearchPage />}></Route>
              <Route path="/results" element={<ResultsPage />}></Route>
              <Route path="/about" element={<Placeholder title="About" />} />
              <Route
                path="/contact"
                element={<Placeholder title="Contact" />}
              />
              <Route
                path="/imprint"
                element={<Placeholder title="Imprint" />}
              />
              <Route path="/login" element={<Placeholder title="Login" />} />
              <Route
                path="/settings"
                element={<Placeholder title="Settings" />}
              />
              <Route
                path="/register"
                element={<Placeholder title="Register" />}
              />
              <Route path="/terms" element={<Placeholder title="Terms" />} />
              <Route
                path="/privacy"
                element={<Placeholder title="Privacy" />}
              />
            </Routes>
          </Layout>
        </SearchContextProvider>
      </Router>
    </>
  );
}

export default App;
