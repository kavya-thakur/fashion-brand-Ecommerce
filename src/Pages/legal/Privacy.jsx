// PrivacyPolicy.jsx

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold mb-3">
            Legal
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Privacy Policy
          </h1>

          <p className="text-gray-600 leading-7 max-w-3xl mx-auto">
            Your privacy matters to us. This policy explains how we collect,
            use, and protect your information while using our platform.
          </p>

          <p className="text-sm text-gray-500 mt-4">Last Updated: May 2026</p>
        </div>

        <div className="space-y-8">
          <section className="border border-gray-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">
              Information We Collect
            </h2>

            <ul className="list-disc pl-5 space-y-3 text-gray-600 leading-7">
              <li>Name, email address, and contact information</li>
              <li>Shipping and billing details</li>
              <li>Order and transaction history</li>
              <li>Authentication and account information</li>
              <li>Website usage analytics and device information</li>
            </ul>
          </section>

          <section className="border border-gray-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">
              How We Use Your Information
            </h2>

            <ul className="list-disc pl-5 space-y-3 text-gray-600 leading-7">
              <li>To process and deliver orders</li>
              <li>To improve user experience and website performance</li>
              <li>To provide secure authentication and account access</li>
              <li>To prevent fraud and unauthorized activity</li>
              <li>To provide customer support and updates</li>
            </ul>
          </section>

          <section className="bg-gray-100 rounded-3xl p-8 text-center">
            <h2 className="text-2xl font-semibold mb-3">Contact Us</h2>

            <p className="text-gray-600 leading-7 max-w-2xl mx-auto">
              If you have any questions regarding this Privacy Policy, feel free
              to contact our support team anytime.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
