import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return(
    <div style={{marginTop: '20px', fontSize: '50px', display: 'flex', flexDirection: 'column', gap: '0.5rem', justifyContent: 'center', alignItems: 'center'}}>
        404 Not Found! ❌
        <Link to="/">Home</Link>
      </div>
  );
}
