import type { ReactNode } from "react";
import { BrowserFrame, Phone } from "@/components/scenes/devices";
import type { RealProject } from "@/lib/projects";

/**
 * A real website or app inside its device, lit by its own colours.
 * In a film it stands right of the caption; in a `card` it fills the picture.
 */
export function Screen({
  project,
  poster,
  card,
  children,
}: {
  project: RealProject;
  poster: string;
  card?: boolean;
  /** The recording. */
  children: ReactNode;
}) {
  const phone = project.device === "phone";
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#070922]">
      <img src={poster} alt="" className="absolute inset-0 w-full h-full object-cover scale-125 blur-3xl opacity-35" />
      <div
        className="absolute inset-0"
        style={{ background: `radial-gradient(circle at ${card ? "50% 40%" : "72% 45%"}, ${project.glow}, transparent 62%)` }}
      />
      {card ? (
        <div className={`absolute left-1/2 -translate-x-1/2 ${phone ? "top-[9%] w-[36%] sm:w-[34%]" : "top-[10%] w-[86%]"}`}>
          <Device project={project}>{children}</Device>
        </div>
      ) : (
        <div className={phone ? "film-screen-phone" : "film-screen-web"}>
          <div className="film-deal">
            <Device project={project}>{children}</Device>
          </div>
        </div>
      )}
    </div>
  );
}

function Device({ project, children }: { project: RealProject; children: ReactNode }) {
  return project.device === "phone" ? <Phone>{children}</Phone> : <BrowserFrame address={project.address}>{children}</BrowserFrame>;
}
