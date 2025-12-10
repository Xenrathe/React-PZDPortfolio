import websvg from "../assets/web.svg";
import gitsvg from "../assets/github-mark-white.svg";

export default function ProjectOverlay({ projectData }) {
  const {
    idname,
    title,
    screenshot,
    hostedUrl,
    hostPlat,
    gitUrl,
    description,
    framework,
    css,
    js,
    other,
  } = projectData;

  return (
    <div
      id="overlay"
      className="w-screen h-screen bg-slate-950/75 absolute top-0 left-0 z-30 flex justify-center items-center"
    >
      <div
        id={`ol-${idname}`}
        className="SUBLAY w-1/2 h-5/6 ctheme bg-slate-600/80 flex flex-col items-center"
      >
        <div className="TITLE">{title}</div>
        <div className="SCREENSHOT flex justify-center">
          <img src={screenshot} className="img-pop cursor-pointer" />
        </div>
        <div className="LINKS flex gap-10 mt-3">
          <a href={hostedUrl} target="_blank">
            <div className="WEB flex flex-row items-center gap-1">
              <img src={websvg} alt="web icon" />
              <span>{`Hosted on ${hostPlat}`}</span>
            </div>
          </a>
          <a href={gitUrl} target="_blank">
            <div className="GITHUB flex flex-row items-center gap-1">
              <img src={gitsvg} alt="GitHub icon" />
              <span>repo on GitHub</span>
            </div>
          </a>
        </div>
        <hr className="mt-4 mb-4 h-1px w-24" />
        <div className="DESCRIPTION w-5/6">
          <strong>{title}</strong> {description}
        </div>
        <hr className="mt-4 mb-4 h-1px w-24" />
        <div className="FEATURES w-3/4 grid grid-rows-2 grid-cols-3">
          <span>
            <strong>Framework:</strong> {framework}
          </span>
          <span>
            <strong>CSS:</strong> {css}
          </span>
          <span>
            <strong>JS:</strong> {js}
          </span>
          <span className="col-span-full row-start-3">
            <strong>Other:</strong> {other}
          </span>
        </div>
      </div>
    </div>
  );
}
