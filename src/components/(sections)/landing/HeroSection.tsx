import { Button } from "@/@21st.dev/react/Button";
import { Heading, Text } from "@/@21st.dev/react/Typography";
import { Container } from "@/@21st.dev/react/Layout";

export function HeroSection() {
  return (
    <section className="py-20 md:py-32">
      <Container className="px-4">
        <div className="text-center max-w-4xl mx-auto">
          <Heading as="h1" size="xl" className="mb-6">
            The Community for Ambitious Founders
          </Heading>
          <Text size="lg" className="mb-8 text-gray-600 leading-relaxed">
            Connect with peers, access expert resources, and scale your venture
            faster.
          </Text>
          <Button size="lg" className="mt-8">
            Join the Waitlist
          </Button>
        </div>
      </Container>
    </section>
  );
}
