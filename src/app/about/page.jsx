// src/app/about/page.jsx
import Link from "next/link";

const AboutPage = () => {
  return (
    <div className="p-10 space-y-4">
      <Link href="/" className="text-sm underline">← Back to Home</Link>
      <h1 className="text-2xl font-bold">About</h1>
      <p>Next.js client connected to Express and MongoDB.</p>
    </div>
  );
};

export default AboutPage;