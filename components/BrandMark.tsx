import Link from "next/link";

export function BrandMark({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="brand" aria-label="色のないマカロン ホーム">
      <span className="brandMark" aria-hidden="true"><i /><i /><i /></span>
      <span>色のないマカロン</span>
    </Link>
  );
}
