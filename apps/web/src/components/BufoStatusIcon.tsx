import approvalBufo from "../assets/bufo/approval.png";
import bonkBufo from "../assets/bufo/bonk.png";
import browserBufo from "../assets/bufo/browser.png";
import builderBufo from "../assets/bufo/builder.png";
import chatBufo from "../assets/bufo/chat.gif";
import codingBufo from "../assets/bufo/coding.png";
import compactingBufo from "../assets/bufo/compacting.png";
import deviceBufo from "../assets/bufo/device.png";
import docBufo from "../assets/bufo/doc.png";
import doneBufo from "../assets/bufo/done.gif";
import editBufo from "../assets/bufo/edit.gif";
import failedBufo from "../assets/bufo/failed.gif";
import goalBufo from "../assets/bufo/goal.png";
import helloBufo from "../assets/bufo/hello.gif";
import idleBufo from "../assets/bufo/idle.png";
import inputBufo from "../assets/bufo/input.png";
import inspectBufo from "../assets/bufo/inspect.png";
import limitedBufo from "../assets/bufo/limited.png";
import offlineBufo from "../assets/bufo/offline.png";
import panicBufo from "../assets/bufo/panic.gif";
import planBufo from "../assets/bufo/plan.png";
import prBufo from "../assets/bufo/pr.png";
import preparingBufo from "../assets/bufo/preparing.gif";
import requestBufo from "../assets/bufo/request.gif";
import searchBufo from "../assets/bufo/search.png";
import settledBufo from "../assets/bufo/settled.png";
import snoozedBufo from "../assets/bufo/snoozed.png";
import subagentBufo from "../assets/bufo/subagent.png";
import terminalBufo from "../assets/bufo/terminal.png";
import thinkingBufo from "../assets/bufo/thinking.gif";
import waitingBufo from "../assets/bufo/waiting.png";
import wokeBufo from "../assets/bufo/woke.gif";
import workingBugsBufo from "../assets/bufo/working-bugs.gif";
import workingBufo from "../assets/bufo/working.gif";
import worldBufo from "../assets/bufo/world.png";
import wrenchBufo from "../assets/bufo/wrench.png";
import zapBufo from "../assets/bufo/zap.png";
import { useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";
import { SharedTooltipTrigger } from "./ui/shared-tooltip";

export const BUFO_STATUS_ASSETS = {
  working: workingBufo,
  workingTimeline: workingBugsBufo,
  goal: goalBufo,
  preparing: preparingBufo,
  compacting: compactingBufo,
  waiting: waitingBufo,
  approval: approvalBufo,
  input: inputBufo,
  request: requestBufo,
  failed: failedBufo,
  limited: limitedBufo,
  done: doneBufo,
  woke: wokeBufo,
  snoozed: snoozedBufo,
  connecting: preparingBufo,
  offline: offlineBufo,
  plan: planBufo,
  subagent: subagentBufo,
  hello: helloBufo,
  idle: idleBufo,
  settled: settledBufo,
  thinking: thinkingBufo,
  inspect: inspectBufo,
  edit: editBufo,
  search: searchBufo,
  world: worldBufo,
  browser: browserBufo,
  wrench: wrenchBufo,
  builder: builderBufo,
  coding: codingBufo,
  pr: prBufo,
  doc: docBufo,
  device: deviceBufo,
  chat: chatBufo,
  panic: panicBufo,
  bonk: bonkBufo,
  zap: zapBufo,
  terminal: terminalBufo,
} as const;

export type BufoStatusKind = keyof typeof BUFO_STATUS_ASSETS;

export function BufoStatusIcon(props: { kind: BufoStatusKind; className?: string | undefined }) {
  return (
    <img
      src={BUFO_STATUS_ASSETS[props.kind]}
      alt=""
      aria-hidden
      draggable={false}
      className={cn("inline-block shrink-0 object-contain select-none", props.className)}
    />
  );
}

const DEFAULT_BOOP_KINDS: readonly BufoStatusKind[] = ["hello", "done", "woke"];
const BOOP_DURATION_MS = 1_600;

export function InteractiveBufoIcon(props: {
  readonly kind: BufoStatusKind;
  readonly hoverKind?: BufoStatusKind | undefined;
  readonly boopKinds?: readonly BufoStatusKind[] | undefined;
  readonly label?: string | undefined;
  readonly className?: string | undefined;
  readonly buttonClassName?: string | undefined;
}) {
  const [hovered, setHovered] = useState(false);
  const [boopKind, setBoopKind] = useState<BufoStatusKind | null>(null);
  const boopIndexRef = useRef(0);
  const boopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- clears the click-boop timer on unmount
  useEffect(() => {
    return () => {
      if (boopTimerRef.current !== null) {
        clearTimeout(boopTimerRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    const kinds = props.boopKinds ?? DEFAULT_BOOP_KINDS;
    const next = kinds[boopIndexRef.current % kinds.length] ?? "hello";
    boopIndexRef.current += 1;
    setBoopKind(next);
    if (boopTimerRef.current !== null) {
      clearTimeout(boopTimerRef.current);
    }
    boopTimerRef.current = setTimeout(() => {
      boopTimerRef.current = null;
      setBoopKind(null);
    }, BOOP_DURATION_MS);
  };

  const activeKind = boopKind ?? (hovered && props.hoverKind ? props.hoverKind : props.kind);
  const icon = <BufoStatusIcon kind={activeKind} className={props.className} />;
  const triggerElement = (
    <button
      type="button"
      aria-label={props.label}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md transition-transform duration-150 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/70",
        props.buttonClassName,
      )}
    />
  );

  if (!props.label) {
    return (
      <button
        type="button"
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={cn(
          "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md transition-transform duration-150 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/70",
          props.buttonClassName,
        )}
      >
        {icon}
      </button>
    );
  }
  return (
    <SharedTooltipTrigger render={triggerElement} label={props.label}>
      {icon}
    </SharedTooltipTrigger>
  );
}
