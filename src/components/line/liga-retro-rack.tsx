"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { JerseyModelStatus } from "./liga-retro-model";
import styles from "./liga-retro.module.css";

const JerseyModel = dynamic(() => import("./liga-retro-model").then((module) => module.JerseyModel), { ssr: false });
const maxTurn = Math.PI / 9;

type Garment = {
  number: string;
  label: string;
  detail: string;
  front: string;
  back: string;
  jerseyHref: string;
  lookHref: string;
};

export function LigaRetroRack({ garments, initialIndex }: { garments: Garment[]; initialIndex: number }) {
  const id = useId();
  const [selected, setSelected] = useState(initialIndex);
  const [angle, setAngle] = useState(0);
  const [showingBack, setShowingBack] = useState(false);
  const [loadModel, setLoadModel] = useState(false);
  const [modelStatus, setModelStatus] = useState<JerseyModelStatus | null>(null);
  const view = useRef<HTMLDivElement>(null);
  const tabs = useRef<Array<HTMLAnchorElement | null>>([]);
  const drag = useRef<{ id: number; x: number; y: number; angle: number } | null>(null);
  const garment = garments[selected];
  const ready = modelStatus?.front === garment.front && (!showingBack || modelStatus.backReady);
  const angled = Math.abs(angle) > 0.001;

  useEffect(() => {
    const element = view.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setLoadModel(true);
      observer.disconnect();
    }, { rootMargin: "100px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function select(index: number) {
    if (index !== selected) setModelStatus(null);
    setSelected(index);
    showSide(false);
  }

  function showSide(back: boolean) {
    drag.current = null;
    setShowingBack(back);
    setAngle(0);
  }

  function navigate(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % garments.length; break;
      case "ArrowLeft": next = (index + garments.length - 1) % garments.length; break;
      case "Home": next = 0; break;
      case "End": next = garments.length - 1; break;
      case " ":
        event.preventDefault();
        select(index);
        return;
      default: return;
    }
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  }

  function startTurn(event: PointerEvent<HTMLDivElement>) {
    if (!ready || !event.isPrimary || event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, angle };
    // Mouse users can turn the jersey without leaving the stage as their pointer moves.
    // Touch users can still scroll vertically until they make a horizontal gesture.
    if (event.pointerType === "mouse") event.currentTarget.setPointerCapture(event.pointerId);
  }

  function turn(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    const x = event.clientX - start.x;
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      if (Math.abs(x) < Math.max(7, Math.abs(event.clientY - start.y))) return;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    setAngle(Math.max(-maxTurn, Math.min(maxTurn, start.angle + x / 180)));
  }

  function endTurn(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    setAngle(0);
  }

  return (
    <div className={styles.rack}>
      <div role="tablist" aria-label="Liga Retro jersey rack" className={styles.rail}>
        {garments.map((item, index) => (
          <a
            key={item.number}
            ref={(node) => { tabs.current[index] = node; }}
            id={id + "-jersey-" + index}
            role="tab"
            href={item.lookHref}
            aria-selected={index === selected}
            aria-controls={id + "-preview"}
            tabIndex={index === selected ? 0 : -1}
            className={styles.hanger}
            onKeyDown={(event) => navigate(event, index)}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              select(index);
            }}
          >
            <Image src={item.front} alt="" width={1088} height={1450} sizes="(max-width: 660px) 15vw, 112px" draggable={false} />
            <span className={styles.number}>{item.number}</span>{" "}
            <span className={styles.swatchName}>{item.label}</span>
          </a>
        ))}
      </div>

      <div id={id + "-preview"} role="tabpanel" aria-labelledby={id + "-jersey-" + selected} className={styles.panel}>
        <div className={styles.studio}>
          <div role="group" aria-label="Garment view" className={styles.viewControls}>
            <button type="button" aria-pressed={!showingBack && !angled} onClick={() => showSide(false)}>Front</button>
            <button type="button" aria-pressed={showingBack && !angled} onClick={() => showSide(true)}>Back</button>
            {ready && <button type="button" aria-pressed={angled} onClick={() => setAngle(angled ? 0 : maxTurn)}>Angle</button>}
            {ready && <span>Drag to turn</span>}
          </div>
          <div
            ref={view}
            role="img"
            aria-label={garment.label + " jersey, " + (showingBack ? "back" : "front") + " view" + (angled ? " at an angle" : "")}
            className={styles.stage}
            data-renderer={ready ? "webgl" : "image"}
            onPointerDown={startTurn}
            onPointerMove={turn}
            onPointerUp={endTurn}
            onPointerCancel={endTurn}
            onLostPointerCapture={endTurn}
            onPointerLeave={(event) => {
              if (!event.currentTarget.hasPointerCapture(event.pointerId)) endTurn(event);
            }}
          >
            <Image
              key={showingBack ? garment.back : garment.front}
              src={showingBack ? garment.back : garment.front}
              alt=""
              width={1088}
              height={1450}
              sizes="(max-width: 660px) 72vw, 470px"
              draggable={false}
              className={styles.photo}
            />
            {loadModel && (
              <JerseyModel front={garment.front} back={garment.back} angle={angle} showingBack={showingBack} onReady={setModelStatus} />
            )}
          </div>
        </div>

        <div key={garment.number} className={styles.details}>
          <h3>{garment.label}</h3>
          <div className={styles.summary}>
            <p>{garment.detail}</p>
            <div className={styles.actions}>
              <Link href={garment.jerseyHref} className={styles.primary}>View jersey <ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link href={garment.lookHref} className={styles.secondary}>Shop the look <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
