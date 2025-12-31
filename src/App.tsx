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
import useAuth from "./hooks/useAuth";
import PersistLogin from "./components/PersistLogin";
import { Badge } from "./components/ui/badge";

const ROLES = {
  User: 2001,
  Editor: 1984,
  Admin: 5150,
};

function App() {
  const { auth } = useAuth();
  const roles = auth?.roles || [];

  const roleDisplay = roles
    .map((role) =>
      Object.keys(ROLES).find(
        (key) => ROLES[key as keyof typeof ROLES] === role
      )
    )
    .join(", ");

  return (
    <>
      <div className="border-b bg-background">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
          <div className="text-sm font-medium">Auth Demo</div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Roles</span>
            <Badge variant="secondary">{roleDisplay || "None"}</Badge>
          </div>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<Layout />}>
          {/* public routes */}
          <Route path="login" element={<LoginForm />} />
          <Route path="unauthorised" element={<Unauthorised />} />
          <Route path="linkpage" element={<Linkpage />} />

          {/* protected routes */}
          <Route element={<PersistLogin />}>
            <Route element={<RequireAuth allowedRoles={[ROLES.User]} />}>
              <Route path="/" element={<Home />} />
            </Route>
            <Route element={<RequireAuth allowedRoles={[ROLES.Editor]} />}>
              <Route path="/editor" element={<Editor />} />
            </Route>
            <Route element={<RequireAuth allowedRoles={[ROLES.Admin]} />}>
              <Route path="/admin" element={<Admin />} />
            </Route>
            <Route
              element={
                <RequireAuth allowedRoles={[ROLES.Editor, ROLES.Admin]} />
              }
            >
              <Route path="/lounge" element={<Lounge />} />
            </Route>
          </Route>

          {/* catch all */}
          <Route path="*" element={<Missing />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
