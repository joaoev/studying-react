import { Home } from "@/ui/pages/Home";
import { Login } from "@/ui/pages/Login";
import { Route, Routes } from "react-router";
import { routes } from "./routes";

export function Router() {
  return (
    <Routes>
      <Route path={routes.home} element={<Home />} />
      <Route path={routes.login} element={<Login />} />
    </Routes>
  )
}
