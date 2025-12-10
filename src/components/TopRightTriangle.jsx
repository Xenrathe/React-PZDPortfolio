export default function TopRightTriangle() {
  return (
    <div class="row-span-3 col-start-5 flex justify-start TRT">
      <div class="triangle-wrap top-right">
        <div class="triangle-container">
          <div class="triangle-top-right turn outer ctheme bg-slate-600">
            <div class="triangle-inner ctheme bg-slate-500">
              <div class="triangle-inner ctheme bg-slate-400">
                <div class="triangle-inner ctheme bg-slate-300">
                  <div class="triangle-inner ctheme bg-slate-100"></div>
                </div>
              </div>
            </div>
          </div>
          <div class="triangle-top-right turn inner ctheme bg-slate-600">
            <div class="categories">
              <div
                class="darktheme-btn ctheme bg-white theme-selector paired-hover"
                data-twin="RB"
              ></div>
              <span></span>
              <div class=""></div>
              <div
                class="ctheme-btn ctheme bg-purple-300 theme-selector paired-hover"
                data-twin="RC"
              ></div>
            </div>
          </div>
          <div class="triangle-top-right static ctheme bg-slate-600">
            <div class="categories">
              <div
                class="darktheme-btn ctheme bg-black theme-selector paired-hover"
                data-twin="RB"
              ></div>
              <div class="theme-selector"></div>
              <span></span>
              <div
                class="ctheme-btn ctheme bg-slate-300 theme-selector paired-hover"
                data-twin="RC"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
