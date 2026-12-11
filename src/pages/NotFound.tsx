import { Link } from "react-router-dom";

const NotFound = () => {

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
        <Link to="/" className="text-foreground underline underline-offset-4 hover:text-foreground/80 focus-visible:outline focus-visible:outline-2">
          Return to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
