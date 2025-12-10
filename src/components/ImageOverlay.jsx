export default function ImageOverlay() {
  return (
    <div
      id="img-overlay"
      className="w-screen h-screen bg-slate-950/80 absolute top-0 left-0 z-40 flex justify-center items-center hidden"
    >
      <img src="" alt="" className="img-width-90" />
    </div>
  );
}
