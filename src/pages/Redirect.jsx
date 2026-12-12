import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { loadLinks } from "../links.js";

export default function Redirect() {
  const { code } = useParams();
  const target = loadLinks()[code];

  useEffect(() => {
    if (target) {
      window.location.replace(target);
    }
  }, [target]);

  return (
    <section className="card">
      {target ? (
        <p>Redirecting to {target}...</p>
      ) : (
        <>
          <p>The short code "{code}" was not found.</p>
          <Link to="/">Create a short link</Link>
        </>
      )}
    </section>
  );
}
