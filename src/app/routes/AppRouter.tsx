import { Routes, Route, Navigate } from "react-router-dom";
import { HomePage } from "@/pages/home/HomePage";
import Layout from "./Layout";
import { useAuthStore } from "@/store/auth";
import { NotFound } from "./NotFound";
import { DepartmentsPage } from "@/pages/departmets/DepartmentsPage";
import { GroupsPage } from "@/pages/groups/GroupsPage";
import { LoginPage } from "@/pages/login/LoginPage";
import { StoryPage } from "@/pages/story/StoryPage";
import { useEffect } from "react";

function Logout() {
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    logout();
  }, [logout]);

  return <Navigate to="/login" replace />;
}

export function AppRouter() {
  const isAuth = useAuthStore((state) => state.isAuth);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      {isAuth ? (
        <>
          <Route path="/logout" element={<Logout />} />
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="/departments" element={<DepartmentsPage />} />
            <Route path="/groups" element={<GroupsPage />} />
            {/* <Route path="/group/:groupName" element={<GroupPage />} /> */}
            <Route path="/story" element={<StoryPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </>
      ) : (
        <Route path="*" element={<Navigate to="/login" replace />} />
      )}
    </Routes>
  );
}
