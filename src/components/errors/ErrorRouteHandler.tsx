import { Link, useLocation } from "react-router-dom";

interface IProps {
  statusCode?: number;
  title?: string;
}

const ErrorHandler = ({ statusCode = 500, title = "Server Error" }: IProps) => {
  const { pathname } = useLocation();

  return (
    <div className="fixed inset-0 flex items-center justify-center w-full p-5 text-center">
      <div>
        <div className="inline-flex rounded-full bg-red-100 p-4">
          <div className="rounded-full bg-red-200 p-4 stroke-red-600">
            <svg
              className="w-16 h-16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="currentColor"
              />
            </svg>
          </div>
        </div>

        <h2 className="mt-5 text-[36px] font-bold lg:text-[50px]">
          {statusCode} - {title}
        </h2>

        <p className="mt-5 text-gray-600 lg:text-lg">
          Oops, something went wrong. Try refreshing this page or feel free to
          contact us if the problem persists.
        </p>

        <Link
          to={pathname}
          reloadDocument
          className="inline-block mt-10 px-6 py-2 bg-[#149eca] text-white rounded-md hover:bg-[#1389b6] transition-colors"
        >
          Refresh
        </Link>
      </div>
    </div>
  );
};

export default ErrorHandler;
