import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRef, useState, useEffect, type FormEvent, useContext } from "react";
import AuthContext from "@/context/AuthProvider";

export default function LoginForm() {
  const userRef = useRef<HTMLInputElement>(null);
  const errpRef = useRef<HTMLParagraphElement>(null);

  const [user, setUser] = useState("");
  const [pwd, setPwd] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const { setAuth } = useContext(AuthContext);

  useEffect(() => {
    userRef.current?.focus();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3500/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ user, password: pwd }),
      });

      if (!res.ok) {
        if (!res.status) {
          setErrMsg("No Server Response");
        }
        if (res.status === 400) setErrMsg("Missing Username or Password");
        else if (res.status === 401) setErrMsg("Unauthorized");
        else {
          setErrMsg("Login Failed");
          throw new Error(res.status.toString());
        }
      }

      const data = await res.json();
      const asseccToken = data?.asseccToken;
      const roles = data?.roles;

      setAuth({ user, pwd, roles, asseccToken });

      setPwd("");
      setUser("");
      setSuccess(true);
    } catch (err) {
      console.log(err);
      errpRef.current?.focus();
    }
  };

  return (
    <>
      {success ? (
        <section>You logged in!</section>
      ) : (
        <section className="flex min-h-screen items-center justify-center bg-background">
          <Card className="w-full max-w-sm">
            <p ref={errpRef} aria-live="assertive">
              {errMsg}
            </p>
            <CardHeader>
              <CardTitle>Login</CardTitle>
              <CardDescription>
                Enter your email and password to continue
              </CardDescription>
            </CardHeader>

            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <div className="space-y-1">
                  <Label htmlFor="email">Username</Label>
                  <Input
                    id="email"
                    type="text"
                    ref={userRef}
                    autoComplete="off"
                    onChange={(e) => setUser(e.target.value)}
                    value={user}
                    required
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    onChange={(e) => setPwd(e.target.value)}
                    value={pwd}
                    required
                  />
                </div>

                <Button className="w-full" type="submit">
                  Login
                </Button>
              </CardContent>
            </form>
          </Card>
        </section>
      )}
    </>
  );
}
