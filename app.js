window.onload = function () {
  const tools = [
    {
      name: "ChatGPT",
      category: "Coding",
      description: "AI chatbot for answering questions, coding help, and more.",
      link: "https://chat.openai.com",
      price: "Free & Paid"
    },
    {
      name: "Runway ML",
      category: "Video Editing",
      description: "AI tool for video editing and generation.",
      link: "https://runwayml.com",
      price: "Paid"
    },
    {
      name: "Krisp",
      category: "Productivity",
      description: "AI tool for removing background noise in calls.",
      link: "https://krisp.ai",
      price: "Free & Paid"
    },
  {
    name: "DALL·E 3",
    category: "Image Generation",
    description: "AI for generating images from text prompts.",
    price: "Free & Paid",
    link: "https://openai.com/dall-e"
  },
  {
    name: "Copy.ai",
    category: "Writing",
    description: "AI writing assistant for blogs, emails, ads.",
    price: "Free & Paid",
    link: "https://www.copy.ai"
  },
  {
    name: "Jasper AI",
    category: "Writing",
    description: "AI copywriting tool for marketers and teams.",
    price: "Paid",
    link: "https://www.jasper.ai"
  },
  {
    name: "Grammarly",
    category: "Writing",
    description: "AI grammar and writing assistant.",
    price: "Free & Paid",
    link: "https://www.grammarly.com"
  },
  {
    name: "Synthesia",
    category: "Video",
    description: "Create AI videos with avatars by typing text.",
    price: "Paid",
    link: "https://www.synthesia.io"
  },
  {
    name: "Pictory",
    category: "Video Editing",
    description: "Turn long videos into short AI-edited clips.",
    price: "Free & Paid",
    link: "https://pictory.ai"
  },
  {
    name: "Soundraw",
    category: "Music",
    description: "AI music generator for creators.",
    price: "Paid",
    link: "https://soundraw.io"
  },
  {
    name: "Notion AI",
    category: "Productivity",
    description: "Smart writing & organizing assistant for Notion.",
    price: "Free & Paid",
    link: "https://www.notion.so/product/ai"
  },
  {
    name: "Replika",
    category: "Companion",
    description: "AI chatbot designed for emotional support.",
    price: "Free & Paid",
    link: "https://replika.ai"
  },
  {
    name: "Murf AI",
    category: "Voice",
    description: "Convert text to realistic AI voices.",
    price: "Free & Paid",
    link: "https://murf.ai"
  },
  {
    name: "Descript",
    category: "Video Editing",
    description: "AI for editing podcasts & videos like documents.",
    price: "Free & Paid",
    link: "https://www.descript.com"
  },
  {
    name: "Midjourney",
    category: "Image Generation",
    description: "AI art generation tool via Discord.",
    price: "Paid",
    link: "https://www.midjourney.com"
  },
  {
    name: "Leonardo AI",
    category: "Image Generation",
    description: "AI design tool for game assets and illustrations.",
    price: "Free & Paid",
    link: "https://leonardo.ai"
  },
  {
    name: "Durable",
    category: "Business",
    description: "Create a website for your business in 30 seconds using AI.",
    price: "Free & Paid",
    link: "https://durable.co"
  },
  {
    name: "Perplexity AI",
    category: "Research",
    description: "AI search engine for instant, cited answers.",
    price: "Free",
    link: "https://www.perplexity.ai"
  },
  {
    name: "Tome",
    category: "Presentation",
    description: "Create presentations using AI-generated content.",
    price: "Free & Paid",
    link: "https://tome.app"
  },
  {
    name: "Wisdolia",
    category: "Study",
    description: "Generate flashcards from any article or video.",
    price: "Free",
    link: "https://www.wisdolia.com"
  }
  ];

  function displayTools(filteredTools) {
    const container = document.getElementById('tools-container');
    container.innerHTML = '';
    filteredTools.forEach(tool => {
      const div = document.createElement('div');
      div.className = 'tool-card';
      div.innerHTML = `
        <h3>${tool.name}</h3>
        <p><strong>Category:</strong> ${tool.category}</p>
        <p>${tool.description}</p>
        <p><strong>Price:</strong> ${tool.price}</p>
        <a href="${tool.link}" target="_blank">Visit Tool</a>
      `;
      container.appendChild(div);
    });
  }

  displayTools(tools);

  document.getElementById('search').addEventListener('input', () => {
    const query = document.getElementById('search').value.toLowerCase();
    const filtered = tools.filter(tool =>
      tool.name.toLowerCase().includes(query) ||
      tool.category.toLowerCase().includes(query)
    );
    displayTools(filtered);
  });
};