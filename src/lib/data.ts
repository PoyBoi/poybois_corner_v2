export const personalInfo = {
  name: "Parv Sharma",
  devName: "PoyBoi",
  title: "AI/ML Engineer & Full-Stack Developer",
  tagline: "Building intelligent systems that push boundaries.",
  bio: "I'm an AI/ML engineer passionate about building intelligent, accessible, and impactful systems. From NLP-driven mental health tools to computer vision pipelines and generative AI, I craft solutions that blend cutting-edge research with real-world utility.",
  email: "parvsharma0104@gmail.com",
  github: "https://github.com/PoyBoi",
  linkedin: "https://www.linkedin.com/in/parv--sharma/",
  twitter: "https://x.com/poyboi_",
  location: "India",
};

export const projects = [
  {
    id: 1,
    title: "MindEase",
    subtitle: "AI Mental Health Counselor",
    description:
      "An AI-powered mental health assistant that leverages NLP and deep learning to provide accessible mental health support. Uses indirect questioning, sentiment analysis, and emotion detection to help diagnose conditions like depression — anonymously and accessibly.",
    longDescription:
      "MindEase is a sophisticated mental health diagnostic system that uses natural language processing and recurrent neural networks to engage users through conversational AI. It integrates OpenAI GPT for nuanced dialogue, performs keyword extraction, and uses sentiment analysis to surface mental health patterns — all while maintaining user anonymity.",
    tech: ["Python", "NLP", "OpenAI GPT", "RNN", "Deep Learning", "Chatbot"],
    github: "https://github.com/PoyBoi/MindEase",
    stars: 40,
    color: "#00f5ff",
    gradient: "from-cyan-500/20 to-blue-600/20",
    accent: "#00f5ff",
    icon: "🧠",
  },
  {
    id: 2,
    title: "StableDiffusionHelper",
    subtitle: "Advanced AI Image Processing Suite",
    description:
      "A feature-rich GUI tool for automated image selection, cropping, and standardization — purpose-built for Stable Diffusion training workflows. Supports batch processing, face detection (realistic & anime), background removal, and caption editing.",
    longDescription:
      "Combines dlib, OpenCV, and Gradio into a powerful all-in-one image pipeline. Automatic face detection with GPU-accelerated ONNX models, smart cropping (square & rectangular), background removal with remBG, and detailed logging for failed processes. Designed for effortless Stable Diffusion dataset preparation.",
    tech: ["Python", "Gradio", "OpenCV", "dlib", "ONNX", "Stable Diffusion"],
    github: "https://github.com/PoyBoi/StableDiffusionHelper",
    stars: 34,
    color: "#bf00ff",
    gradient: "from-purple-500/20 to-fuchsia-600/20",
    accent: "#bf00ff",
    icon: "🎨",
  },
  {
    id: 3,
    title: "SBUH_1285",
    subtitle: "AI Legal Documentation Assistant",
    description:
      "An intelligent legal documentation assistant powered by AI, designed to help users navigate and generate complex legal documents. Simplifies legal workflows through natural language interaction and automated document structuring.",
    longDescription:
      "Leverages large language models to interpret legal queries, extract relevant clauses, and generate structured documentation. Built to democratize access to legal information and reduce barriers for individuals navigating legal processes.",
    tech: ["Python", "LLM", "NLP", "Document AI", "Full-Stack"],
    github: "https://github.com/PoyBoi/SBUH_1285",
    stars: 0,
    color: "#ff6b35",
    gradient: "from-orange-500/20 to-red-600/20",
    accent: "#ff6b35",
    icon: "⚖️",
  },
  {
    id: 4,
    title: "BW2RGB",
    subtitle: "AI Historical Image Restoration",
    description:
      "Revive historical black-and-white images with AI-powered colorization and enhancement. Uses GANs and OpenCV to convert B&W images and video streams to vibrant color while denoising and preserving fine details.",
    longDescription:
      "A deep learning pipeline that applies generative adversarial networks to intelligently infer and apply color to grayscale imagery. Supports both static images and live video streams, with a denoising layer that enhances output clarity and historical authenticity.",
    tech: ["Python", "GANs", "OpenCV", "Jupyter", "Deep Learning", "Computer Vision"],
    github: "https://github.com/PoyBoi/BW2RGB",
    stars: 0,
    color: "#39ff14",
    gradient: "from-green-500/20 to-emerald-600/20",
    accent: "#39ff14",
    icon: "🎬",
  },
];

export const skills = [
  {
    category: "AI / Machine Learning",
    icon: "🤖",
    color: "#00f5ff",
    items: [
      { name: "Deep Learning", level: 90 },
      { name: "Natural Language Processing", level: 88 },
      { name: "Computer Vision", level: 85 },
      { name: "Generative AI", level: 87 },
      { name: "Reinforcement Learning", level: 72 },
      { name: "Model Fine-tuning", level: 84 },
    ],
  },
  {
    category: "Languages & Frameworks",
    icon: "💻",
    color: "#bf00ff",
    items: [
      { name: "Python", level: 95 },
      { name: "TypeScript / JavaScript", level: 80 },
      { name: "PyTorch", level: 85 },
      { name: "TensorFlow / Keras", level: 82 },
      { name: "Next.js / React", level: 78 },
      { name: "Jupyter Notebooks", level: 92 },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "🛠️",
    color: "#ff6b35",
    items: [
      { name: "OpenCV", level: 88 },
      { name: "Stable Diffusion", level: 90 },
      { name: "OpenAI API", level: 86 },
      { name: "Gradio", level: 85 },
      { name: "Git & GitHub", level: 90 },
      { name: "Vercel / Cloud Deploy", level: 78 },
    ],
  },
  {
    category: "Specializations",
    icon: "⚡",
    color: "#39ff14",
    items: [
      { name: "LLM Integration", level: 87 },
      { name: "Image Processing", level: 90 },
      { name: "Chatbot Development", level: 84 },
      { name: "Data Pipelines", level: 82 },
      { name: "GPU Optimization", level: 78 },
      { name: "API Design", level: 80 },
    ],
  },
];

export const experience = [
  {
    title: "AI/ML Engineer",
    company: "Freelance / Independent",
    period: "2023 – Present",
    description:
      "Building AI-powered tools and applications spanning NLP, computer vision, and generative AI. Developed open-source projects with 70+ collective GitHub stars.",
    tech: ["Python", "PyTorch", "OpenAI", "Stable Diffusion"],
  },
  {
    title: "ML Research & Development",
    company: "Academic & Personal Projects",
    period: "2022 – 2023",
    description:
      "Deep dived into deep learning architectures, GANs, and NLP models. Built practical applications bridging research and real-world utility.",
    tech: ["TensorFlow", "Keras", "OpenCV", "NLP"],
  },
];
