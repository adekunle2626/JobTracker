import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../hooks/useAuth";

const EditApplicationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const isAdmin = user?.role === "admin";

  const [formData, setFormData] = useState({
    company: "",
    position: "",
    resume: null as File | null,
    jobType: "",
    location: "",
    description: "",
    status: "applied",
  });

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [application, setApplication] = useState<{
    resume?: { url?: string; originalName: string } | null;
  } | null>(null);

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        const response = await api.get(`/applications/${id}`);
        const application = response.data.application;
        setApplication(application);

        setFormData({
          company: application.company || "",
          position: application.position || "",
          resume: null,
          jobType: application.jobType || "",
          location: application.location || "",
          description: application.description || "",
          status: application.status || "applied",
        });
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to fetch application");
      } finally {
        setFetching(false);
      }
    };

    fetchApplication();
  }, [id]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      if (isAdmin) {
        await api.patch(`/admin/applications/${id}`, {
          status: formData.status,
        });
      } else {
        const data = new FormData();

        data.append("company", formData.company);
        data.append("position", formData.position);
        data.append("jobType", formData.jobType);
        data.append("location", formData.location);
        data.append("description", formData.description);

        if (formData.resume) {
          data.append("resume", formData.resume);
        }

        await api.patch(`/applications/${id}`, data);
      }

      navigate("/applications");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update application");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <p className="text-center mt-10">Loading application...</p>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">
        {isAdmin ? "Update Application Status" : "Edit Application"}
      </h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-5">
        {isAdmin ? (
          <div>
            <label className="block font-medium mb-2">Application Status</label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            >
              <option value="applied">Applied</option>
              <option value="assessment">Assessment</option>
              <option value="offered">Offered</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        ) : (
          <>
            <div>
              <label className="block font-medium mb-2">Company</label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Position</label>
              <input
                type="text"
                name="position"
                value={formData.position}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Resume
              </label>

              {/* Current Resume */}
              {application?.resume?.url && (
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">
                    Current Resume: {application.resume.originalName}
                  </p>

                  {application.resume.originalName
                    .toLowerCase()
                    .endsWith(".pdf") ? (
                    <iframe
                      src={application.resume.url}
                      width="100%"
                      height="400px"
                      title="Current Resume"
                      className="rounded-lg border border-gray-200"
                    />
                  ) : null}
                </div>
              )}

              {/* Replace Resume */}
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {application?.resume?.url ? "Replace Resume" : "Upload Resume"}
              </label>

              <input
                type="file"
                name="resume"
                accept=".pdf,.doc,.docx"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    resume: e.target.files?.[0] || null,
                  })
                }
                className="w-full border border-gray-300 rounded-lg px-4 py-3"
              />

              {formData.resume && (
                <p className="text-sm text-gray-500 mt-2">
                  Selected file: {formData.resume.name}
                </p>
              )}
            </div>
            
            <div>
              <label className="block font-medium mb-2">Job Type</label>
              <select
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              >
                <option value="">Select job type</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
                <option value="remote">Remote</option>
              </select>
            </div>

            <div>
              <label className="block font-medium mb-2">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="w-full border rounded-lg p-3"
              />
            </div>
          </>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/applications")}
            className="border px-5 py-3 rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditApplicationPage;
