import React from 'react';
export function PrivacyPage() {
  return <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-md p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Privacy Policy
          </h1>
          <p className="text-sm text-gray-500 mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="prose prose-orange max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                1. Introduction
              </h2>
              <p className="text-gray-600 mb-4">
                Welcome to FoodFusion. We respect your privacy and are committed
                to protecting your personal data. This privacy policy will
                inform you about how we look after your personal data when you
                visit our website and tell you about your privacy rights.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                2. Data We Collect
              </h2>
              <p className="text-gray-600 mb-4">
                We may collect, use, store and transfer different kinds of
                personal data about you:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  <strong>Identity Data:</strong> First name, last name,
                  username
                </li>
                <li>
                  <strong>Contact Data:</strong> Email address, telephone
                  numbers
                </li>
                <li>
                  <strong>Technical Data:</strong> IP address, browser type,
                  time zone setting
                </li>
                <li>
                  <strong>Usage Data:</strong> Information about how you use our
                  website and services
                </li>
                <li>
                  <strong>Recipe Data:</strong> Recipes you submit, comments,
                  and interactions
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                3. How We Use Your Data
              </h2>
              <p className="text-gray-600 mb-4">
                We use your personal data for the following purposes:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>To register you as a new user and manage your account</li>
                <li>To provide and manage our services to you</li>
                <li>To manage our relationship with you</li>
                <li>To improve our website, products, and services</li>
                <li>
                  To send you marketing communications (with your consent)
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                4. Data Security
              </h2>
              <p className="text-gray-600 mb-4">
                We have implemented appropriate security measures to prevent
                your personal data from being accidentally lost, used, or
                accessed in an unauthorized way. We use encryption for sensitive
                data such as passwords.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. Your Legal Rights
              </h2>
              <p className="text-gray-600 mb-4">
                Under data protection laws, you have rights including:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Request access to your personal data</li>
                <li>Request correction of your personal data</li>
                <li>Request erasure of your personal data</li>
                <li>Object to processing of your personal data</li>
                <li>Request restriction of processing your personal data</li>
                <li>Request transfer of your personal data</li>
                <li>Right to withdraw consent</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                6. Third-Party Links
              </h2>
              <p className="text-gray-600 mb-4">
                Our website may include links to third-party websites. Clicking
                on those links may allow third parties to collect or share data
                about you. We do not control these third-party websites and are
                not responsible for their privacy statements.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                7. Contact Us
              </h2>
              <p className="text-gray-600 mb-4">
                If you have any questions about this privacy policy or our
                privacy practices, please contact us at:
              </p>
              <p className="text-gray-600">
                Email: privacy@foodfusion.com
                <br />
                Address: 123 Culinary Street, Food City, FC 12345
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>;
}