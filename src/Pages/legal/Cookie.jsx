// CookiePolicy.jsx

const CookiePolicy = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold mb-3">
            Legal
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">Cookie Policy</h1>

          <p className="text-gray-600 leading-7 max-w-3xl mx-auto">
            This Cookie Policy explains how we use cookies and similar
            technologies to improve website functionality and user experience.
          </p>

          <p className="text-sm text-gray-500 mt-4">Last Updated: May 2026</p>
        </div>

        <div className="space-y-8">
          <section className="border border-gray-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">What Are Cookies?</h2>

            <p className="text-gray-600 leading-7">
              Cookies are small text files stored on your device that help us
              maintain secure sessions, remember preferences, and improve
              overall platform performance.
            </p>
          </section>

          <section className="border border-gray-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">How We Use Cookies</h2>

            <ul className="list-disc pl-5 space-y-3 text-gray-600 leading-7">
              <li>To keep users securely logged in</li>
              <li>To remember user preferences and settings</li>
              <li>To improve website performance and analytics</li>
              <li>To enhance security and authentication systems</li>
              <li>To provide a smoother browsing experience</li>
            </ul>
          </section>

          <section className="border border-gray-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Managing Cookies</h2>

            <p className="text-gray-600 leading-7">
              Most browsers allow users to manage or disable cookies through
              browser settings. Disabling cookies may impact certain platform
              features and functionality.
            </p>
          </section>

          <section className="bg-gray-100 rounded-3xl p-8 text-center">
            <h2 className="text-2xl font-semibold mb-3">Need Assistance?</h2>

            <p className="text-gray-600 leading-7 max-w-2xl mx-auto">
              If you have any questions regarding our Cookie Policy or data
              usage practices, feel free to contact our support team.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;
