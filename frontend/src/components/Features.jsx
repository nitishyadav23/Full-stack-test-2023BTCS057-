import React from 'react'

const Features = () => {
  return (
    <div>
        <div className=" py-16 px-6 md:px-20 text-black">
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text">
    Why Choose US?
  </h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
    <div className="shadow-md rounded-xl p-6 shadow-lg hover:scale-105 transition-transform">
      <div className="text-green-400 text-3xl mb-4">
        📊
      </div>
      <h3 className="text-xl font-semibold mb-2">Real-time Analytics</h3>
      <p className="text-gray-400">
        Monitor  performance, attendance, and more with interactive session.
      </p>
    </div>

    <div className="shadow-md rounded-xl p-6 shadow-lg hover:scale-105 transition-transform">
      <div className="text-blue-400 text-3xl mb-4">
        🧩
      </div>
      <h3 className="text-xl font-semibold mb-2">Easy Integration</h3>
      <p className="text-gray-400">
        From classroom to boardroom, Our batches bridges the gap—syncing with enterprise tools like payroll, calendars, and HR systems to simulate real corporate environments.
      </p>
    </div>

    <div className="shadow-md rounded-xl p-6 shadow-lg hover:scale-105 transition-transform">
      <div className="text-pink-400 text-3xl mb-4">
        🔒
      </div>
      <h3 className="text-xl font-semibold mb-2">Secure & Reliable</h3>
      <p className="text-gray-400">
        Our batches placement portal is fortified with enterprise-level security, safeguarding student profiles, recruiter data, and onboarding documents.
      </p>
    </div>
  </div>
</div>
    </div>
  )
}

export default Features