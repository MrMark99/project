import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import TestHTML from "./Pages/TestHTML";
import TestCSS from "./Pages/TestCSS";
import PageHTML1 from "./Pages/PageHTML1";
import PageHTML2 from "./Pages/PageHTML2";
import PageHTML3 from "./Pages/PageHTML3";
import PageHTML4 from "./Pages/PageHTML4";
import PageHTML5 from "./Pages/PageHTML5";
import PageHTML6 from "./Pages/PageHTML6";
import PageHTML7 from "./Pages/PageHTML7";
import PageHTML8 from "./Pages/PageHTML8";
import PageHTML9 from "./Pages/PageHTML9";

import PageCSS1 from "./Pages/PageCSS1";
import PageCSS2 from "./Pages/PageCSS2";
import PageCSS3 from "./Pages/PageCSS3";
import PageCSS4 from "./Pages/PageCSS4";
import PageCSS5 from "./Pages/PageCSS5";
import PageCSS6 from "./Pages/PageCSS6";
import PageCSS7 from "./Pages/PageCSS7";
import PageCSS8 from "./Pages/PageCSS8";
import PageCSS9 from "./Pages/PageCSS9";

function App() {

    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/TestHTML" element={<TestHTML />} />
                <Route path="/TestCSS" element={<TestCSS/>} />
                <Route path="/pageHTML1" element={<PageHTML1 />} />
                <Route path="/pageHTML2" element={<PageHTML2 />} />
                <Route path="/pageHTML3" element={<PageHTML3 />} />
                <Route path="/pageHTML4" element={<PageHTML4 />} />
                <Route path="/pageHTML5" element={<PageHTML5 />} />
                <Route path="/pageHTML6" element={<PageHTML6 />} />
                <Route path="/pageHTML7" element={<PageHTML7 />} />
                <Route path="/pageHTML8" element={<PageHTML8 />} />
                <Route path="/pageHTML9" element={<PageHTML9 />} />

                <Route path="/pageCSS1" element={<PageCSS1 />} />
                <Route path="/pageCSS2" element={<PageCSS2 />} />
                <Route path="/pageCSS3" element={<PageCSS3 />} />
                <Route path="/pageCSS4" element={<PageCSS4 />} />
                <Route path="/pageCSS5" element={<PageCSS5 />} />
                <Route path="/pageCSS6" element={<PageCSS6 />} />
                <Route path="/pageCSS7" element={<PageCSS7 />} />
                <Route path="/pageCSS8" element={<PageCSS8 />} />
                <Route path="/pageCSS9" element={<PageCSS9 />} />
            </Routes>
        </Router>
    );
}

export default App;
