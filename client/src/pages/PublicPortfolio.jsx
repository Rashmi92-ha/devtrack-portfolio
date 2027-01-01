import { useEffect, useState } from "react";
import {
  ArrowRight,
  GitBranch,
  Mail,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import { getCodingActivity } from "../services/codingActivity.service";
import { getCombinedCodingActivity } from "../utils/codingActivity.utils";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import { sendContactMessage } from "../services/contact.service";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Coding Activity", href: "#coding-activity" },
  { label: "Contact", href: "#contact" },
];

function PublicPortfolio() {
  const [codingActivity, setCodingActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const chartData = getCombinedCodingActivity(codingActivity);
  const [refreshing, setRefreshing] = useState(false);
  const totalLeetCodeSubmissions = Object.values(
    codingActivity?.leetcode?.calendar?.submissionCalendar || {},
  ).reduce((total, count) => total + count, 0);

  const totalGitHubContributions =
    codingActivity?.github?.activity?.totalContributions || 0;

  const leetCodeActiveDays =
    codingActivity?.leetcode?.calendar?.totalActiveDays || 0;

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [contactStatus, setContactStatus] = useState({
    type: "",
    message: "",
  });

  useEffect(() => {
    const loadCodingActivity = async () => {
      try {
        const data = await getCodingActivity();
        setCodingActivity(data);
      } catch (error) {
        console.error("Failed to fetch coding activity:", error);
        setError("Unable to load coding activity.");
      } finally {
        setLoading(false);
      }
    };

    loadCodingActivity();
  }, []);

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      setError("");

      const data = await getCodingActivity();

      setCodingActivity(data);
    } catch (error) {
      console.error("Failed to refresh coding activity:", error);
      setError("Unable to refresh coding activity.");
    } finally {
      setRefreshing(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    setSending(true);
    setContactStatus({ type: "", message: "" });

    try {
      const response = await sendContactMessage(contactForm);

      setContactStatus({
        type: "success",
        message: response.message,
      });

      setContactForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setContactStatus({
        type: "error",
        message:
          error.response?.data?.message ||
          "Unable to send your message. Please try again.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0B1020] text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-[#0B1020]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-xl font-bold">
            Rashmi<span className="text-cyan-400">.dev</span>
          </a>

          <div className="hidden items-center gap-6 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-slate-300 transition hover:text-cyan-400"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Let's Talk
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="mx-auto flex min-h-[calc(100vh-76px)] max-w-6xl items-center px-6 py-20"
      >
        <div className="max-w-3xl">
          <p className="mb-5 font-semibold tracking-[0.25em] text-cyan-400">
            HELLO, I'M
          </p>

          <h1 className="text-5xl font-bold leading-tight sm:text-7xl">
            Rashmi K S
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-slate-300 sm:text-4xl">
            Angular & Full-Stack Developer
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            I build responsive, scalable and user-friendly web applications
            using Angular, React, TypeScript, JavaScript and Node.js. I enjoy
            solving problems and continuously improving my development skills.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {["Angular", "React", "TypeScript", "JavaScript", "Node.js"].map(
              (skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-slate-700 bg-slate-800/60 px-4 py-2 text-sm text-slate-300"
                >
                  {skill}
                </span>
              ),
            )}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Explore Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="rounded-xl border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Contact Me
            </a>
            <a
              href="/resume/Rashmi_KS_ATS_Full_Stack_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              View Resume
            </a>

            <a
              href="/resume/Rashmi_KS_ATS_Full_Stack_Resume.pdf"
              download
              className="rounded-xl border border-cyan-400 px-6 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950"
            >
              Download Resume
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5">
            <a
              href="https://github.com/Rashmi92-ha"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-slate-400 transition hover:text-cyan-400"
            >
              <GitBranch size={23} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-6 w-6 items-center justify-center rounded-sm bg-slate-400 text-sm font-bold text-[#0B1020] transition hover:bg-cyan-400"
            >
              in
            </a>

            <a
              href="#contact"
              aria-label="Contact"
              className="text-slate-400 transition hover:text-cyan-400"
            >
              <Mail size={23} />
            </a>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section
        id="about"
        className="border-t border-slate-800 bg-[#0E1426] px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">
          {/* Section Heading */}
          <div className="mb-12">
            <p className="mb-3 font-semibold tracking-widest text-cyan-400">
              GET TO KNOW ME
            </p>

            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              About Me
            </h2>

            <div className="mt-4 h-1 w-16 rounded-full bg-cyan-400" />
          </div>

          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2">
            {/* Introduction */}
            <div>
              <h3 className="text-2xl font-semibold leading-relaxed text-white">
                Passionate about building meaningful web experiences.
              </h3>

              <p className="mt-6 leading-8 text-slate-400">
                I'm an Angular and Full-Stack Developer with professional
                experience in frontend development and a strong interest in
                building modern web applications.
              </p>

              <p className="mt-4 leading-8 text-slate-400">
                My development journey includes working with Angular,
                TypeScript, JavaScript and modern UI technologies. I've also
                expanded my skills into React, Node.js, Express and MongoDB to
                understand full-stack application development.
              </p>

              <p className="mt-4 leading-8 text-slate-400">
                I enjoy solving technical challenges, writing maintainable code
                and continuously learning technologies that help me become a
                better developer.
              </p>
            </div>

            {/* Professional Highlights */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-700 bg-[#111827] p-6">
                <h3 className="text-3xl font-bold text-cyan-400">2+</h3>
                <p className="mt-3 font-medium text-white">
                  Years of Experience
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Professional frontend development experience.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-700 bg-[#111827] p-6">
                <h3 className="text-3xl font-bold text-cyan-400">Angular</h3>
                <p className="mt-3 font-medium text-white">Core Expertise</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Building component-based frontend applications.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-700 bg-[#111827] p-6">
                <h3 className="text-3xl font-bold text-cyan-400">React</h3>
                <p className="mt-3 font-medium text-white">
                  Frontend Development
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Developing reusable and responsive interfaces.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-700 bg-[#111827] p-6">
                <h3 className="text-3xl font-bold text-cyan-400">Node.js</h3>
                <p className="mt-3 font-medium text-white">
                  Full-Stack Development
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Building backend APIs and working with databases.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section
        id="skills"
        className="border-t border-slate-800 bg-[#0B1020] px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p className="mb-3 font-semibold tracking-widest text-cyan-400">
              MY EXPERTISE
            </p>

            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Technical Skills
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-slate-400">
              Technologies and tools I work with to build responsive, scalable
              and maintainable web applications.
            </p>

            <div className="mt-4 h-1 w-16 rounded-full bg-cyan-400" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              {
                title: "Frontend Development",
                description:
                  "Building responsive and interactive user interfaces.",
                skills: [
                  "Angular",
                  "React",
                  "TypeScript",
                  "JavaScript",
                  "HTML5",
                  "CSS3",
                  "Tailwind CSS",
                  "SCSS",
                ],
              },
              {
                title: "Backend Development",
                description: "Developing server-side applications and APIs.",
                skills: ["Node.js", "Express.js", "REST APIs", "Java"],
              },
              {
                title: "Database",
                description: "Working with databases and data management.",
                skills: ["MongoDB", "MySQL"],
              },
              {
                title: "Development Tools",
                description: "Tools used throughout my development workflow.",
                skills: ["Git", "GitHub", "Postman", "VS Code", "npm"],
              },
            ].map((category) => (
              <div
                key={category.title}
                className="rounded-2xl border border-slate-700/70 bg-[#111827] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/50"
              >
                <h3 className="text-xl font-semibold text-white">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {category.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="border-t border-slate-800 bg-[#0E1426] px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p className="mb-3 font-semibold tracking-widest text-cyan-400">
              MY WORK
            </p>

            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Featured Projects
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-slate-400">
              A selection of applications I've built while exploring frontend,
              backend and full-stack development.
            </p>

            <div className="mt-4 h-1 w-16 rounded-full bg-cyan-400" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                name: "DevTrack",
                category: "Full Stack Development",
                description:
                  "A personal developer portfolio and coding tracker with project management, GitHub integration, authentication and coding progress dashboards.",
                technologies: [
                  "React",
                  "Tailwind CSS",
                  "Node.js",
                  "Express.js",
                  "MongoDB",
                ],
                github: "https://github.com/Rashmi92-ha/devtrack-portfolio",
                live: "https://devtra.netlify.app/#projects",
              },
              {
                name: "E-Commerce Application",
                category: "Full Stack Development",
                description:
                  "A responsive e-commerce application featuring product browsing, search, filters, shopping cart, checkout, order management and an admin panel.",
                technologies: [
                  "React",
                  "Redux Toolkit",
                  "Tailwind CSS",
                  "Axios",
                ],
                github: "https://github.com/Rashmi92-ha/ecommerce-frontend",
                live: "https://sage-sopapillas-800d64.netlify.app/",
              },
              {
                name: "Employee Management System",
                category: "Frontend Development",
                description:
                  "An Angular-based employee management dashboard with JWT authentication, dynamic employee records, reactive search, filtering and pagination.",
                technologies: [
                  "Angular",
                  "TypeScript",
                  "RxJS",
                  "Node.js",
                  "MongoDB",
                ],
                github: "https://github.com/Rashmi92-ha/mini-project",
                live: "https://mini-project-iota-rosy.vercel.app/",
              },
              {
                name: "AI Document Q&A Chatbot",
                category: "AI & Full Stack Development",
                description:
                  "An AI-powered document assistant using RAG, embeddings and vector similarity search to answer questions from uploaded PDF and TXT documents with source references.",
                technologies: [
                  "React",
                  "Node.js",
                  "Express.js",
                  "Qdrant",
                  "Hugging Face",
                  "OpenAI API",
                ],
                github: "https://github.com/Rashmi92-ha/ai-document-qa-chatbot",
                live: "https://exquisite-longma-4fc4a2.netlify.app/",
              },
            ].map((project) => (
              <article
                key={project.name}
                className="flex flex-col rounded-2xl border border-slate-700/70 bg-[#111827] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/50"
              >
                <p className="text-sm font-medium text-cyan-400">
                  {project.category}
                </p>

                <h3 className="mt-4 text-xl font-bold text-white">
                  {project.name}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-5 border-t border-slate-700/70 pt-5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
                  >
                    <GitBranch size={17} />
                    Source Code
                  </a>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-fuchsia-400 transition hover:text-fuchsia-300"
                    >
                      <ExternalLink size={17} />
                      Live Demo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Coding Activity Section */}
      <section id="coding-activity" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-cyan-400 font-semibold tracking-widest mb-3">
              MY CODING JOURNEY
            </p>

            <h2 className="text-4xl font-bold text-white mb-5">
              Coding Activity
            </h2>

            <p className="text-gray-400 text-lg">
              Consistently learning, solving problems and improving my skills.
            </p>

            <button
              onClick={handleRefresh}
              disabled={refreshing || loading}
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-cyan-400 px-5 py-2.5 font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw
                size={18}
                className={refreshing ? "animate-spin" : ""}
              />
              {refreshing ? "Refreshing..." : "Refresh Statistics"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* LeetCode Card */}
            <div className="border border-slate-700 rounded-2xl p-8 bg-slate-800/30">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">LeetCode</h3>
                <span className="text-cyan-400 text-2xl font-bold">LC</span>
              </div>

              <p className="text-gray-400 mb-6">
                Practising Data Structures and Algorithms to strengthen
                problem-solving skills.
              </p>

              {loading ? (
                <p className="text-cyan-400">Loading LeetCode statistics...</p>
              ) : codingActivity?.leetcode ? (
                <div className="bg-slate-800 rounded-xl p-5 mb-6">
                  <p className="text-gray-400 text-sm mb-2">
                    {codingActivity.leetcode.username}
                  </p>

                  <h4 className="text-3xl font-bold text-white">
                    {codingActivity.leetcode.totalSolved}
                  </h4>

                  <p className="text-gray-400 text-sm mb-4">Problems Solved</p>

                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div>
                      <p className="text-green-400 font-bold">
                        {codingActivity.leetcode.easySolved}
                      </p>
                      <p className="text-xs text-gray-400">Easy</p>
                    </div>

                    <div>
                      <p className="text-yellow-400 font-bold">
                        {codingActivity.leetcode.mediumSolved}
                      </p>
                      <p className="text-xs text-gray-400">Medium</p>
                    </div>

                    <div>
                      <p className="text-red-400 font-bold">
                        {codingActivity.leetcode.hardSolved}
                      </p>
                      <p className="text-xs text-gray-400">Hard</p>
                    </div>
                  </div>
                  {/* LeetCode Additional Statistics */}
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="rounded-xl bg-slate-700/50 p-4 text-center">
                      <p className="text-2xl font-bold text-cyan-400">
                        {codingActivity.leetcode.ranking.toLocaleString(
                          "en-IN",
                        )}
                      </p>
                      <p className="mt-2 text-sm text-slate-400">
                        Contest Ranking
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-700/50 p-4 text-center">
                      <p className="text-2xl font-bold text-green-400">
                        {codingActivity.leetcode.calendar.streak}
                      </p>
                      <p className="mt-2 text-sm text-slate-400">
                        Current Streak
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-red-400">{error}</p>
              )}

              <a
                href="https://leetcode.com/u/4kueKPQaAK/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cyan-400 font-semibold hover:text-cyan-300 transition"
              >
                View LeetCode Profile →
              </a>
            </div>
            {/* GitHub Card */}
            <div className="border border-slate-700 rounded-2xl p-8 bg-slate-800/30">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">GitHub</h3>
                <GitBranch size={32} className="text-cyan-400" />
              </div>

              <p className="text-gray-400 mb-6">
                Building projects, exploring technologies and consistently
                contributing to development.
              </p>

              {loading ? (
                <p className="text-cyan-400">Loading GitHub statistics...</p>
              ) : codingActivity?.github ? (
                <div className="bg-slate-800 rounded-xl p-5 mb-6">
                  {/* GitHub Profile */}
                  <div className="flex items-center gap-4 mb-5">
                    <img
                      src={codingActivity.github.avatarUrl}
                      alt="GitHub profile"
                      className="h-16 w-16 rounded-full border-2 border-cyan-400"
                    />

                    <div>
                      <h4 className="text-lg font-bold text-white">
                        {codingActivity.github.name ||
                          codingActivity.github.username}
                      </h4>

                      <p className="text-sm text-slate-400">
                        @{codingActivity.github.username}
                      </p>
                    </div>
                  </div>

                  {codingActivity.github.bio && (
                    <p className="mb-5 text-sm leading-6 text-slate-400">
                      {codingActivity.github.bio}
                    </p>
                  )}
                  <div className="grid grid-cols-3 gap-3 text-center mt-5">
                    <div>
                      <p className="text-cyan-400 text-xl font-bold">
                        {codingActivity.github.publicRepos}
                      </p>
                      <p className="text-xs text-gray-400">Repositories</p>
                    </div>

                    <div>
                      <p className="text-cyan-400 text-xl font-bold">
                        {codingActivity.github.followers}
                      </p>
                      <p className="text-xs text-gray-400">Followers</p>
                    </div>

                    <div>
                      <p className="text-cyan-400 text-xl font-bold">
                        {codingActivity.github.following}
                      </p>
                      <p className="text-xs text-gray-400">Following</p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-red-400">{error}</p>
              )}

              <a
                href="https://github.com/Rashmi92-ha"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cyan-400 font-semibold hover:text-cyan-300 transition"
              >
                View GitHub Profile →
              </a>
            </div>
          </div>

          {/* Coding Activity Summary and Chart - Full Width */}
          <div className="mt-12 w-full rounded-2xl border border-slate-700 bg-slate-800/30 p-6 md:p-8">
            {/* Coding Activity Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
              <div className="rounded-2xl border border-slate-700 bg-slate-800/30 p-6">
                <p className="text-sm text-slate-400">LeetCode Submissions</p>
                <h3 className="mt-3 text-3xl font-bold text-cyan-400">
                  {totalLeetCodeSubmissions}
                </h3>
              </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-800/30 p-6">
                <p className="text-sm text-slate-400">GitHub Contributions</p>
                <h3 className="mt-3 text-3xl font-bold text-purple-400">
                  {totalGitHubContributions}
                </h3>
              </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-800/30 p-6">
                <p className="text-sm text-slate-400">LeetCode Active Days</p>
                <h3 className="mt-3 text-3xl font-bold text-green-400">
                  {leetCodeActiveDays}
                </h3>
              </div>
            </div>
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white">
                Coding Contributions
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Daily LeetCode submissions and GitHub contributions.
              </p>
            </div>

            {loading ? (
              <p className="text-cyan-400">Loading contribution chart...</p>
            ) : chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

                  <XAxis
                    dataKey="date"
                    stroke="#94A3B8"
                    tick={{ fontSize: 12 }}
                    tickFormatter={(date) =>
                      new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
                        day: "2-digit",
                        month: "short",
                      })
                    }
                    interval="preserveStartEnd"
                  />

                  <YAxis stroke="#94A3B8" allowDecimals={false} />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#111827",
                      border: "1px solid #334155",
                      borderRadius: "10px",
                      color: "#fff",
                    }}
                  />

                  <Legend />

                  <Bar
                    dataKey="leetcodeSubmissions"
                    name="LeetCode Submissions"
                    fill="#22D3EE"
                    radius={[4, 4, 0, 0]}
                  />

                  <Bar
                    dataKey="githubPushEvents"
                    name="GitHub Contributions"
                    fill="#A78BFA"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-slate-400">
                No coding activity available yet.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="border-t border-slate-800 bg-[#0E1426] px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 font-semibold tracking-widest text-cyan-400">
              GET IN TOUCH
            </p>

            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Contact Me
            </h2>

            <p className="mt-4 text-slate-400">
              Have an opportunity or project in mind? Let's connect!
            </p>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-cyan-400" />
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {/* Contact Information */}
            <div className="rounded-2xl border border-slate-700 bg-[#111827] p-8">
              <h3 className="mb-6 text-2xl font-bold text-white">
                Let's Connect
              </h3>

              <p className="mb-8 leading-7 text-slate-400">
                I'm open to frontend and full-stack development opportunities.
                Feel free to reach out!
              </p>

              <div className="flex items-center gap-4">
                <Mail className="text-cyan-400" size={24} />
                <div>
                  <p className="text-sm text-slate-400">Email</p>
                  <a
                    href="mailto:rashmiks727@gmail.com"
                    className="text-white transition hover:text-cyan-400"
                  >
                    rashmiks727@gmail.com
                  </a>
                </div>
              </div>

              <div className="mt-8 flex gap-5">
                <a
                  href="https://github.com/Rashmi92-ha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 transition hover:text-cyan-400"
                  aria-label="GitHub"
                >
                  <GitBranch size={25} />
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 transition hover:text-cyan-400"
                  aria-label="LinkedIn"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Contact Form - UI */}
            <div className="rounded-2xl border border-slate-700 bg-[#111827] p-8">
              <h3 className="mb-6 text-2xl font-bold text-white">
                Send Me a Message
              </h3>

              <form onSubmit={handleContactSubmit} className="space-y-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, name: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#0B1020] px-4 py-3 text-white outline-none focus:border-cyan-400"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={contactForm.email}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, email: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#0B1020] px-4 py-3 text-white outline-none focus:border-cyan-400"
                />

                <input
                  type="text"
                  placeholder="Subject"
                  required
                  value={contactForm.subject}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, subject: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#0B1020] px-4 py-3 text-white outline-none focus:border-cyan-400"
                />

                <textarea
                  rows="5"
                  placeholder="Your Message"
                  required
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, message: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#0B1020] px-4 py-3 text-white outline-none focus:border-cyan-400"
                />

                {contactStatus.message && (
                  <p
                    className={
                      contactStatus.type === "success"
                        ? "text-sm text-green-400"
                        : "text-sm text-red-400"
                    }
                  >
                    {contactStatus.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default PublicPortfolio;
