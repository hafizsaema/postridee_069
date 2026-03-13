import Link from "next/link";
import UsersClientComplete from "./components/UserClientComplete";

export default function HomePage() {
  return (
    <main>
      <div className="flex justify-center mt-6">
        <Link href="/posts" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
          Go to Posts
        </Link>
      </div>
      <UsersClientComplete />
    </main>
  );
}