import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../services/api";

interface Application {
  _id: string;
  company: string;
  position: string;
  jobType: string;
  location: string;
  description: string;
  status: string;
  createdAt: string;
}

const GetApplicationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        const response = await api.get(`/applications/${id}`);
        setApplication(response.data.application);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to fetch application");
      } finally {
        setLoading(false);
      }
    };

    fetchApplication();
  }, [id]);

  if (loading) {
    return <p className="text-center mt-10">Loading application...</p>;
  }

  if (error || !application) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <p className="text-red-500">{error || "Application not found"}</p>
        <button
          onClick={() => navigate("/applications")}
          className="mt-4 text-blue-600 hover:underline"
        >
          Back to Applications
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 flex flex-col gap-8">
      <Link to="/applications" className="text-blue-600 hover:underline">
        ← Back to Applications
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold">{application.position}</h1>
            <p className="text-lg text-gray-500 mt-2">{application.company}</p>
          </div>

          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm capitalize">
            {application.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-500">Job Type</p>
            <p className="font-medium capitalize">{application.jobType}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Location</p>
            <p className="font-medium">
              {application.location || "Not specified"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Position</p>
            <p className="font-medium">
              {application.position || "Not specified"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Date Applied</p>
            <p className="font-medium">
              {new Date(application.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="font-semibold text-lg mb-2">Description</h2>
          <p className="text-gray-600 whitespace-pre-line">
            {application.description || "No description provided."}
          </p>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            onClick={() =>
              navigate({ pathname: `/applications/${application._id}/edit` })
            }
            className="bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700"
          >
            Edit Application
          </button>
        </div>
      </div>

      <button
        onClick={() => navigate("/dashboard")}
        className="text-sm font-semibold text-blue-600 hover:text-blue-800"
      >
        Go to Dashboard
      </button>
    </div>
  );
};

export default GetApplicationPage;
