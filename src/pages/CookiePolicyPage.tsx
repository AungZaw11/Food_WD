import React from 'react';
export function CookiePolicyPage() {
  return <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-md p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Cookie Policy
          </h1>
          <p className="text-sm text-gray-500 mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="prose prose-orange max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                1. What Are Cookies
              </h2>
              <p className="text-gray-600 mb-4">
                Cookies are small text files that are placed on your computer or
                mobile device when you visit a website. They are widely used to
                make websites work more efficiently and provide information to
                the owners of the site.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                2. How We Use Cookies
              </h2>
              <p className="text-gray-600 mb-4">
                FoodFusion uses cookies for the following purposes:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  <strong>Essential Cookies:</strong> Required for the website
                  to function properly
                </li>
                <li>
                  <strong>Functional Cookies:</strong> Remember your preferences
                  and settings
                </li>
                <li>
                  <strong>Analytics Cookies:</strong> Help us understand how
                  visitors use our website
                </li>
                <li>
                  <strong>Authentication Cookies:</strong> Keep you logged in to
                  your account
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                3. Types of Cookies We Use
              </h2>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Session Cookies
                </h3>
                <p className="text-gray-600">
                  These are temporary cookies that expire when you close your
                  browser. They help us maintain your session as you navigate
                  through our website.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Persistent Cookies
                </h3>
                <p className="text-gray-600">
                  These cookies remain on your device for a set period or until
                  you delete them. They help us recognize you when you return to
                  our website.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Third-Party Cookies
                </h3>
                <p className="text-gray-600">
                  Some cookies are placed by third-party services that appear on
                  our pages. We do not control these cookies.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                4. Managing Cookies
              </h2>
              <p className="text-gray-600 mb-4">
                You can control and manage cookies in various ways. Please note
                that removing or blocking cookies can impact your user
                experience and parts of our website may no longer be fully
                accessible.
              </p>
              <p className="text-gray-600 mb-4">
                Most browsers automatically accept cookies, but you can modify
                your browser settings to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Be notified when you receive a cookie</li>
                <li>Block cookies from specific websites</li>
                <li>Block all cookies</li>
                <li>Delete cookies when you close your browser</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. Cookie Consent
              </h2>
              <p className="text-gray-600 mb-4">
                When you first visit FoodFusion, you will see a cookie banner
                asking for your consent to use cookies. By clicking "Accept" or
                continuing to use our website, you consent to our use of cookies
                as described in this policy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                6. Updates to This Policy
              </h2>
              <p className="text-gray-600 mb-4">
                We may update this Cookie Policy from time to time. Any changes
                will be posted on this page with an updated revision date.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                7. Contact Us
              </h2>
              <p className="text-gray-600 mb-4">
                If you have any questions about our use of cookies, please
                contact us at:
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