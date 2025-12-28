import LoginForm from "@/components/Login";

import "./App.css";
import { AuthProvider } from "./context/AuthProvider";
function App() {
  return (
    <main>
      <AuthProvider>
        <LoginForm />
      </AuthProvider>
    </main>
  );
}
export default App;
