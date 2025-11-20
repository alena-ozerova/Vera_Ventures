import Link from "next/link";
import { Container } from "@/@21st.dev/react/Layout";
import { Text } from "@/@21st.dev/react/Typography";

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-12">
      <Container className="px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Text className="font-bold text-xl mb-4">Vera Ventures</Text>
            <Text className="text-gray-600">
              The community for ambitious founders, innovators, and investors.
            </Text>
          </div>

          <div>
            <Text className="font-semibold mb-4">Resources</Text>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Community
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <Text className="font-semibold mb-4">Legal</Text>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
          <Text className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Vera Ventures. All rights reserved.
          </Text>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link
              href="#"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              X (Twitter)
            </Link>
            <Link
              href="#"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              LinkedIn
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
