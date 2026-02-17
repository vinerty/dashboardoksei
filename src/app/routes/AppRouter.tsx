<<<<<<< HEAD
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
=======
import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout";
import { useAuthStore } from "@/store/auth";
import { Loader } from "@/shared/ui/loader";
import { ErrorBoundary } from "@/shared/ui/errorBoundary";

const LoginPage = lazy(() =>
  import("@/pages/login/LoginPage").then((m) => ({ default: m.LoginPage }))
);
const HomePage = lazy(() =>
  import("@/pages/home/HomePage").then((m) => ({ default: m.HomePage }))
);
const DepartmentsPage = lazy(() =>
  import("@/pages/departmets/DepartmentsPage").then((m) => ({
    default: m.DepartmentsPage,
  }))
);
const GroupsPage = lazy(() =>
  import("@/pages/groups/GroupsPage").then((m) => ({ default: m.GroupsPage }))
);
const StoryPage = lazy(() =>
  import("@/pages/story/StoryPage").then((m) => ({ default: m.StoryPage }))
);
const NotFound = lazy(() =>
  import("./NotFound").then((m) => ({ default: m.NotFound }))
);
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)

function Logout() {
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    logout();
  }, [logout]);

  return <Navigate to="/login" replace />;
}

<<<<<<< HEAD
=======
function PageSuspense({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loader text="Загрузка страницы..." />}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
}

>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
export function AppRouter() {
  const isAuth = useAuthStore((state) => state.isAuth);

  return (
    <Routes>
<<<<<<< HEAD
      <Route path="/login" element={<LoginPage />} />
=======
      <Route
        path="/login"
        element={
          <PageSuspense>
            <LoginPage />
          </PageSuspense>
        }
      />

>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
      {isAuth ? (
        <>
          <Route path="/logout" element={<Logout />} />
          <Route element={<Layout />}>
<<<<<<< HEAD
            <Route index element={<HomePage />} />
            <Route path="/departments" element={<DepartmentsPage />} />
            <Route path="/groups" element={<GroupsPage />} />
            {/* <Route path="/group/:groupName" element={<GroupPage />} /> */}
            <Route path="/story" element={<StoryPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
=======
            <Route
              index
              element={
                <PageSuspense>
                  <HomePage />
                </PageSuspense>
              }
            />
            <Route
              path="/departments"
              element={
                <PageSuspense>
                  <DepartmentsPage />
                </PageSuspense>
              }
            />
            <Route
              path="/groups"
              element={
                <PageSuspense>
                  <GroupsPage />
                </PageSuspense>
              }
            />
            <Route
              path="/story"
              element={
                <PageSuspense>
                  <StoryPage />
                </PageSuspense>
              }
            />
          </Route>
          <Route
            path="*"
            element={
              <PageSuspense>
                <NotFound />
              </PageSuspense>
            }
          />
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
        </>
      ) : (
        <Route path="*" element={<Navigate to="/login" replace />} />
      )}
    </Routes>
  );
}
