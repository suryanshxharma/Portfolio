// Shared by the static generator and the browser router.
(function (global) {
  const data = global.PORTFOLIO_DATA;
  const pages = {};
  const sections = {
    '/': ['AI/ML Engineer | Applied AI Research & Autonomous Systems', 'Explore Suryansh Sharma’s projects in deep learning, reinforcement learning, game testing and freelance software engineering.'],
    '/about': ['About Suryansh Sharma', 'Engineering, esports, creative work and automation for founders and creators.'],
    '/experience': ['Engineering experience', 'Freelance software development, booking tools and AI automation for small businesses.'],
    '/projects': ['Engineering projects', 'Browse AI and software engineering case studies, interactive demos and recorded project evidence.'],
    '/research': ['Applied AI studies', 'Explore independent studies in reward design, uncertainty estimation and autonomous game testing.'],
    '/skills': ['Technical skills', 'See which projects use PyTorch, FastAPI, computer vision and reinforcement learning.'],
    '/achievements': ['Open source and certifications', 'Browse merged pull requests in ClickHouse, ML4SCI and Pyrite, and résumé-listed Infosys certifications.'],
    '/blog': ['Engineering notes', 'Read notes on reward shaping, time-series evaluation, agent design and model interpretation.'],
    '/contact': ['Contact Suryansh Sharma', 'Discuss engineering roles, applied AI collaborations and freelance projects with Suryansh Sharma.'],
    '/terminal': ['Portfolio terminal', 'Explore projects and engineering experience with an interactive command interface.'],
    '/arcade': ['Interactive arcade portfolio', 'Explore project missions, the six-star reputation meter and original radio stations.']
  };
  function add(path, title, summary, type = 'WebPage', repo = null) {
    pages[path] = {
      title: path === '/' ? 'Suryansh Sharma | ' + title : title + ' | Suryansh Sharma',
      description: summary, type, repo,
      image: path === '/arcade' ? 'arcade' : path.startsWith('/projects') ? 'projects' :
        path.startsWith('/research') ? 'research' : 'professional'
    };
  }
  for (const [path, values] of Object.entries(sections)) add(path, ...values);
  for (const p of data.projects) add('/projects/' + p.slug, p.shortTitle, p.problemStatement, 'TechArticle', p.githubUrl);
  for (const s of data.research.studies) add('/research/' + s.slug, s.title, 'Independent study. ' + s.abstract, 'TechArticle', s.codeUrl);
  for (const a of data.articles) add('/blog/' + a.slug, a.title, a.summary, 'TechArticle');
  global.PORTFOLIO_PAGES = pages;
})(window);
