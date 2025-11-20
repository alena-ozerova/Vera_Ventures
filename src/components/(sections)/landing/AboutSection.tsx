import { Heading, Text } from "@/@21st.dev/react/Typography";
import { Container } from "@/@21st.dev/react/Layout";

export function AboutSection() {
  return (
    <section className="py-20 bg-gray-50">
      <Container className="px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Heading as="h2" size="lg" className="mb-8">
            What is Vera Ventures?
          </Heading>
          <div className="space-y-6">
            <Text size="md" className="text-gray-700 leading-relaxed">
              Vera Ventures is a curated community designed for early-stage
              founders, innovators, and forward-thinking investors. We believe
              that the most transformative ideas emerge when brilliant minds
              connect, share insights, and collaborate in meaningful ways.
            </Text>
            <Text size="md" className="text-gray-700 leading-relaxed">
              Our mission is to bridge the gap between ambition and execution by
              providing our members with access to expert networks, exclusive
              resources, and private events designed to accelerate growth. We're
              more than just a network—we're a catalyst for innovation.
            </Text>
            <Text size="md" className="text-gray-700 leading-relaxed">
              Whether you're navigating your first venture or scaling your
              third, Vera Ventures offers the ecosystem you need to thrive. Join
              us to be part of a community that understands the journey and
              celebrates the milestones along the way.
            </Text>
          </div>
        </div>
      </Container>
    </section>
  );
}
