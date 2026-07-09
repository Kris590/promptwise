function Pricing() {
  return (
    <div className="min-h-screen bg-gray-100 py-20">

      <h1 className="text-5xl font-bold text-center">
        Pricing
      </h1>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 mt-16">

        <div className="bg-white rounded-2xl shadow-xl p-8">

          <h2 className="text-3xl font-bold">
            Free
          </h2>

          <h3 className="text-5xl mt-6 font-bold">
            ₹0
          </h3>

          <ul className="mt-8 space-y-4">
            <li>✅ 50 Optimizations / day</li>
            <li>✅ Prompt Optimizer</li>
            <li>✅ Copy Prompt</li>
          </ul>

        </div>

        <div className="bg-blue-600 text-white rounded-2xl shadow-xl p-8">

          <h2 className="text-3xl font-bold">
            Pro
          </h2>

          <h3 className="text-5xl mt-6 font-bold">
            ₹299/mo
          </h3>

          <ul className="mt-8 space-y-4">
            <li>✅ Unlimited Optimizations</li>
            <li>✅ Prompt History</li>
            <li>✅ AI Model Selection</li>
            <li>✅ Priority Speed</li>
          </ul>

        </div>

      </div>

    </div>
  );
}

export default Pricing;