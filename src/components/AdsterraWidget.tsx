import { useEffect } from "react";

const ADSTERRA_SCRIPT_SRC = "https://bauval.org/21/fd487c1ea2593b5563448614309481b8";
const ADSTERRA_CONTAINER_ID = "container-fd487c1ea2593b5563448614309481b8";

/**
 * Discreet, responsive Adsterra widget slot.
 * Ensures the external script is injected at most once per page session.
 */
export function AdsterraWidget() {
  useEffect(() => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${ADSTERRA_SCRIPT_SRC}"]`
    );
    if (existingScript) {
      return;
    }

    const script = document.createElement("script");
    script.async = true;
    script.src = ADSTERRA_SCRIPT_SRC;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");
    document.head.appendChild(script);
  }, []);

  return (
    <aside
      aria-label="Sponsored content"
      className="bg-[#FAF7F2] py-10 lg:py-12 border-t border-[#DDD4C6]/70 no-print"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="mx-auto w-full max-w-[970px] overflow-hidden rounded-[18px] border border-[#DDD4C6]/80 bg-[#F4EFE7]/60 px-4 py-5 sm:px-6">
          <p className="mb-3 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-[#7D7465]">
            Sponsored
          </p>
          <div
            id={ADSTERRA_CONTAINER_ID}
            className="flex min-h-[100px] w-full items-center justify-center overflow-x-auto"
          />
        </div>
      </div>
    </aside>
  );
}
