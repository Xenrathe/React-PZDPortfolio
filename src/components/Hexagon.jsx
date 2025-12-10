import SVGLibrary from "./SVGLibrary";

export default function Hexagon({
  hexNum,
  bgColor,
  textColor,
  target,
  text,
  isMid = false,
  SVGName = "",
}) {
  if (isMid) {
    return (
      <div class={`hexagon-wrap hex-${hexNum} mid`}>
        <div class="hexagon TITLE">{<SVGLibrary itemName={SVGName} />}</div>
      </div>
    );
  } else {
    return (
      <div
        class={`hexagon-wrap hw-pop hex-${hexNum}`}
        data-target={`ol-${target}`}
      >
        <div class={`hexagon h-pop ctheme bg-${bgColor} text-${textColor}`}>
          <span>{text}</span>
        </div>
      </div>
    );
  }
}
