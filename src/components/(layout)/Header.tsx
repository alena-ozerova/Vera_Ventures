import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/@21st.dev/react/Button";

export async function Header() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="flex items-center justify-between p-4 md:p-6 border-b border-gray-200">
      <Link href="/" className="font-bold text-xl">
        Vera Ventures
      </Link>
      <nav className="hidden md:flex space-x-6">
        <Link
          href="#"
          className="text-gray-600 hover:text-gray-900 transition-colors"
        >
          Community
        </Link>
        <Link
          href="#"
          className="text-gray-600 hover:text-gray-900 transition-colors"
        >
          Resources
        </Link>
        <Link
          href="#"
          className="text-gray-600 hover:text-gray-900 transition-colors"
        >
          Events
        </Link>
      </nav>
      <div className="flex items-center space-x-4">
        {user ? (
          <span className="text-sm font-medium">{user.email}</span>
        ) : (
          <Button asChild variant="outline">
            <Link href="/login">Sign In</Link>
          </Button>
        )}
      </div>
    </header>
  );
}
