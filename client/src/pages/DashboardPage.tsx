import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useEffect, useState } from "react";
import type { DashboardStatistics } from "../types/dashboard";
import EmptyState from "../components/EmptyState";

const DashboardPage = () => {
  const { user, logout, accessToken } = useAuth();
  const [statistics, setStatistics] = useState<DashboardStatistics | null>(
    null,
  );

  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      if (!accessToken) return;

      try {
        const response = await api.get("/dashboard", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        setStatistics(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchStats();
  }, [accessToken]);

  const statCards = [
    {
      title: "Total Applications",
      value: statistics?.total ?? 0,
      color: "text-gray-900",
      icon: "briefcase-business",
      path: "/applications",
    },
    {
      title: "Applied",
      value: statistics?.applied ?? 0,
      color: "text-blue-600",
      icon: "send",
      path: "/applications?status=applied",
    },
    {
      title: "Assessments",
      value: statistics?.assessment ?? 0,
      color: "text-yellow-600",
      icon: "clipboard-check",
      path: "/applications?status=assessment",
    },
    {
      title: "Offers",
      value: statistics?.offered ?? 0,
      color: "text-green-600",
      icon: "trophy",
      path: "/applications?status=offered",
    },
    {
      title: "Rejected",
      value: statistics?.rejected ?? 0,
      color: "text-red-600",
      icon: "x-circle",
      path: "/applications?status=rejected",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 md:flex">
      {/* Sidebar */}
      <aside className="flex w-full flex-col border-b border-gray-200 bg-white p-5 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <h1 className="text-2xl font-bold text-blue-600">CareerTrack</h1>

        <nav className="mt-8 flex gap-2 overflow-x-auto md:flex-col">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex shrink-0 items-center gap-3 rounded-lg bg-blue-50 px-4 py-3 text-left font-medium text-blue-600"
          >
            Dashboard
          </button>

          <button
            onClick={() => navigate("/applications")}
            className="flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-left text-gray-600 transition hover:bg-gray-100"
          >
            Applications
          </button>
        </nav>

        <div className="mt-auto hidden border-t border-gray-200 pt-5 md:block">
          <p className="mb-3 truncate text-sm font-medium text-gray-700">
            {user?.name}
          </p>

          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="w-full rounded-lg px-4 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            Log out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Welcome back, {user?.name}!
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Here's an overview of your job search progress.
            </p>
          </div>

          <button
            onClick={() => navigate("/applications")}
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            + Add Application
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-10">
          <h3 className="mb-4 text-lg font-semibold text-gray-800">
            Application Overview
          </h3>

          {/* incase there're no applications */}
          {statistics && statistics.total === 0 ? (
            <EmptyState status="" />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {statCards.map((card) => (
                <button
                  key={card.title}
                  className="rounded-xl border border-gray-100 bg-white p-6 text-left shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-500">
                      {card.title}
                    </p>

                    <span
                      onClick={() => navigate(card.path)}
                      className="text-[16px] text-gray-600 cursor-pointer transition-transform duration-200 active:text-gray-400"
                    >
                      View →
                    </span>
                  </div>

                  <h4 className={`mt-4 text-3xl font-bold ${card.color}`}>
                    {card.value}
                  </h4>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Recent applications placeholder */}
        <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                Recent Applications
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Keep an eye on your latest job applications.
              </p>
            </div>

            <button
              onClick={() => navigate("/applications")}
              className="text-left text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View all applications →
            </button>
          </div>

          <div className="mt-6 rounded-lg bg-gray-50 p-6 text-center">
            <p className="text-sm text-gray-500">
              Your recent applications will appear here.
            </p>

            <button
              onClick={() => navigate("/applications")}
              className="mt-3 text-sm font-semibold text-blue-600 hover:underline"
            >
              Go to applications
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
