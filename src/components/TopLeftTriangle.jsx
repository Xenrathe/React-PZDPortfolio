export default function TopLeftTriangle() {
  return (
    <div class="row-span-3">
      <div class="triangle-wrap top-left">
        <div class="triangle-container">
          <div class="triangle-top-left turn outer ctheme bg-slate-600">
            <div class="triangle-inner ctheme bg-slate-500">
              <div class="triangle-inner ctheme bg-slate-400">
                <div class="triangle-inner ctheme bg-slate-300">
                  <div class="triangle-inner ctheme bg-slate-100"></div>
                </div>
              </div>
            </div>
          </div>
          <div class="triangle-top-left turn inner ctheme bg-slate-600">
            <div class="categories">
              <span></span>
              <div
                class="svg-container paired-hover hex-selector"
                data-name="railsW"
                data-classes="ctheme fill-slate-200"
                data-hex="rails"
                data-twin="B"
              ></div>
              <div
                class="svg-container paired-hover hex-selector"
                data-name="static"
                data-classes="ctheme fill-slate-200"
                data-hex="static"
                data-twin="C"
              ></div>
              <div
                class="svg-container hex-selector"
                data-name="react"
                data-classes="ctheme fill-slate-200"
                data-hex="react"
              ></div>
            </div>
          </div>
          <div class="triangle-top-left static ctheme bg-slate-600">
            <div class="categories">
              <div
                class="svg-container hex-selector"
                data-name="unity"
                data-classes="ctheme fill-slate-200"
                data-hex="unity"
              ></div>
              <div
                class="svg-container paired-hover hex-selector"
                data-name="railsW"
                data-classes="ctheme fill-slate-200"
                data-hex="rails"
                data-twin="B"
              ></div>
              <div
                class="svg-container paired-hover hex-selector"
                data-name="static"
                data-classes="ctheme fill-slate-200"
                data-hex="static"
                data-twin="C"
              ></div>
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
