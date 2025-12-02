import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-100 px-4">
      <div className="text-center">
        <h1 className="font-bold text-indigo-600 text-9xl">404</h1>

        <p className="mt-4 mb-2 text-2xl font-bold md:text-3xl">
          <span className="text-red-500">Oops! </span>
          Page not found
        </p>

        <p className="mb-8 text-gray-600 md:text-lg">
          The page you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="inline-block bg-indigo-600 px-6 py-3 text-white font-medium rounded-md hover:bg-indigo-700 transition-all"
          reloadDocument
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default PageNotFound;
