import { Heading, Text } from "@/@21st.dev/react/Typography";
import { Container, Card } from "@/@21st.dev/react/Layout";
import { Button } from "@/@21st.dev/react/Button";

export function BenefitsSection() {
  return (
    <section className="py-20">
      <Container className="px-4">
        <div className="text-center mb-16">
          <Heading as="h2" size="lg" className="mb-4">
            Why Join?
          </Heading>
          <Text size="md" className="text-gray-600 max-w-2xl mx-auto">
            Vera Ventures provides founders with the resources, connections, and
            insights needed to accelerate their journey.
          </Text>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="p-8 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow">
            <div className="mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
            </div>
            <Heading as="h3" size="md" className="mb-3">
              Expert Network
            </Heading>
            <Text size="sm" className="text-gray-600 mb-4">
              Connect with seasoned founders, industry experts, and investors
              who have walked the path before. Get personalized advice and build
              meaningful relationships that accelerate your growth.
            </Text>
            <Button variant="ghost" size="sm">
              Learn More
            </Button>
          </Card>

          <Card className="p-8 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow">
            <div className="mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
            </div>
            <Heading as="h3" size="md" className="mb-3">
              Exclusive Resources
            </Heading>
            <Text size="sm" className="text-gray-600 mb-4">
              Access our curated library of templates, playbooks, and frameworks
              developed by successful founders. Get the tools you need to
              navigate fundraising, product development, and team scaling.
            </Text>
            <Button variant="ghost" size="sm">
              Learn More
            </Button>
          </Card>

          <Card className="p-8 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow">
            <div className="mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-purple-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
            </div>
            <Heading as="h3" size="md" className="mb-3">
              Private Events
            </Heading>
            <Text size="sm" className="text-gray-600 mb-4">
              Join intimate gatherings, workshops, and mastermind sessions with
              fellow founders and industry leaders. These exclusive events are
              designed to spark collaboration and create valuable connections.
            </Text>
            <Button variant="ghost" size="sm">
              Learn More
            </Button>
          </Card>
        </div>
      </Container>
    </section>
  );
}
