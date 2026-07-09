function Footer() {
  return (
    <footer
      id="contact"
      className="bg-slate-900 text-white mt-24"
    >
      <div className="max-w-7xl mx-auto px-8 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h2 className="text-3xl font-bold">
              🚀 PromptWise
            </h2>

            <p className="mt-4 text-gray-400">
              Optimize prompts for ChatGPT, Gemini,
              Claude and other AI models.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-4">
              Product
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>Prompt Optimizer</li>
              <li>AI Models</li>
              <li>Dashboard</li>
              <li>Pricing</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-4">
              Company
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>About</li>
              <li>Privacy Policy</li>
              <li>Terms</li>
              <li>Contact</li>
            </ul>
          </div>

        </div>

        <hr className="my-8 border-slate-700" />

        <p className="text-center text-gray-400">
          © 2026 PromptWise. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;