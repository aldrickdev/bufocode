import { mSource, msg } from "gt-react";
import type { MessageResolver } from "~/i18n/messages";
import { type BufoStatusKind, HoverBufoIcon } from "../BufoStatusIcon";

export interface ThreadBufoStateInput {
  readonly isDraft: boolean;
  readonly isPreparingWorktree: boolean;
  readonly isCompacting: boolean;
  readonly hasPendingApproval: boolean;
  readonly hasPendingUserInput: boolean;
  readonly isWorking: boolean;
  readonly hasBackgroundWork: boolean;
  readonly isOffline: boolean;
  readonly hasError: boolean;
  readonly hasPlanReady: boolean;
  readonly isSnoozed: boolean;
  readonly isSettled: boolean;
  readonly isWoke: boolean;
}

export interface ThreadBufoState {
  readonly kind: BufoStatusKind;
  readonly hoverKind: BufoStatusKind;
  readonly label: string;
}

export function resolveThreadBufoState(
  input: ThreadBufoStateInput,
  resolve: MessageResolver = mSource,
): ThreadBufoState {
  if (input.isPreparingWorktree) {
    return {
      kind: "preparing",
      hoverKind: "builder",
      label: resolve(msg("Preparing worktree")),
    };
  }
  if (input.isCompacting) {
    return {
      kind: "compacting",
      hoverKind: "zap",
      label: resolve(msg("Compacting context")),
    };
  }
  if (input.hasPendingApproval) {
    return {
      kind: "approval",
      hoverKind: "request",
      label: resolve(msg("Waiting for approval")),
    };
  }
  if (input.hasPendingUserInput) {
    return {
      kind: "input",
      hoverKind: "chat",
      label: resolve(msg("Waiting for input")),
    };
  }
  if (input.isWorking) {
    return {
      kind: "working",
      hoverKind: "workingTimeline",
      label: resolve(msg("Working")),
    };
  }
  if (input.hasBackgroundWork) {
    return {
      kind: "waiting",
      hoverKind: "inspect",
      label: resolve(msg("Waiting on background work")),
    };
  }
  if (input.isOffline) {
    return {
      kind: "offline",
      hoverKind: "bonk",
      label: resolve(msg("Offline")),
    };
  }
  if (input.hasError) {
    return {
      kind: "failed",
      hoverKind: "bonk",
      label: resolve(msg("Run failed")),
    };
  }
  if (input.hasPlanReady) {
    return {
      kind: "plan",
      hoverKind: "done",
      label: resolve(msg("Plan ready")),
    };
  }
  if (input.isSnoozed) {
    return {
      kind: "snoozed",
      hoverKind: "woke",
      label: resolve(msg("Snoozed")),
    };
  }
  if (input.isSettled) {
    return {
      kind: "settled",
      hoverKind: "done",
      label: resolve(msg("Settled")),
    };
  }
  if (input.isWoke) {
    return {
      kind: "woke",
      hoverKind: "hello",
      label: resolve(msg("Woke from snooze")),
    };
  }
  if (input.isDraft) {
    return {
      kind: "idle",
      hoverKind: "chat",
      label: resolve(msg("Ready to start")),
    };
  }
  return {
    kind: "idle",
    hoverKind: "hello",
    label: resolve(msg("Ready")),
  };
}

export function ComposerBufoPerch(props: { readonly state: ThreadBufoState }) {
  const { state } = props;
  return (
    <div
      data-slot="composer-bufo-perch"
      className="pointer-events-none absolute -top-7 left-4 z-20 flex items-end"
    >
      <HoverBufoIcon
        kind={state.kind}
        hoverKind={state.hoverKind}
        label={state.label}
        className="size-7 drop-shadow-xs"
        wrapperClassName="pointer-events-auto"
      />
    </div>
  );
}
