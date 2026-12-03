import { useState, useEffect } from "react";
import type { ApplicationResponse } from "../types/application";
import api from "../services/api";
import { useAuth } from "../hooks/useAuth";
import EmptyState from "../components/EmptyState";
import { useSearchParams, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const ApplicationsPage = () => {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("company") || "");
  const [status, setStatus] = useState(searchParams.get("status") || "");

  const [applications, setApplications] = useState<ApplicationResponse[]>([]);
  const { accessToken } = useAuth();

  const navigate = useNavigate();

  useEffect(() => {
    const fetchApplications = async () => {
      if (!accessToken) {
        return;
      }

      try {
        const response = await api.get("/applications", {
          params: { company: search || undefined, status: status || undefined },
        });

        setApplications(response.data.applications);
        // console.log("Requested status:", status);
        // console.log("API response:", response.data.applications);
      } catch (error) {
        console.error(error instanceof Error ? error.message : error);
      }
    };
    fetchApplications();
  }, [accessToken, search, status]);

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/applications/${id}`);

      setApplications((prev) =>
        prev.filter((application) => application._id !== id),
      );
      navigate("/applications");
    } catch (error: any) {
      console.error(
        error.response?.data?.message || "Failed to delete application",
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              My Applications
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Track and manage your job applications.
            </p>
          </div>

          <button
            onClick={() => navigate("/applications/create")}
            className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition hover:bg-blue-700"
          >
            + Add Application
          </button>
        </div>

        {/* Search and filters */}
        <div className="flex flex-col gap-10">
          <div>
            <label
              htmlFor="search"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Search applications
            </label>

            <input
              id="search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by company..."
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="status"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Filter by status
            </label>

            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">All statuses</option>
              <option value="applied">Applied</option>
              <option value="assessment">Assessment</option>
              <option value="offered">Offered</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Applications list */}
        {applications.length === 0 ? (
          <EmptyState status={status || ""} />
        ) : (
          applications.map((application) => (
            <div
              key={application._id}
              onClick={() => navigate(`/applications/${application._id}`)}
              className="rounded-xl bg-white p-5 shadow-sm mt-8 mb-8 cursor-pointer"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">
                    {application.position}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {application.company} · {application.location} ·
                    {application.jobType}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    Applied on:{" "}
                    {new Date(application.applicationDate).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                    {application.status.toUpperCase()}
                  </span>

                  <div className="flex gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // prevent the click from triggering the parent div's onClick handler.
                        navigate(`/applications/${application._id}/edit`);
                      }}
                      className="text-sm bg-blue-600 rounded-xl px-5 py-2.5 font-medium text-white hover:bg-blue-800"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(application._id)}
                      className="text-sm rounded-xl px-5 py-2.5 font-medium text-white bg-red-600 hover:bg-red-800"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <Link
        to="/dashboard"
        className="text-sm font-semibold text-blue-600 hover:text-blue-800"
      >
        Go to Dashboard
      </Link>
    </div>
  );
};

export default ApplicationsPage;
