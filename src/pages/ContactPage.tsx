import React, { useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { saveContactMessage } from "../utils/storage";
import { Mail, Phone, MapPin } from "lucide-react";
export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const contactMessage = {
      id: Date.now().toString(),
      name,
      email,
      message,
      submittedAt: new Date().toISOString(),
    };
    saveContactMessage(contactMessage);
    setSuccess("Thank you for your message! We'll get back to you soon.");
    setName("");
    setEmail("");
    setMessage("");
    setTimeout(() => setSuccess(""), 5000);
  };
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-xl text-gray-600">
            Have questions? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Send us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {success && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
                  {success}
                </div>
              )}

              <Input
                label="Your Name"
                value={name}
                onChange={setName}
                required
                placeholder="John Doe"
              />

              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={setEmail}
                required
                placeholder="john@example.com"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Tell us how we can help..."
                />
              </div>

              <Button type="submit" fullWidth>
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <div className="bg-white rounded-xl shadow-md p-8 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <Mail className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">contact@foodfusion.com</p>
                    <p className="text-gray-600">support@foodfusion.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Phone className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-600">+95 (555) 123-4567</p>
                    <p className="text-gray-600">Mon-Fri, 9am-5pm MST</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <MapPin className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Address
                    </h3>
                    <p className="text-gray-600">KMD Culinary Street</p>
                    <p className="text-gray-600">Food City, FC 12345</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl shadow-md p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Join Our Community</h3>
              <p className="mb-6">
                Connect with thousands of food enthusiasts and share your
                culinary journey.
              </p>
              <Button
                onClick={() => (window.location.href = "/register")}
                variant="outline"
                className="bg-white text-orange-600 hover:bg-orange-50 border-white"
              >
                Sign Up Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
