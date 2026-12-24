import { onBeforeUnmount, ref } from "vue";
import { useSettings } from "./useSettings";

/**
 * Drives an intro screen through numbered stages.
 * `play([0, 700, 1900])` sets stage 1 now, stage 2 at 700ms, stage 3 at 1900ms,
 * then fades the intro out and emits `open`. With animations off it opens immediately.
 * The page under the intro stays mounted, so the fade reveals it instead of cutting to a blank screen.
 */
export function useIntro(emitOpen: () => void) {
  const { animations } = useSettings();
  const stage = ref(0);
  const leaving = ref(false);
  const timers: number[] = [];

  function finish() {
    if (leaving.value) return;
    if (!animations.value) {
      emitOpen();
      return;
    }
    leaving.value = true;
    emitOpen();
  }

  function play(stageStarts: number[], hold = 900) {
    if (stage.value > 0 || leaving.value || timers.length) return;
    if (!animations.value) {
      emitOpen();
      return;
    }
    stageStarts.forEach((t, i) =>
      timers.push(window.setTimeout(() => (stage.value = i + 1), t)),
    );
    const end = stageStarts[stageStarts.length - 1] + hold;
    timers.push(window.setTimeout(finish, end));
  }

  onBeforeUnmount(() => timers.forEach(clearTimeout));

  return { stage, leaving, play, finish };
}
