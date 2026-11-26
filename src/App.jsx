import { useEffect } from 'react';
import { initPortfolio } from './portfolio.js';
import './styles.css';

const originalPortfolioMarkup = `
<nav aria-label="Primary"><div class="wrap">
  <a href="#home" class="logo">Deepak M</a>
  <div class="links" id="links">
    <a href="#home">Home</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#education">Education</a><a href="#contact">Contact</a>
  </div>
  <a class="btn nr" data-res="download" href="#">Resume</a>
  <button class="btn icon" id="theme" aria-label="Toggle light and dark theme"><svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>
  <button class="btn icon" id="menu" aria-label="Open menu" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
</div></nav>

<main>
<section id="home"><div class="wrap hero">
  <div>
    <span class="pill"><span class="dot"></span>Open to opportunities</span>
    <h1>Hello, I’m Deepak M.<br><span class="grad">Building intelligent solutions through AI, machine learning and software development.</span></h1>
    <div class="roles" id="roles" aria-live="off"></div>
    <p class="d">I enjoy transforming ideas and data into practical AI-powered solutions. I work with Python, Machine Learning, data analysis, and emerging AI technologies to develop real-world applications. I’m passionate about learning, experimenting, and building solutions that make a meaningful impact.</p>
    <div class="row">
      <a class="btn pri" href="#projects">Explore my projects</a>
      <a class="btn" data-res="download" href="#">Download resume</a>
      <a class="btn icon" data-link="github" aria-label="GitHub" href="#"><svg viewBox="0 0 24 24"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg></a>
      <a class="btn icon" data-link="linkedin" aria-label="LinkedIn" href="#"><svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg></a>
      <a class="btn icon" data-link="email" aria-label="Email" href="#"><svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg></a>
    </div>
  </div>
  <div class="viz" aria-hidden="true"><canvas id="net"></canvas></div>
</div></section>

<section id="about"><div class="wrap">
  <div class="sh rv"><h2>About me</h2><p>Passionate about building intelligent technology.</p></div>
  <div class="about rv">
    <div>
      <p>I am a BCA graduate with a strong interest in Artificial Intelligence, Machine Learning, and software development. I enjoy working with data, developing predictive models, and building applications that solve practical problems.</p>
      <p>Through academic work, personal projects, and internship experience, I have developed hands-on knowledge of Python, Java, machine learning frameworks, data analytics, and full-stack development.</p>
      <p>I am continuously improving my technical skills and exploring new technologies to build meaningful and scalable solutions.</p>
    </div>
    <div class="hl" id="hl"></div>
  </div>
</div></section>

<section id="skills"><div class="wrap">
  <div class="sh rv"><h2>My technical arsenal</h2><p>Tools I use across data, machine learning, generative AI and web development.</p></div>
  <div class="grid3 rv" id="skillgrid"></div>
</div></section>

<section id="experience"><div class="wrap">
  <div class="sh rv"><h2>Professional experience</h2></div>
  <div class="tl rv"><div class="card">
    <h3 style="font-size:1.3rem;margin-bottom:0">Machine Learning Intern</h3>
    <div class="meta">Gradtwin · June 2026 – August 2026</div>
    <ol>
      <li>Built a sales prediction model using regression algorithms to forecast future sales from historical datasets.</li>
      <li>Performed data cleaning, preprocessing, and transformation using Python, Pandas, and NumPy.</li>
      <li>Conducted exploratory data analysis using Matplotlib and Seaborn to identify sales trends and patterns.</li>
      <li>Improved model performance through feature engineering, hyperparameter tuning, and evaluation using MAE, MSE, RMSE, and R² Score.</li>
    </ol>
    <div class="tags"><span class="tag">Python</span><span class="tag">Pandas</span><span class="tag">NumPy</span><span class="tag">Matplotlib</span><span class="tag">Seaborn</span><span class="tag">Regression</span></div>
  </div></div>
</div></section>

<section id="projects"><div class="wrap">
  <div class="sh rv"><h2>Projects that showcase my skills</h2><p>Practical applications built using AI, machine learning, and modern software technologies.</p></div>
  <div class="filters" id="filters" role="group" aria-label="Filter projects"></div>
  <div class="pgrid" id="pgrid"></div>
</div></section>

<section id="deployed"><div class="wrap">
  <div class="sh rv"><h2>Deployed projects</h2><p>Live applications you can open and try right now.</p></div>
  <div class="grid3 rv">
    <div class="card"><h3>TrainYourMind</h3><p style="color:var(--mu);margin-bottom:16px">Railway exam preparation platform for RRB NTPC, Group D, ALP and more.</p><div class="tags" style="margin-bottom:20px"><span class="tag">Full-stack development</span><span class="tag">User authentication</span><span class="tag">Vercel</span></div><div class="row"><a class="btn pri" href="https://trainyourmind.vercel.app/" target="_blank" rel="noopener">Open live site</a><a class="btn" href="https://github.com/Deepak-5851/trainyourmind" target="_blank" rel="noopener">GitHub</a></div></div>
    <div class="card"><h3>CSV Analytics Assistant</h3><p style="color:var(--mu);margin-bottom:16px">Upload a CSV and ask questions in natural language, powered by RAG and an LLM.</p><div class="tags" style="margin-bottom:20px"><span class="tag">Python</span><span class="tag">React.js</span><span class="tag">FastAPI</span><span class="tag">RAG</span><span class="tag">FAISS</span><span class="tag">Vercel</span></div><div class="row"><a class="btn pri" href="https://csv-analytics-assistant-ai-powered.vercel.app/" target="_blank" rel="noopener">Open live site</a><a class="btn" href="https://github.com/Deepak-5851/CSV-Analytics-Assistant-AI-Powered-Data-Analysis-Tool" target="_blank" rel="noopener">GitHub</a></div></div>
  </div>
</div></section>

<section id="education"><div class="wrap">
  <div class="sh rv"><h2>Education</h2></div>
  <div class="card edu rv">
    <h3 style="font-size:1.25rem;margin-bottom:6px">Bachelor of Computer Applications (BCA)</h3>
    <div class="meta" style="margin-bottom:12px"><span id="college"></span> · <span id="grad"></span></div><p style="color:var(--mu)">CGPA: 6.7 / 10 (67%)</p><p style="color:var(--mu);margin-top:14px"><strong style="color:var(--tx)">Higher Secondary Certificate (HSC)</strong><br>Town Higher Secondary School, Kumbakonam · June 2022 – May 2023 · 71%</p><p style="color:var(--mu);margin-top:14px"><strong style="color:var(--tx)">Certification</strong><br>Python Programming Course: Beginner to Advanced, GUVI (HCL) · Oct 2025</p>
  </div>
</div></section>

<section id="code"><div class="wrap">
  <div class="sh rv"><h2>Code. Build. Learn. Repeat.</h2><p>Every project above lives in a repository. Browse the code on GitHub.</p></div>
  <div class="card rv" style="display:flex;flex-wrap:wrap;gap:20px;justify-content:space-between;align-items:center">
    <div class="tags"><span class="tag">Python</span><span class="tag">Java</span><span class="tag">React.js</span><span class="tag">FastAPI</span><span class="tag">Scikit-learn</span><span class="tag">Streamlit</span></div>
    <a class="btn pri" data-link="github" href="#">View GitHub profile</a>
  </div>
</div></section>

<section id="resume"><div class="wrap">
  <div class="card cta rv">
    <h2>Want to know more about my journey?</h2>
    <p>Explore my resume to discover my technical skills, projects, internship experience, and educational background.</p>
    <div class="row"><a class="btn pri" data-res="download" href="#">Download resume</a><a class="btn" data-res="view" href="#" target="_blank" rel="noopener">View resume</a></div>
    <p class="note" id="resnote"></p>
  </div>
</div></section>

<section id="contact"><div class="wrap">
  <div class="cgrid">
    <div class="rv">
      <div class="sh"><h2>Let’s build something amazing together.</h2><p>I’m always interested in connecting with people, exploring opportunities, and collaborating on innovative technology projects.</p></div>
      <div class="cinfo">
        <div><span>Email</span><span><a id="cemail" class="ph" href="#"></a> <button type="button" class="btn" id="cpy" style="padding:4px 14px;min-height:32px;margin-left:8px;font-size:.85rem">Copy</button></span></div>
        <div><span>GitHub</span><a id="cgh" class="ph" href="#"></a></div>
        <div><span>LinkedIn</span><a id="cli" class="ph" href="#"></a></div>
        <div><span>Location</span><span>Kumbakonam, Tamil Nadu, India</span></div>
      </div>
    </div>
    <form class="card rv" id="form" novalidate>
      <label>Full name<input name="name" autocomplete="name" required><span class="err"></span></label>
      <label>Email address<input name="email" type="email" autocomplete="email" required><span class="err"></span></label>
      <label>Subject<input name="subject" required><span class="err"></span></label>
      <label>Message<textarea name="message" required></textarea><span class="err"></span></label>
      <input class="hp" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="btn pri" type="submit">Send message</button>
      <div id="status" role="status"></div>
    </form>
  </div>
</div></section>
</main>

<footer><div class="wrap">
  <div><strong style="font-family:Manrope">Deepak M</strong> · AI/ML Engineer Portfolio<br>Designed and built with passion by Deepak M. © <span id="yr"></span></div>
  <nav aria-label="Footer"><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a><a data-link="github" href="#">GitHub</a><a data-link="linkedin" href="#">LinkedIn</a><a data-link="email" href="#">Email</a></nav>
</div></footer>
<div id="rm" role="dialog" aria-label="Resume" style="display:none;position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.8);padding:calc(16px + env(safe-area-inset-top,0px)) 16px calc(16px + env(safe-area-inset-bottom,0px))"><div style="max-width:900px;height:100%;margin:0 auto;display:flex;flex-direction:column;gap:10px"><div class="row" style="justify-content:flex-end"><button class="btn" id="rdl">Download</button><button class="btn pri" id="rcl">Close</button></div><iframe id="rf" title="Deepak M resume" style="flex:1;width:100%;border:0;border-radius:12px;background:#fff"></iframe></div></div>
<a href="#home" id="top" class="btn icon pri" aria-label="Back to top"><svg viewBox="0 0 24 24"><path d="m5 15 7-7 7 7"/></svg></a>

`;

export default function App() {
  useEffect(() => {
    initPortfolio();
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: originalPortfolioMarkup }} />;
}
