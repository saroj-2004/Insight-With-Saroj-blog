const POSTS = [
  {
    id: 1,
    title: "The Rise of Generative AI in 2024",
    category: "Artificial Intelligence",
    date: "2026-01-05",
    excerpt: "Explore how Large Language Models are transforming software development workflows and creative industries alike.",
    content: [
      "Over the past few years, generative AI models have moved from academic curiosities to production-grade tools. Advances in model architectures and training techniques have enabled systems to produce coherent text, images, and even code at scale.",
      "For software teams, these models offer new ways to accelerate development: generating boilerplate, suggesting API usage, and assisting with documentation. When used properly, they can reduce repetitive work and let engineers focus on higher-value design tasks.",
      "Creative industries are also being reshaped. Designers and content creators use generative models to explore concepts faster, produce rough drafts, and iterate on ideas that would previously require larger teams and budgets.",
      "However, integrating generative AI responsibly requires guardrails: prompt engineering, human review, and clear provenance for generated outputs. Privacy, bias, and intellectual property remain active areas of concern that teams must address.",
      "Looking ahead, we expect toolchains that tightly integrate small, fast models alongside larger foundation models — combining accuracy, latency, and cost efficiency to make generative AI a productive, everyday assistant."
    ]
  },
  {
    id: 2,
    title: "CSS Grid vs Flexbox: When to Use Which?",
    category: "Web Development",
    date: "2026-01-03",
    excerpt: "A comprehensive guide to modern CSS layout techniques. Learn how to build responsive interfaces efficiently.",
    content: [
      "CSS Grid and Flexbox both solve layout problems on the web, but they excel at different tasks. Flexbox is ideal for one-dimensional layouts — arranging items in a row or column with flexible sizing and alignment.",
      "Grid shines for two-dimensional layouts, allowing you to position items in rows and columns and create complex, magazine-style layouts without extra markup. Grid makes it easy to create asymmetrical designs and control spacing at both row and column levels.",
      "In practice, many designs use both: Grid for the overall page structure (header, main, sidebar, footer) and Flexbox for components inside those regions (nav bars, toolbars, card rows). Understanding each tool's strengths makes it easier to choose the simplest solution.",
      "When building responsive interfaces, use Grid's auto-placement and named areas for large breakpoints, and switch to Flexbox for stacked, linear arrangements on smaller screens. Modern CSS also offers features like subgrid and intrinsic sizing, which continue to expand what you can do without JavaScript."
    ]
  },
  {
    id: 3,
    title: "The Future of Edge Computing",
    category: "Technology",
    date: "2026-01-01",
    excerpt: "Why moving processing power closer to data sources is critical for the next generation of IoT devices.",
    content: [
      "Edge computing pushes compute and storage closer to where data is generated — on devices, gateways, or local servers — instead of sending everything to centralized clouds. This reduces latency, saves bandwidth, and enables real-time decision making.",
      "For IoT applications such as autonomous vehicles, industrial automation, and smart cities, edge processing is essential. These systems require predictable response times and often need to operate even when network connectivity is limited or intermittent.",
      "Architectures for edge systems emphasize lightweight containers, model quantization for efficient inference, and secure device management. Orchestration platforms are adapting to handle fleets of distributed nodes with varying capabilities.",
      "Security and privacy are also improved by keeping sensitive data on-premises when appropriate. That said, designing for the edge adds complexity: remote updates, monitoring, and heterogeneous hardware must be managed carefully.",
      "Ultimately, the future will likely be hybrid: a continuum of cloud-to-edge deployments where workloads move dynamically based on cost, latency, and privacy requirements."
    ]
  },
  {
    id: 4,
    title: "Understanding Neural Networks",
    category: "Deep Learning",
    date: "2025-12-28",
    excerpt: "A beginner-friendly introduction to the architecture behind modern deep learning systems.",
    content: [
      "Neural networks are computational models inspired by the brain's structure. They are composed of layers of interconnected nodes (neurons) that transform input data through learned weights and nonlinear activations.",
      "At a high level, training a neural network means adjusting its weights so the model's predictions match expected outputs. This process relies on backpropagation to compute gradients and an optimizer (like SGD or Adam) to update weights.",
      "Different network architectures suit different data: convolutional networks (CNNs) excel at images, recurrent or transformer-based models do well with sequences and language, and graph neural networks operate on structured graph data.",
      "Practical considerations include choosing the right architecture, preventing overfitting with regularization and data augmentation, and monitoring metrics such as validation loss and accuracy. Efficient training and deployment also depend on hardware choices and model compression techniques.",
      "For learners, building simple networks from scratch using a framework (TensorFlow, PyTorch, or JAX) is an excellent way to understand the mechanics before moving to larger pre-trained models."
    ]
  }
];

function $(sel, root = document) { return root.querySelector(sel); }

function formatDate(d) { return new Date(d).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'}); }

function renderIndex() {
  const postsEl = $("#posts");
  const featuredEl = $("#featured");
  if (!postsEl) return;

  // first three posts as cards
  const cards = POSTS.slice(0,3).map(p=>{
    return `
      <article class="article-card">
        <div class="card-top"></div>
        <div class="card-body">
          <div class="pill">${escapeHtml(p.category)}</div>
          <h3>${escapeHtml(p.title)}</h3>
          <div class="meta">${escapeHtml(formatDate(p.date))}</div>
          <p class="muted">${escapeHtml(p.excerpt)}</p>
          <a class="read-link" href="post.html?id=${p.id}">Read Article →</a>
        </div>
      </article>
    `;
  }).join('');
  postsEl.innerHTML = cards;

  // featured post is last
  const featured = POSTS[POSTS.length-1];
  if (featuredEl && featured) {
    featuredEl.innerHTML = `
      <article class="featured">
        <div class="featured-media"></div>
        <div class="featured-body">
          <div class="pill">${escapeHtml(featured.category)}</div>
          <h3>${escapeHtml(featured.title)}</h3>
          <div class="meta">${escapeHtml(formatDate(featured.date))}</div>
          <p class="muted">${escapeHtml(featured.excerpt)}</p>
          <a class="read-link" href="post.html?id=${featured.id}">Read Article →</a>
        </div>
      </article>
    `;
  }
}

function getId() {
  const params = new URLSearchParams(location.search);
  return Number(params.get('id')) || null;
}

function renderPost() {
  const id = getId();
  if (!id) return;
  const post = POSTS.find(p=>p.id === id);
  if (!post) return;
  const title = $("#postTitle");
  const meta = $("#postMeta");
  const body = $("#postBody");
  if (title) title.textContent = post.title;
  if (meta) meta.textContent = `By ${post.author} · ${formatDate(post.date)}`;
  if (body) body.innerHTML = post.content.map(p=>`<p>${escapeHtml(p)}</p>`).join('');

  // reading progress
  const prog = $("#readingProgress");
  if (prog) {
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight>0?Math.min(100,(scrollTop/docHeight)*100):0;
      prog.style.width = pct + '%';
    };
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }
}

function escapeHtml(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');}

document.addEventListener('DOMContentLoaded', ()=>{
  renderIndex();
  renderPost();
});
