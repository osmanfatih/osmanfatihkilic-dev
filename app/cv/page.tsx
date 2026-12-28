import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CV",
  description: "Experience, education and publications of Osman Fatih Kilic, principal data scientist working in agentic AI.",
};

const experience = [
  { company: "ING Hubs Türkiye", title: "Principal Data Scientist, Agentic AI", date: "2026–Present" },
  { company: "Just Appraised", title: "ML Engineer Team Lead", date: "2026" },
  { company: "Just Appraised", title: "Senior ML Engineer II", date: "2025–2026" },
  { company: "Just Appraised", title: "Senior ML Engineer", date: "2022–2025" },
  { company: "Just Appraised", title: "ML Engineer", date: "2021–2022" },
  { company: "Yapi Kredi Technology", title: "Junior ML Engineer", date: "2019–2021" },
  { company: "CognitiveScale", title: "ML Engineer Intern", date: "2018" },
  { company: "UT Austin", title: "Research Assistant", date: "2017–2018" },
  { company: "Bilkent University", title: "Research Assistant", date: "2015–2017" },
  { company: "Turkish Aerospace (TAI)", title: "Industry Co-op", date: "2014–2015" },
];

const publications = [
  { title: "Conversation Management in Task-Oriented Turkish Dialogue Agents with Dialogue Act Classification", venue: "KDIR, 2020" },
  { title: "Large Scale Intent Detection in Turkish Short Sentences with Contextual Word Embeddings", venue: "KDIR, 2020" },
  { title: "Domain-Independent, Task-Oriented Chatbot Creation and Conversation Policy Management Framework", venue: "Workshop on Hybrid Intelligence for NLP Tasks, 2020" },
  { title: "Near-Optimal Distributed Estimation for a Network of Sensing Units Operating Under Communication Constraints", venue: "CDC, 2018" },
  { title: "Team-Optimal Online Estimation of Dynamic Parameters over Distributed Networks", venue: "Signal Processing, 2018" },
  { title: "Resource-Aware Event Triggered Distributed Estimation Over Adaptive Networks", venue: "Digital Signal Processing, 2017" },
  { title: "An Efficient Mixture of Experts Method for Big Data Applications", venue: "ICASSP, 2017" },
  { title: "Computationally Highly Efficient Mixture of Adaptive Filters", venue: "Signal Image and Video Processing, 2016" },
  { title: "Adaptive Hierarchical Space Partitioning for Online Classification", venue: "EUSIPCO, 2016" },
  { title: "Visual Guidance System for Satellite Rendezvous Applications", venue: "RAST, 2015" },
];

const skills = [
  "Python", "PyTorch", "TensorFlow", "Scikit-Learn", "XGBoost",
  "SQL", "Pandas", "NumPy", "OpenAI API", "Hugging Face",
  "LangChain", "LlamaIndex", "FAISS", "Pinecone", "Docker",
  "Airflow", "MLflow", "Azure AI", "AWS", "FastAPI",
  "Git", "CI/CD", "Elasticsearch", "PostgreSQL",
];

const education = [
  { title: "M.S. Electrical Engineering", detail: "Bilkent University, GPA 3.57/4.0", date: "2015–2017" },
  { title: "B.S. Electrical Engineering", detail: "Bilkent University, GPA 3.85/4.0", date: "2011–2015" },
];

const awards = [
  { title: "Research Fellowship, UT Austin", date: "2017" },
  { title: "IEEE Best Student Paper Award, SIU Conference", date: "2016" },
  { title: "High Honor Student and Comprehensive Scholarship, Bilkent", date: "2011–2015" },
];

export default function CV() {
  return (
    <div className="cv">
      <div className="cv-intro">
        <h1 className="entry-title">Curriculum vitae</h1>
        <p>
          Principal Data Scientist working in agentic AI at ING Hubs Türkiye, with a decade of experience spanning
          NLP, distributed systems, and applied AI. Background in signal processing research with publications in
          IEEE venues.
        </p>
        <p>
          <a href="/cv.pdf" download="Osman_Fatih_Kilic_CV.pdf">
            Download as PDF
          </a>
        </p>
      </div>

      <Section title="Experience">
        {experience.map((role) => (
          <Item key={role.date} date={role.date} title={role.title} detail={role.company} />
        ))}
      </Section>
      <Section title="Education">
        {education.map((degree) => (
          <Item key={degree.date} {...degree} />
        ))}
      </Section>
      <Section title="Selected publications">
        {publications.map((paper) => (
          <Item key={paper.title} date={paper.venue.slice(-4)} title={paper.title} detail={paper.venue.slice(0, -6)} />
        ))}
      </Section>
      <Section title="Awards">
        {awards.map((award) => (
          <Item key={award.date} {...award} />
        ))}
      </Section>
      <section className="cv-section">
        <h2>Skills</h2>
        <p className="cv-skills">{skills.join(", ")}</p>
      </section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="cv-section">
      <h2>{title}</h2>
      <ul>{children}</ul>
    </section>
  );
}

function Item({ date, title, detail }: { date: string; title: string; detail?: string }) {
  return (
    <li className="cv-item">
      <span className="cv-date">{date}</span>
      <span>
        {title}
        {detail && <span className="cv-detail">{detail}</span>}
      </span>
    </li>
  );
}
