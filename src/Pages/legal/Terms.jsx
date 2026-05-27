import React from "react";

const Terms = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold mb-3">
            Legal
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Terms & Conditions
          </h1>

          <p className="text-gray-600 leading-7 max-w-3xl mx-auto">
            By using our platform, you agree to comply with the following terms
            and conditions. Please review them carefully.
          </p>

          <p className="text-sm text-gray-500 mt-4">Last Updated: May 2026</p>
        </div>

        <div className="space-y-8">
          <section className="border border-gray-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Use of Services</h2>

            <ul className="list-disc pl-5 space-y-3 text-gray-600 leading-7">
              <li>Users must provide accurate account information</li>
              <li>Unauthorized or illegal use is prohibited</li>
              <li>Users are responsible for maintaining account security</li>
              <li>Misuse of the platform may result in account suspension</li>
            </ul>
          </section>

          <section className="border border-gray-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Orders & Payments</h2>

            <ul className="list-disc pl-5 space-y-3 text-gray-600 leading-7">
              <li>All orders are subject to product availability</li>
              <li>Prices may change without prior notice</li>
              <li>Payments are securely processed through trusted providers</li>
              <li>We reserve the right to cancel suspicious orders</li>
            </ul>
          </section>

          <section className="border border-gray-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">
              Intellectual Property
            </h2>

            <p className="text-gray-600 leading-7">
              All website content including branding, logos, product images,
              designs, and source materials are protected intellectual property
              and may not be copied or redistributed without permission.
            </p>
          </section>

          <section className="bg-gray-100 rounded-3xl p-8 text-center">
            <h2 className="text-2xl font-semibold mb-3">Agreement</h2>

            <p className="text-gray-600 leading-7 max-w-2xl mx-auto">
              By continuing to use our website and services, you acknowledge
              that you have read and agreed to these Terms & Conditions.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terms;
