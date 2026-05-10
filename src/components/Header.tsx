const menu = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function Header() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="topbar">
      <div className="container nav">
        <strong>포트폴리오</strong>
        <div className="nav-menu">
          {menu.map((item) => (
            <button key={item.id} className="nav-btn" onClick={() => scrollTo(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
