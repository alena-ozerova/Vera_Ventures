import { Button } from "@/@21st.dev/react/Button";
import { Heading, Text } from "@/@21st.dev/react/Typography";
import { Container } from "@/@21st.dev/react/Layout";

export function CTASection() {
  return (
    <section className="py-20 bg-blue-600">
      <Container className="px-4">
        <div className="text-center max-w-4xl mx-auto">
          <Heading as="h2" size="lg" className="mb-6 text-white">
            Ready to Build the Future?
          </Heading>
          <Text size="lg" className="mb-8 text-blue-100 leading-relaxed">
            Join a community of ambitious founders who are changing the world.
            Get access to resources, connections, and insights that will
            accelerate your journey.
          </Text>
          <Button size="lg" variant="secondary" className="mt-8">
            Apply to Join
          </Button>
        </div>
      </Container>
    </section>
  );
}
