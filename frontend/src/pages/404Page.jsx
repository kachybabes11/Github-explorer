import { Link } from "react-router-dom";

const PageNotFound = () => (
  <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 text-center">
    <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
    <Link to="/" className="rounded-md bg-blue-700 px-4 py-2 hover:bg-blue-800">
      Go home
    </Link>
  </main>
);

export default PageNotFound;