import { useId } from "react";
import { Sheet } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { APP_CONFIG } from "@/config";
import type { AddResult } from "@/hooks/useParticipants";
import type { Slide } from "@/hooks/useSlideshow";
import { ParticipantsPanel } from "./ParticipantsPanel";
import { SlideshowPanel } from "./SlideshowPanel";

export type SetupTab = "names" | "photos";

interface SetupSheetProps {
  open: boolean;
  tab: SetupTab;
  onTabChange: (tab: SetupTab) => void;
  onOpenChange: (open: boolean) => void;
  names: readonly string[];
  drawn: readonly string[];
  onAdd: (name: string) => AddResult;
  onRemove: (name: string) => void;
  onResetRound: () => void;
  onExport: () => void;
  onImport: (file: File) => Promise<number>;
  slides: readonly Slide[];
  onAddSlides: (files: Iterable<File>) => number;
  onRemoveSlide: (id: string) => void;
  grummelEnabled: boolean;
  onToggleGrummel: () => void;
}

const TABS: { id: SetupTab; label: string }[] = [
  { id: "names", label: "Names" },
  { id: "photos", label: "Photos" },
];

/** Side drawer with the participant list and the slideshow photos. */
export function SetupSheet(props: SetupSheetProps) {
  const baseId = useId();
  return (
    <Sheet
      open={props.open}
      onOpenChange={props.onOpenChange}
      title="Set up the draw"
      description="Everything stays in this browser – nothing is uploaded."
    >
      <div
        role="tablist"
        aria-label="Setup sections"
        className="mb-6 grid grid-cols-2 gap-1 rounded-full bg-white/[0.06] p-1"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`${baseId}-${t.id}-tab`}
            aria-selected={props.tab === t.id}
            aria-controls={`${baseId}-${t.id}-panel`}
            onClick={() => props.onTabChange(t.id)}
            className={cn(
              "h-9 rounded-full text-sm font-medium transition",
              props.tab === t.id ? "bg-snow text-night-950 shadow" : "text-snow/70 hover:text-snow",
            )}
          >
            {t.label}
            {t.id === "names" && ` · ${props.names.length + props.drawn.length}`}
            {t.id === "photos" && props.slides.length > 0 && ` · ${props.slides.length}`}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${baseId}-${props.tab}-panel`} aria-labelledby={`${baseId}-${props.tab}-tab`}>
        {props.tab === "names" ? (
          <ParticipantsPanel
            names={props.names}
            drawn={props.drawn}
            onAdd={props.onAdd}
            onRemove={props.onRemove}
            onResetRound={props.onResetRound}
            onExport={props.onExport}
            onImport={props.onImport}
          />
        ) : (
          <SlideshowPanel slides={props.slides} onAdd={props.onAddSlides} onRemove={props.onRemoveSlide} />
        )}
      </div>
      <div className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
        <div>
          <p id={`${baseId}-grummel-label`} className="font-medium">
            Grummel visits
          </p>
          <p className="mt-0.5 text-sm text-snow/55">
            Every {APP_CONFIG.grummel.everyNthDraw}th draw and after {APP_CONFIG.grummel.idleMs / 60000} quiet minutes
            he gets up to mischief.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={props.grummelEnabled}
          aria-labelledby={`${baseId}-grummel-label`}
          onClick={props.onToggleGrummel}
          className={cn(
            "relative h-7 w-12 shrink-0 rounded-full transition-colors",
            props.grummelEnabled ? "bg-[#7d5aa6]" : "bg-white/20",
          )}
        >
          <span
            className={cn(
              "absolute top-1 left-1 size-5 rounded-full bg-snow shadow transition-transform",
              props.grummelEnabled && "translate-x-5",
            )}
          />
        </button>
      </div>
    </Sheet>
  );
}
