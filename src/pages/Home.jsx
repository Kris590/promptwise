import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-100">
      <Navbar />
      <Hero />

      {/* Statistics */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose PromptWise?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <h3 className="text-5xl font-bold text-blue-600">95%</h3>
            <p className="mt-4 text-gray-600">
              Better AI Responses
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <h3 className="text-5xl font-bold text-green-600">60%</h3>
            <p className="mt-4 text-gray-600">
              Average Token Savings
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <h3 className="text-5xl font-bold text-purple-600">10x</h3>
            <p className="mt-4 text-gray-600">
              Faster Prompt Writing
            </p>
          </div>

        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-20">

        <h2 className="text-4xl font-bold text-center mb-12">
          Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-5xl">✨</div>
            <h3 className="text-2xl font-bold mt-5">
              Prompt Optimizer
            </h3>
            <p className="text-gray-600 mt-4">
              Improve prompts while keeping the same meaning.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-5xl">💰</div>
            <h3 className="text-2xl font-bold mt-5">
              Save AI Cost
            </h3>
            <p className="text-gray-600 mt-4">
              Reduce unnecessary tokens and lower API costs.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-5xl">⚡</div>
            <h3 className="text-2xl font-bold mt-5">
              Lightning Fast
            </h3>
            <p className="text-gray-600 mt-4">
              Get optimized prompts in just a few seconds.
            </p>
          </div>

        </div>

      </section>

      <Footer />
    </div>
  );
}

export default Home;