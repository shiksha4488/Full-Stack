import { useState } from "react";

const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB", "Git"];
const projects = [
  { icon: "🛒", title: "E-commerce App", text: "Express + MongoDB shop with cart, payment and seller panel." },
  { icon: "🎲", title: "Snakes & Ladders", text: "Browser game built with HTML, CSS and JavaScript." },
  { icon: "🎓", title: "University Finder", text: "Search universities by country using a public REST API." },
];

export default function App() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <>
      <header className="nav">
        <img className="logo-img" src="/gla-logo.png" alt="GLA University logo" />
        <b className="brand">GLA University</b>
        <nav>
          {["about", "skills", "projects", "contact"].map((s) => <a key={s} href={"#" + s}>{s}</a>)}
        </nav>
      </header>

      <section className="hero">
        <div className="avatar">👨‍💻</div>
        <h1>Hi, I'm <span>Your Name</span></h1>
        <p>B.Tech Student · Full-Stack Web Developer</p>
        <a className="btn" href="#projects">View my work</a>
      </section>

      <section id="about"><h2>About me</h2>
        <p>I am a student at GLA University, Mathura, who enjoys building responsive websites and
        full-stack applications with the MERN stack.</p></section>

      <section id="skills"><h2>Skills</h2>
        <div className="chips">{skills.map((s) => <span key={s}>{s}</span>)}</div></section>

      <section id="projects"><h2>Projects</h2>
        <div className="cards">{projects.map((p) => (
          <article key={p.title}><div className="ic">{p.icon}</div><h3>{p.title}</h3><p>{p.text}</p></article>))}</div></section>

      <section id="contact"><h2>Contact</h2>
        {sent ? <p className="ok">Thanks {form.name}! I'll get back to you soon.</p> : (
          <form onSubmit={submit}>
            <input name="name" placeholder="Name" value={form.name} onChange={change} required />
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
            <textarea name="message" rows="4" placeholder="Message" value={form.message} onChange={change} required />
            <button>Send message</button>
          </form>)}
      </section>
      <footer>© 2026 Your Name · GLA University</footer>
    </>
  );
}
