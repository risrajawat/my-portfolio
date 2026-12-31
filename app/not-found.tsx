import Link from "next/link";
export default function NotFound() {
  return <div className="wrap py-32"><h1 className="h2">404: page not found</h1><p className="mb-6 text-muted">This address doesn’t match a page.</p><Link href="/" className="btn btn-solid">Go to home</Link></div>;
}
