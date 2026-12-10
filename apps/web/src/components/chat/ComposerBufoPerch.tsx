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
  readonly restingLabel: string;
  readonly isResting: boolean;
}

export function resolveThreadBufoState(
  input: ThreadBufoStateInput,
  resolve: MessageResolver = m,
): ThreadBufoState {
  if (input.isPreparingWorktree) {
    const label = resolve(msg("Preparing worktree"));
    return { kind: "preparing", label, restingLabel: label, isResting: false };
  }
  if (input.isCompacting) {
    const label = resolve(msg("Compacting context"));
    return { kind: "compacting", label, restingLabel: label, isResting: false };
  }
  if (input.hasPendingApproval) {
    const label = resolve(msg("Waiting for approval"));
    return { kind: "approval", label, restingLabel: label, isResting: false };
  }
  if (input.hasPendingUserInput) {
    const label = resolve(msg("Waiting for input"));
    return { kind: "input", label, restingLabel: label, isResting: false };
  }
  if (input.isWorking) {
    const label = resolve(msg("Working"));
    return { kind: "working", label, restingLabel: label, isResting: false };
  }
  if (input.hasBackgroundWork) {
    const label = resolve(msg("Waiting on background work"));
    return { kind: "waiting", label, restingLabel: label, isResting: false };
  }
  if (input.isOffline) {
    const label = resolve(msg("Offline"));
    return { kind: "offline", label, restingLabel: label, isResting: true };
  }
  if (input.hasError) {
    const label = resolve(msg("Run failed"));
    return { kind: "failed", label, restingLabel: label, isResting: true };
  }
  if (input.hasPlanReady) {
    const label = resolve(msg("Plan ready"));
    return { kind: "plan", label, restingLabel: label, isResting: true };
  }
  if (input.isSnoozed) {
    const label = resolve(msg("Snoozed"));
    return { kind: "snoozed", label, restingLabel: label, isResting: true };
  }
  if (input.isSettled) {
    const label = resolve(msg("Settled"));
    return { kind: "settled", label, restingLabel: label, isResting: true };
  }
  if (input.isWoke) {
    const label = resolve(msg("Woke from snooze"));
    return { kind: "woke", label, restingLabel: label, isResting: true };
  }
  if (input.isDraft) {
    const label = resolve(msg("Ready to start"));
    return { kind: "hello", label, restingLabel: label, isResting: true };
  }
  return {
    kind: "idle",
    label: resolve(msg("Ready")),
    restingLabel: resolve(msg("Ready")),
    isResting: true,
  };
}

export function ComposerBufoPerch(props: { readonly state: ThreadBufoState }) {
  const { state } = props;
  return (
    <div
      data-slot="composer-bufo-perch"
      className="pointer-events-none absolute -top-7 right-4 z-20 flex items-end"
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

export function ThreadRestingBufoRow(props: { readonly state: ThreadBufoState }) {
  const { state } = props;
  return (
    <div
      data-chat-thread-resting-bufo="true"
      className="mx-auto flex w-full min-w-0 max-w-(--chat-content-max-width) items-center gap-2.5 px-1 pt-2 pb-1 text-2xs text-muted-foreground/75"
    >
      <span aria-hidden="true" className="h-px flex-1 bg-border/50" />
      <span className="inline-flex shrink-0 items-center gap-1.5">
        <InteractiveBufoIcon
          kind={state.kind}
          hoverKind={state.kind === "idle" ? "hello" : undefined}
          boopKinds={["hello", "done", "woke"]}
          label={state.label}
          className="size-5"
        />
        <span>{state.restingLabel}</span>
      </span>
      <span aria-hidden="true" className="h-px flex-1 bg-border/50" />
    </div>
  );
}
