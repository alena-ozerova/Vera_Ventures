import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Button } from "@/@21st.dev/react/Button";
import { Heading, Text } from "@/@21st.dev/react/Typography";
import { Container } from "@/@21st.dev/react/Layout";

export default async function LoginPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/");
  }

  return (
    <Container className="px-4 py-16">
      <div className="max-w-md mx-auto">
        <Heading as="h1" size="lg" className="mb-6 text-center">
          Sign In to Vera Ventures
        </Heading>

        <Text size="md" className="mb-8 text-center text-gray-600">
          Welcome back! Please sign in to access your account.
        </Text>

        <div className="space-y-4">
          <Button size="lg" className="w-full">
            Sign In with Email
          </Button>

          <Button size="lg" variant="outline" className="w-full">
            Sign In with Google
          </Button>
        </div>

        <div className="mt-8 text-center">
          <Text size="sm" className="text-gray-600">
            Don't have an account?{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Sign up
            </a>
          </Text>
        </div>
      </div>
    </Container>
  );
}
