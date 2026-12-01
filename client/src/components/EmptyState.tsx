import { Link } from "react-router-dom";
import { LuBriefcaseBusiness } from "react-icons/lu";
import { BsFileText } from "react-icons/bs";
import { BsPlus } from "react-icons/bs";

const EmptyState = ({ status }: { status: string }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      {/* Illustration */}
      <div className="relative mb-10 flex h-64 w-72 items-center justify-center">
        <div className="absolute inset-4 rounded-full bg-blue-50" />

        <div className="relative flex items-center gap-3">
          <div className="flex h-44 w-32 -rotate-6 flex-col items-center rounded-xl border border-blue-100 bg-white p-5 shadow-sm">
            <BsFileText className="mb-4 h-10 w-10 text-blue-600" />
            <div className="mb-2 h-2 w-full rounded bg-blue-100" />
            <div className="mb-2 h-2 w-4/5 rounded bg-blue-100" />
            <div className="h-2 w-3/5 rounded bg-blue-100" />
          </div>

          <div className="absolute -bottom-3 right-0 flex h-28 w-32 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-200">
            <LuBriefcaseBusiness className="h-14 w-14 text-white" />
          </div>
        </div>
      </div>

      {/* Text */}
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">
        {status ? `No ${status} applications yet.` : "No applications yet."}
      </h2>

      <p className="mt-3 max-w-md text-base text-slate-500">
        Start tracking your job applications to see them here.
      </p>

      {/* CTA */}
      <Link
        to="/applications/create"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-medium text-white shadow-md shadow-blue-200 transition hover:bg-blue-700"
      >
        <BsPlus className="h-5 w-5" />
        Create Application
      </Link>
    </div>
  );
};

export default EmptyState;
