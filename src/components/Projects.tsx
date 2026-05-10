import { useEffect, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Project = {
  name: string;
  summary: string;
  stack: string;
  readmeUrl: string;
  status: "운영중" | "종료";
};

type GitHubReadmeContext = {
  rawReadmeUrl: string;
  rawBaseUrl: string;
  blobBaseUrl: string;
};

const projects: Project[] = [
  {
    name: "Capstone Design",
    summary: "신체적 제약이 있는 사용자를 위한 식사보조로봇 개발",
    stack: "ROS2, C, OpenCV",
    readmeUrl: "https://github.com/your-id/capstone-design#readme",
    status: "종료",
  },
  {
    name: "Game Maps",
    summary: "게임 <두근두근타운>의 재료 맵 개발",
    stack: "Vita, React, Tailwind",
    readmeUrl: "https://github.com/minseid/dudutaMap_renewer/blob/main/README.md",
    status: "종료",
  },
  {
    name: "OC",
    summary: "모임 관리 웹 애플리케이션 개발",
    stack: "Spring Boot, MySQL, AWS",
    readmeUrl: "https://github.com/minseid/OC_project/blob/main/README.md",
    status: "종료",
  },
  {
    name: "Moaolio",
    summary: "포트폴리오 통합관리 웹 개발",
    stack: "Spring Boot, MySQL, AWS",
    readmeUrl: "https://github.com/Moaolio/moaolio-be/blob/main/README.md",
    status: "종료",
  },
];

const toGitHubReadmeContext = (githubUrl: string): GitHubReadmeContext | null => {
  const clean = githubUrl.replace(/#readme$/, "");

  const blobMatch = clean.match(
    /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+)$/,
  );
  if (blobMatch) {
    const [, owner, repo, branch, path] = blobMatch;
    const dir = path.includes("/") ? path.slice(0, path.lastIndexOf("/") + 1) : "";
    return {
      rawReadmeUrl: `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${path}`,
      rawBaseUrl: `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${dir}`,
      blobBaseUrl: `https://github.com/${owner}/${repo}/blob/${branch}/${dir}`,
    };
  }

  const repoMatch = clean.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)$/);
  if (repoMatch) {
    const [, owner, repo] = repoMatch;
    return {
      rawReadmeUrl: `https://raw.githubusercontent.com/${owner}/${repo}/main/README.md`,
      rawBaseUrl: `https://raw.githubusercontent.com/${owner}/${repo}/main/`,
      blobBaseUrl: `https://github.com/${owner}/${repo}/blob/main/`,
    };
  }

  return null;
};

const toAbsoluteUrl = (src: string, base: string) => {
  if (!src) return src;
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) return src;
  if (src.startsWith("/")) {
    const u = new URL(base);
    return `${u.protocol}//${u.host}${src}`;
  }
  return `${base}${src}`;
};

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [readmeText, setReadmeText] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const readmeContext = useMemo(
    () => (selectedProject ? toGitHubReadmeContext(selectedProject.readmeUrl) : null),
    [selectedProject],
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;
    if (!readmeContext) {
      setReadmeText("README 주소를 확인해 주세요.");
      return;
    }

    setIsLoading(true);
    setReadmeText("");

    fetch(readmeContext.rawReadmeUrl)
      .then((res) => {
        if (!res.ok) throw new Error("README not found");
        return res.text();
      })
      .then((text) => setReadmeText(text))
      .catch(() => setReadmeText("README를 불러오지 못했습니다. 아래 버튼으로 GitHub에서 확인해 주세요."))
      .finally(() => setIsLoading(false));
  }, [selectedProject, readmeContext]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>Projects</h2>
        <div className="grid grid-3 showcase-grid">
          {projects.map((project) => (
            <article
              key={project.name}
              className="project-card card showcase-card"
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter") setSelectedProject(project);
              }}
            >
              <div className="project-top">
                <h3 className="project-title">{project.name}</h3>
                <span className={`status-badge ${project.status === "운영중" ? "is-live" : "is-ended"}`}>
                  {project.status}
                </span>
              </div>
              <p className="muted">{project.summary}</p>
              <p className="project-stack">{project.stack}</p>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className="readme-overlay" onClick={() => setSelectedProject(null)}>
          <div className="readme-modal card" onClick={(e) => e.stopPropagation()}>
            <div className="readme-header">
              <h3>
                {selectedProject.name} README{" "}
                <span
                  className={`status-badge ${selectedProject.status === "운영중" ? "is-live" : "is-ended"}`}
                >
                  {selectedProject.status}
                </span>
              </h3>
              <button type="button" className="readme-close" onClick={() => setSelectedProject(null)}>
                닫기
              </button>
            </div>
            <div className="readme-content readme-md">
              {isLoading ? (
                "README 불러오는 중..."
              ) : (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    img: ({ src = "", alt = "" }) => (
                      <img src={toAbsoluteUrl(src, readmeContext?.rawBaseUrl ?? "")} alt={alt} />
                    ),
                    a: ({ href = "", children }) => (
                      <a
                        href={toAbsoluteUrl(href, readmeContext?.blobBaseUrl ?? "")}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {children}
                      </a>
                    ),
                  }}
                >
                  {readmeText}
                </ReactMarkdown>
              )}
            </div>
            <div className="readme-actions">
              <a href={selectedProject.readmeUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                GitHub에서 열기
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
