"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./icons";
import { useCountUp } from "../lib/use-count-up";
import { monthOverMonth, type MonthSummary } from "../lib/analytics";
import type { Member } from "../lib/types";

const egp = (n: number, digits = 0) =>
  n.toLocaleString("en", { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** Month-by-month spending: a bar per month, tap or swipe to open one. */
export function MonthsCard({ history, members, currentUserId }: { history: MonthSummary[]; members: Member[]; currentUserId: string }) {
  const [index, setIndex] = useState(Math.max(0, history.length - 1));
  const [dir, setDir] = useState<"left" | "right" | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const swipeRef = useRef<{ x: number; y: number } | null>(null);

  // Stay on the newest month when data arrives later.
  useEffect(() => {
    setIndex(Math.max(0, history.length - 1));
  }, [history.length]);

  // Keep the selected bar in view.
  useEffect(() => {
    const strip = stripRef.current;
    const bar = strip?.querySelector<HTMLElement>(`[data-month-index="${index}"]`);
    if (strip && bar) {
      const target = bar.offsetLeft - strip.clientWidth / 2 + bar.clientWidth / 2;
      strip.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
    }
  }, [index]);

  const month = history[index];
  const max = useMemo(() => Math.max(1, ...history.map((m) => m.personal)), [history]);
  const shown = useCountUp(month?.personal ?? 0);
  const change = monthOverMonth(history, index);

  if (!month) return null;

  const go = (next: number) => {
    if (next < 0 || next >= history.length || next === index) return;
    setDir(next > index ? "left" : "right");
    setIndex(next);
  };

  const prev = history[index - 1];
  const isCurrent = index === history.length - 1;
  const campusPct = month.personal ? Math.round((month.campus / month.personal) * 100) : 0;
  const nameOf = (id: string) => members.find((m) => m.user_id === id)?.display_name ?? "Someone";
  const payers = Object.entries(month.paidBy).sort((a, b) => b[1] - a[1]);

  return (
    <section
      className="months-card no-swipe"
      aria-label="Spending by month"
      onTouchStart={(e) => {
        if ((e.target as HTMLElement).closest(".months-strip")) return;
        const t = e.touches[0];
        swipeRef.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(e) => {
        const s = swipeRef.current;
        swipeRef.current = null;
        if (!s) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - s.x;
        if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(t.clientY - s.y) * 1.5) return;
        go(dx < 0 ? index + 1 : index - 1);
      }}
    >
      <header className="months-head">
        <h3 className="months-title">Monthly spending</h3>
        <div className="months-nav">
          <button type="button" className="months-arrow" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous month">
            <Icon name="chevronLeft" size={18} strokeWidth={2.2} />
          </button>
          <button type="button" className="months-arrow" onClick={() => go(index + 1)} disabled={isCurrent} aria-label="Next month">
            <Icon name="chevronRight" size={18} strokeWidth={2.2} />
          </button>
        </div>
      </header>

      <div className={`months-figure ${dir ? `months-from-${dir}` : ""}`} key={month.key}>
        <span className="months-label">
          {month.longLabel}
          {isCurrent && <span className="months-sofar"> so far</span>}
        </span>
        <div className="months-amount">
          <span className="months-cur">EGP</span>
          {egp(shown)}
        </div>
        <span className="months-sub">
          {month.rides === 0
            ? "No rides this month"
            : `Your share of ${month.rides} ${month.rides === 1 ? "ride" : "rides"} over ${month.daysRidden} ${month.daysRidden === 1 ? "day" : "days"}`}
        </span>
        {isCurrent && prev ? (
          <span className="months-change neutral">
            {prev.shortLabel} was EGP {egp(prev.personal)}
          </span>
        ) : (
          change !== null &&
          prev && (
            <span className={`months-change ${change > 0 ? "up" : "down"}`}>
              {change > 0 ? "+" : "−"}
              {Math.abs(Math.round(change * 100))}% vs {prev.shortLabel}
            </span>
          )
        )}
      </div>

      <div className="months-strip no-swipe" ref={stripRef} role="tablist" aria-label="Pick a month">
        {history.map((m, i) => (
          <button
            key={m.key}
            type="button"
            role="tab"
            aria-selected={i === index}
            data-month-index={i}
            className={`months-bar-btn ${i === index ? "active" : ""}`}
            onClick={() => go(i)}
          >
            <span className="months-bar-track">
              <span className="months-bar-fill" style={{ height: `${Math.max(3, (m.personal / max) * 100)}%`, animationDelay: `${i * 40}ms` }} />
            </span>
            <span className="months-bar-val">{m.personal ? egp(m.personal) : "0"}</span>
            <span className="months-bar-name">
              {m.shortLabel}
              {m.month === 0 || i === 0 ? ` ’${String(m.year).slice(2)}` : ""}
            </span>
          </button>
        ))}
      </div>

      {month.rides > 0 && (
        <div className={`months-details ${dir ? `months-from-${dir}` : ""}`} key={`d-${month.key}`}>
          <div className="months-split">
            <div className="months-split-bar" aria-hidden="true">
              <span className="months-split-campus" style={{ width: `${campusPct}%` }} />
            </div>
            <div className="months-split-legend">
              <span>
                <Icon name="toCampus" size={15} strokeWidth={2.2} /> To campus <b>EGP {egp(month.campus)}</b>
              </span>
              <span>
                <Icon name="toHome" size={15} strokeWidth={2.2} /> Back home <b>EGP {egp(month.home)}</b>
              </span>
            </div>
          </div>

          <dl className="months-stats">
            <div>
              <dt>Per day ridden</dt>
              <dd>EGP {egp(month.perDay)}</dd>
            </div>
            <div>
              <dt>Both of you</dt>
              <dd>EGP {egp(month.groupTotal)}</dd>
            </div>
            <div>
              <dt>Shared rides</dt>
              <dd>{month.sharedRides}</dd>
            </div>
            <div>
              <dt>Your solo rides</dt>
              <dd>{month.soloRides}</dd>
            </div>
          </dl>

          {payers.length > 0 && (
            <p className="months-payers">
              {payers.map(([id, amt], i) => (
                <span key={id}>
                  {i > 0 && " · "}
                  <b>{id === currentUserId ? "You" : nameOf(id)}</b> paid EGP {egp(amt)}
                </span>
              ))}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
