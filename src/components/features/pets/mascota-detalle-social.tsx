"use client";

import { useCallback, useEffect, useState } from "react";
import {
  BookOpenText,
  Heart,
  Laugh,
  MessageSquarePlus,
  Send,
  ThumbsUp,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ReactionKey = "like" | "divierte" | "tierno" | "historia";

type Stored = {
  counts: Record<ReactionKey, number>;
  active: Record<ReactionKey, boolean>;
  comments: { id: string; text: string }[];
};

const defaultStored = (): Stored => ({
  counts: { like: 0, divierte: 0, tierno: 0, historia: 0 },
  active: { like: false, divierte: false, tierno: false, historia: false },
  comments: [],
});

function storageKey(mascotaId: string) {
  return `petapp-mascota-social-${mascotaId}`;
}

type MascotaDetalleSocialProps = {
  mascotaId: string;
  /** En la tarjeta del listado: solo reacciones (sin comentarios). */
  showComments?: boolean;
  /** Botones más chicos en la grilla. */
  compact?: boolean;
};

export function MascotaDetalleSocial({
  mascotaId,
  showComments = true,
  compact = false,
}: MascotaDetalleSocialProps) {
  const [active, setActive] = useState<Record<ReactionKey, boolean>>(
    () => defaultStored().active
  );
  const [counts, setCounts] = useState<Record<ReactionKey, number>>(
    () => defaultStored().counts
  );
  const [comments, setComments] = useState<{ id: string; text: string }[]>([]);
  const [showComment, setShowComment] = useState(false);
  const [draft, setDraft] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey(mascotaId));
      if (raw) {
        const d = JSON.parse(raw) as Partial<Stored>;
        if (d.counts && d.active) {
          const base = defaultStored();
          setCounts({ ...base.counts, ...d.counts });
          setActive({ ...base.active, ...d.active });
        }
        if (Array.isArray(d.comments)) setComments(d.comments);
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, [mascotaId]);

  useEffect(() => {
    if (!showComments) return;
    if (typeof window === "undefined") return;
    if (window.location.hash === "#comentarios") {
      setShowComment(true);
    }
  }, [showComments]);

  useEffect(() => {
    if (!hydrated) return;
    const payload: Stored = { counts, active, comments };
    try {
      localStorage.setItem(storageKey(mascotaId), JSON.stringify(payload));
    } catch {
      /* ignore */
    }
  }, [mascotaId, hydrated, counts, active, comments]);

  const toggle = useCallback((key: ReactionKey) => {
    setActive((prev) => {
      const nextOn = !(prev[key] ?? false);
      setCounts((c) => ({
        ...c,
        [key]: Math.max(0, (c[key] ?? 0) + (nextOn ? 1 : -1)),
      }));
      return { ...prev, [key]: nextOn };
    });
  }, []);

  const submitComment = useCallback(() => {
    const t = draft.trim();
    if (!t) return;
    setComments((list) => [...list, { id: crypto.randomUUID(), text: t }]);
    setDraft("");
  }, [draft]);

  const reactionBtn = (
    key: ReactionKey,
    label: string,
    Icon: LucideIcon,
    opts?: { fillWhenActive?: boolean }
  ) => {
    const on = active[key] ?? false;
    const count = counts[key] ?? 0;
    return (
      <button
        type="button"
        key={key}
        onClick={() => toggle(key)}
        aria-label={
          count > 0 ? `${label}, ${count} reacciones` : label
        }
        aria-pressed={on}
        className={cn(
          "inline-flex min-h-[2.75rem] shrink-0 flex-col items-center justify-center gap-0.5 rounded-lg border-0 bg-transparent px-1 py-0.5 sm:min-h-[3.25rem] sm:px-1.5 sm:py-1",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        )}
      >
        <Icon
          className={cn(
            "shrink-0",
            compact ? "size-[1.125rem] sm:size-5" : "size-5 sm:size-6",
            on ? "text-primary" : "text-muted-foreground",
            opts?.fillWhenActive && on && "fill-primary"
          )}
          strokeWidth={on ? 2.25 : 2}
          aria-hidden
        />
        <span
          className={cn(
            "flex min-h-[0.875rem] w-full min-w-[2.5ch] max-w-full shrink-0 items-center justify-center tabular-nums leading-none text-muted-foreground sm:min-h-4 sm:min-w-[3ch]",
            compact ? "text-[10px] sm:text-xs" : "text-xs sm:text-sm"
          )}
          aria-hidden
        >
          <span className={count === 0 ? "opacity-0" : undefined}>
            {count > 0 ? count : "0"}
          </span>
        </span>
      </button>
    );
  };

  return (
    <div
      id={showComments ? "comentarios" : undefined}
      className="flex w-full flex-col"
    >
      <div
        className="-mt-px flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-2 sm:-mt-0.5 sm:gap-x-3 sm:gap-y-2 md:gap-x-4"
        role="group"
        aria-label="Reacciones"
      >
        {reactionBtn("like", "Like", ThumbsUp)}
        {reactionBtn("divierte", "Me divierte", Laugh)}
        {reactionBtn("tierno", "Qué tierno", Heart, { fillWhenActive: true })}
        {reactionBtn("historia", "Historia", BookOpenText)}
      </div>

      {showComments ? (
        <div
          className={cn(
            "mt-0.5 flex w-full flex-col gap-3 sm:mt-1",
            compact && "mt-0.5 gap-2.5"
          )}
        >
          <Button
            type="button"
            variant="outline"
            className="w-full shrink-0"
            onClick={() => setShowComment((s) => !s)}
            aria-expanded={showComment}
          >
            <MessageSquarePlus className="size-4" aria-hidden />
            Comentar
          </Button>

          {showComment ? (
            <div className="flex flex-col gap-3">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={4}
                placeholder="Escribí un comentario…"
                className="min-h-[5.5rem] w-full resize-y rounded-xl border border-input bg-background px-3 py-2.5 text-sm shadow-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
              />
              <Button
                type="button"
                className="w-full shrink-0"
                onClick={submitComment}
                disabled={!draft.trim()}
              >
                <Send className="size-4" aria-hidden />
                Publicar
              </Button>
              {comments.length > 0 ? (
                <ul className="max-h-52 space-y-2 overflow-y-auto rounded-xl border border-border/40 bg-muted/20 p-2 text-sm">
                  {comments.map((c) => (
                    <li
                      key={c.id}
                      className="rounded-lg bg-card px-3 py-2 text-foreground ring-1 ring-border/60"
                    >
                      {c.text}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
