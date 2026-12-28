import Link from "next/link";

export default function Home() {
  return (
    <div>
        <h1>Welcome to TaskForge!</h1>
        <Link href="/workspace">workspace</Link>
    </div>
  );
}
