import { msg } from "gt-react";
import { m, type MessageResolver } from "~/i18n/messages";
import { type BufoStatusKind, InteractiveBufoIcon } from "../BufoStatusIcon";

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
  readonly label: string;
  readonly isResting: boolean;
}

export function resolveThreadBufoState(
  input: ThreadBufoStateInput,
  resolve: MessageResolver = m,
): ThreadBufoState {
  if (input.isPreparingWorktree) {
    return { kind: "preparing", label: resolve(msg("Preparing worktree")), isResting: false };
  }
  if (input.isCompacting) {
    return { kind: "compacting", label: resolve(msg("Compacting context")), isResting: false };
  }
  if (input.hasPendingApproval) {
    return { kind: "approval", label: resolve(msg("Waiting for approval")), isResting: false };
  }
  if (input.hasPendingUserInput) {
    return { kind: "input", label: resolve(msg("Waiting for input")), isResting: false };
  }
  if (input.isWorking) {
    return { kind: "working", label: resolve(msg("Working")), isResting: false };
  }
  if (input.hasBackgroundWork) {
    return {
      kind: "waiting",
      label: resolve(msg("Waiting on background work")),
      isResting: false,
    };
  }
  if (input.isOffline) {
    return { kind: "offline", label: resolve(msg("Offline")), isResting: true };
  }
  if (input.hasError) {
    return { kind: "failed", label: resolve(msg("Run failed")), isResting: true };
  }
  if (input.hasPlanReady) {
    return { kind: "plan", label: resolve(msg("Plan ready")), isResting: true };
  }
  if (input.isSnoozed) {
    return { kind: "snoozed", label: resolve(msg("Snoozed")), isResting: true };
  }
  if (input.isSettled) {
    return { kind: "settled", label: resolve(msg("Settled")), isResting: true };
  }
  if (input.isWoke) {
    return { kind: "woke", label: resolve(msg("Woke from snooze")), isResting: true };
  }
  if (input.isDraft) {
    return { kind: "hello", label: resolve(msg("Ready to start")), isResting: true };
  }
  return {
    kind: "idle",
    label: resolve(msg("Ready")),
    isResting: true,
  };
}

export function ComposerBufoPerch(props: { readonly state: ThreadBufoState }) {
  const { state } = props;
  return (
    <div
      data-slot="composer-bufo-perch"
      className="pointer-events-none absolute -top-7 left-4 z-20 flex items-end"
    >
      <InteractiveBufoIcon
        kind={state.kind}
        hoverKind={state.isResting ? "hello" : undefined}
        boopKinds={state.isResting ? ["hello", "done", "woke"] : ["done", "hello", "zap"]}
        label={state.label}
        className="size-7 drop-shadow-xs"
        buttonClassName="pointer-events-auto"
      />
    </div>
  );
}
