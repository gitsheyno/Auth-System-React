import "./App.css";
import { Route, Routes } from "react-router-dom";
import Editor from "./components/Editor";
import Admin from "./components/Admin";
import Home from "./components/Home";
import Lounge from "./components/Lounge";
import Missing from "./components/Missing";
import Unauthorised from "./components/Unauthorised";
import Layout from "./components/Layout";
import LoginForm from "./components/Login";
import Linkpage from "./components/Linkpage";
import RequireAuth from "./components/RequireAuth";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* public routes */}
        <Route path="login" element={<LoginForm />} />
        <Route path="unauthorised" element={<Unauthorised />} />
        <Route path="linkpage" element={<Linkpage />} />

        {/* protected routes */}
        <Route element={<RequireAuth />}>
          <Route path="/" element={<Home />} />
          <Route path="/editor" element={<Editor />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/lounge" element={<Lounge />} />
        </Route>

        {/* catch all */}
        <Route path="*" element={<Missing />} />
      </Route>
    </Routes>
  );
}
export default App;
