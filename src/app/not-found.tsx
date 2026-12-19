import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <Image src="/avatars/nope.webp" alt="Ahmed’s avatar giving a thumbs down" width={690} height={659} priority />
      <h1 className="h2">Nothing here.</h1>
      <Link className="btn btn--ink" href="/">
        Back home
      </Link>
    </main>
  );
}
