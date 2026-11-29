// src/app/contact/page.jsx
import Link from "next/link";

const ContactPage = () => {
  return (
    <div className="p-10 space-y-4">
      <Link href="/" className="text-sm underline">← Back to Home</Link>
      <h1 className="text-2xl font-bold">Contact</h1>
      <p>Contact us at support@example.com</p>
    </div>
  );
};

export default ContactPage;