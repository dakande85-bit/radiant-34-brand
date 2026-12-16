/* eslint-disable react-refresh/only-export-components */
import { Component, lazy, Suspense, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  Menu,
  X,
  Play,
  Pause,
  RotateCcw,
  Download,
} from "lucide-react";
import { motion, useReducedMotion, MotionConfig } from "motion/react";
import { pieces, collections, type Piece } from "./catalog";
import { Button } from "./button";
import Study from "./Study";
import { photoLabel } from "./catalog";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces";
import "./styles.css";
const Pavilion = lazy(() => import("./Pavilion"));
const path = location.pathname.replace(/\/$/, "") || "/";
const params = new URLSearchParams(location.search);
const links = [
  ["/", "Home"],
  ["/shop", "Shop"],
  ["/faith", "Faith"],
  ["/create", "Create Your Own"],
  ["/about", "Our Story"],
];
function Logo() {
  return (
    <a className="logo" href="/">
      <img src="https://raw.githubusercontent.com/dakande85-bit/radiant-34-brand/backup/original-clothing-20261209/public/images/radiant-logo-transparent.png" alt="Radiant 34" style={{width: 150, maxWidth: "100%", height: 48, objectFit: "contain"}} />
    </a>
  );
}
function Header({ count }: { count: number }) {
  const [open, set] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <Logo />
      <nav className={open ? "show" : ""}>
        {links.map(([href, name]) => (
          <a
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
          >
            {name}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <a className="saved" href="/saved" aria-label={"Saved ideas, " + count}>
          <Heart size={20} />
          <span>Saved</span> {count || ""}
        </a>
        <button
          aria-expanded={open}
          aria-label="Menu"
          className="mobile"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
class SafeView extends Component<{ children: ReactNode; fallback: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
function Hero() {
  const reduced = useReducedMotion();
  const [ok, setOk] = useState(() => {
    try {
      return (
        !reduced && !!document.createElement("canvas").getContext("webgl2")
      );
    } catch {
      return false;
    }
  });
  const [value, setValue] = useState(1),
    [running, run] = useState(false);
  const still = (
    <div className="still">
      <Study piece={pieces[0]} />
    </div>
  );
  return (
    <section className="hero">
      <motion.div
        className="intro"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <small>Independent 3D print studio</small>
        <h1>
          Everyday objects,
          <br />
          <em>made personal.</em>
        </h1>
        <p>
          Explore 3D-printed homeware and gifts, or start with your own idea and
          make it yours.
        </p>
        <div className="actions">
          <Button asChild>
            <a href="/shop">
              Explore the shop <ArrowRight size={18} />
            </a>
          </Button>
          <a className="textlink" href="/create">
            Create your own <ArrowUpRight size={16} />
          </a>
        </div>
      </motion.div>
      <figure>
        <div className="disc" />
        <div className="shade" />
        <SafeView fallback={still}>
          {ok && !reduced ? (
            <>
              <div
                className="scene"
                role="img"
                aria-label="Tea House dispenser with a ridged red roof and white sachet compartments"
              >
                <Suspense fallback={still}>
                  <Pavilion
                    progress={value}
                    playing={running}
                    failed={() => setOk(false)}
                    update={(n) => {
                      setValue(n);
                      if (n === 1) run(false);
                    }}
                  />
                </Suspense>
              </div>
              <div className="controls">
                <button
                  onClick={() => {
                    if (value === 1) setValue(0.006);
                    run(!running);
                  }}
                >
                  {running ? <Pause /> : <Play />}
                  {running
                    ? "Pause"
                    : value === 1
                      ? "Watch it print"
                      : "Resume"}
                </button>
                {value < 1 && (
                  <>
                    <input
                      aria-label="Print progress"
                      type="range"
                      min="0"
                      max="220"
                      value={Math.round(value * 220)}
                      onChange={(e) => {
                        run(false);
                        setValue(+e.target.value / 220);
                      }}
                    />
                    <button
                      aria-label="Show finished piece"
                      onClick={() => {
                        run(false);
                        setValue(1);
                      }}
                    >
                      <RotateCcw />
                    </button>
                  </>
                )}
              </div>
            </>
          ) : (
            still
          )}
        </SafeView>
        <figcaption>
          <a href="/piece/tea-house">
            Tea House <ArrowUpRight size={15} />
          </a>{" "}
          {pieces[0].images.length ? "Tea dispenser" : "Design study 01"}
        </figcaption>
      </figure>
    </section>
  );
}
function Brief() {
  const [id, setId] = useState(params.get("piece") || "");
  const [file, setFile] = useState<File>();
  const [status, message] = useState("");
  const [colour, setColour] = useState(""),
    [words, setWords] = useState("");
  const item = pieces.find((p) => p.id === id);
  return (
    <section className="split">
      <div>
        <small>Personalisation</small>
        <h1>Create your own</h1>
        <p>
          Choose a piece, tell us how you imagine it and download a design brief
          to keep or share.
        </p>
        <div className="sample">
          {item ? <Study piece={item} /> : <img src="/sun.svg" alt="" />}
          <strong>{words}</strong>
          <span>{colour}</span>
        </div>
      </div>
      <form
        onChange={() => message("")}
        onSubmit={async (e) => {
          e.preventDefault();
          const idea = new FormData(e.currentTarget).get("idea");
          const summary = [
            "Radiant 34 design brief",
            item?.name || "Original idea",
            "Colour — " + colour,
            "Inscription — " + words,
            "Notes — " + idea,
          ].join("\n");
          try {
            const { zipSync, strToU8 } = await import("fflate");
            const files: Record<string, Uint8Array> = {
              "brief.txt": strToU8(summary),
            };
            if (file)
              files["reference." + file.type.split("/")[1]] = new Uint8Array(
                await file.arrayBuffer(),
              );
            const url = URL.createObjectURL(
              new Blob([new Uint8Array(zipSync(files, { level: 0 }))], {
                type: "application/zip",
              }),
            );
            const a = document.createElement("a");
            a.href = url;
            a.download = "Radiant-34-brief.zip";
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 60000);
            message(
              "Download requested. Your brief has not been sent to the studio.",
            );
          } catch {
            message("Could not prepare your file. Try a smaller image.");
          }
        }}
      >
        <label>
          Starting piece
          <select required value={id} onChange={(e) => setId(e.target.value)}>
            <option value="">Select a design</option>
            <option value="original">An original idea</option>
            {pieces.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Preferred colour
          <input
            required
            pattern=".*\S.*"
            maxLength={50}
            placeholder="e.g. Forest green"
            value={colour}
            onChange={(e) => setColour(e.target.value)}
          />
        </label>
        <label>
          Personalised text (optional)
          <input
            maxLength={60}
            placeholder="A name, date or short message"
            value={words}
            onChange={(e) => setWords(e.target.value)}
          />
        </label>
        <label>
          Design notes
          <textarea
            name="idea"
            required={id === "original"}
            maxLength={1500}
            placeholder="What would you like to change?"
          />
        </label>
        <label>
          Reference image (optional)
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              const f = e.target.files?.[0];
              const invalid =
                f &&
                (f.size > 8 * 1024 * 1024 ||
                  !["image/jpeg", "image/webp", "image/png"].includes(f.type));
              e.target.setCustomValidity(
                invalid ? "Use a JPG, WebP or PNG up to 8 MB." : "",
              );
              e.target.reportValidity();
              setFile(invalid ? undefined : f);
            }}
          />
          JPG, PNG or WebP up to 8 MB
        </label>
        <p>
          Preview only. Files stay on your device. Studio submissions and
          payments are closed.
        </p>
        <Button>
          Download brief <Download size={18} />
        </Button>
        <div role="status">{status}</div>
      </form>
    </section>
  );
}
function App() {
  const [saved, save] = useState<string[]>(() => {
    try {
      const data = JSON.parse(localStorage.getItem("r34-ideas") || "[]");
      return pieces
        .filter((p) => Array.isArray(data) && data.includes(p.id))
        .map((p) => p.id);
    } catch {
      return [];
    }
  });
  const [temporary, warn] = useState(false);
  function heart(p: Piece) {
    const active = saved.includes(p.id);
    return (
      <Button
        variant="ghost"
        aria-label={(active ? "Remove " : "Save ") + p.name}
        aria-pressed={active}
        onClick={() => {
          const next = active
            ? saved.filter((i) => i !== p.id)
            : [...saved, p.id];
          save(next);
          try {
            localStorage.setItem("r34-ideas", JSON.stringify(next));
          } catch {
            warn(true);
          }
        }}
      >
        <Heart size={21} fill={active ? "currentColor" : "none"} />
      </Button>
    );
  }
  const [filter, choose] = useState("All");
  const [angle, view] = useState(0);
  const piece = pieces.find((p) => path === "/piece/" + p.id);
  const home = path === "/",
    faith = path === "/faith",
    ideas = path === "/saved";
  const list = pieces.filter((p) =>
    ideas
      ? saved.includes(p.id)
      : faith
        ? p.category === "Faith"
        : filter === "All" || p.category === filter,
  );
  function page() {
    if (path === "/create") return <Brief />;
    if (path === "/about")
      return (
        <section className="story">
          <small>Our Story · Radiant 34 Studio</small>
          <h1>Ideas made <em>real.</em></h1>
          <p>Radiant 34 is a creative design studio exploring what is possible with 3D printing. We bring imagination into everyday life through distinctive homeware, playful accessories and personalised gifts.</p>
          <p>From a small detail that makes a room feel more like home to a gift designed around someone special, our focus is on objects with character, purpose and a personal touch.</p>
          <p>Our collections celebrate different interests and styles, including faith-inspired designs that reflect our original heritage. With Create Your Own, you can explore an idea that is uniquely yours.</p>
          <a className="textlink" href="/shop">Explore our collections <ArrowRight /></a>
        </section>
      );
    if (piece)
      return (
        <section className="split">
          <div>
            <div className="art">
              <Study piece={piece} index={angle} />
            </div>
            {piece.images.length > 1 && (
              <div className="gallery flex gap-2 flex-wrap">
                <div className="w-full" aria-live="polite">
                  {photoLabel(piece, angle)}
                </div>
                {piece.images.map((image, i) => (
                  <button
                    key={image}
                    aria-pressed={angle === i}
                    onClick={() => view(i)}
                  >
                    <img
                      className="size-20 object-contain"
                      src={image}
                      alt={photoLabel(piece, i)}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div>
            <a href="/shop">← All pieces</a>
            <small>
              {piece.category}
              {!piece.images.length ? " · Design study" : ""}
            </small>
            <h1>{piece.name}</h1>
            <p>{piece.description}</p>
            {piece.reference && (
              <p>
                Reference only. This example is not for sale. Use your own
                artwork for a personal design.
              </p>
            )}
            <div className="actions">
              <Button asChild>
                <a href={"/create?piece=" + piece.id}>
                  Personalise this piece <ArrowRight />
                </a>
              </Button>
              {heart(piece)}
            </div>
            <p>
              Studio preview. Pricing and availability are unconfirmed. PayPal
              checkout is disabled.
            </p>
          </div>
        </section>
      );
    if (!home && !faith && !ideas && path !== "/shop")
      return (
        <section className="story">
          <h1>Piece not found</h1>
          <a href="/shop">Return to the shop</a>
        </section>
      );
    return (
      <>
        {home && <Hero />}
        <section className="catalog">
          <small>
            {faith
              ? "Rooted in Scripture"
              : ideas
                ? "Your collection"
                : "The collection"}
          </small>
          {home ? (
            <h2>Explore the pieces</h2>
          ) : (
            <h1>
              {ideas ? "Saved ideas" : faith ? "Faith" : "Shop all pieces"}
            </h1>
          )}
          {faith && (
            <p>
              Small reminders of the Word for the places where you pause, read
              and pray.
            </p>
          )}
          {!ideas && !faith && (
            <div className="filters">
              {["All", ...collections].map((c) => (
                <button
                  key={c}
                  aria-pressed={filter === c}
                  onClick={() => choose(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
          {!list.length && (
            <p>
              Tap the heart on a piece to keep it here.{" "}
              <a className="underline" href="/shop">
                Explore the shop
              </a>
            </p>
          )}
          <div className="cards">
            {list.map((p) => (
              <article key={p.id}>
                <a href={"/piece/" + p.id}>
                  <div className="art">
                    <Study piece={p} />
                    {!p.images.length && <span>Design study</span>}
                    {p.reference && (
                      <span className="reference">Reference only</span>
                    )}
                  </div>
                  <h3>
                    {p.name}
                    <ArrowUpRight size={18} />
                  </h3>
                  {p.category}
                </a>
                {heart(p)}
              </article>
            ))}
          </div>
        </section>
      </>
    );
  }
  return (
    <MotionConfig reducedMotion="user">
      <Header count={saved.length} />
      {temporary && (
        <p role="status">
          Saved ideas are temporary because storage is unavailable.
        </p>
      )}
      <main>{page()}</main>
      <footer>
        <Logo />
        <a href="/about">Our Story</a>
        <span>Studio preview · Orders closed</span>
      </footer>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
