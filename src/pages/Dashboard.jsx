function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-blue-600">24</h2>
          <p className="mt-2">Prompts Optimized</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-green-600">1,540</h2>
          <p className="mt-2">Words Saved</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-purple-600">91%</h2>
          <p className="mt-2">Average Prompt Score</p>
        </div>

      </div>

      <div className="bg-white rounded-2xl shadow-lg mt-10 p-8">

        <h2 className="text-2xl font-bold mb-5">
          Recent Prompts
        </h2>

        <div className="border rounded-xl p-5 mb-4">
          Write a blog about AI...
        </div>

        <div className="border rounded-xl p-5 mb-4">
          Create YouTube script...
        </div>

        <div className="border rounded-xl p-5">
          Generate product description...
        </div>

      </div>

    </div>
  );
}

export default Dashboard;