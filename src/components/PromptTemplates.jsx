const templates = [
  {
    title: "📝 Blog Post",
    prompt: "Write a detailed blog post about..."
  },
  {
    title: "📧 Email",
    prompt: "Write a professional email to..."
  },
  {
    title: "📱 Instagram Caption",
    prompt: "Write an engaging Instagram caption for..."
  },
  {
    title: "💼 LinkedIn Post",
    prompt: "Write a professional LinkedIn post about..."
  },
  {
    title: "▶️ YouTube Script",
    prompt: "Write a YouTube script about..."
  },
  {
    title: "💻 Code Generator",
    prompt: "Generate clean code for..."
  },
  {
    title: "🎨 Image Prompt",
    prompt: "Create a realistic AI image prompt for..."
  },
  {
    title: "🎬 Video Prompt",
    prompt: "Create a cinematic AI video prompt for..."
  }
];

function PromptTemplates({ onSelect }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-10">

      <h2 className="text-2xl font-bold mb-6">
        Prompt Templates
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">

        {templates.map((item, index) => (
          <button
            key={index}
            onClick={() => onSelect(item.prompt)}
            className="border rounded-xl p-5 hover:bg-blue-600 hover:text-white transition"
          >
            {item.title}
          </button>
        ))}

      </div>

    </div>
  );
}

export default PromptTemplates;