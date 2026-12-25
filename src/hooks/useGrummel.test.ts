import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ACT_MS, type GrummelAct, useGrummel } from "./useGrummel";

const always = (a: GrummelAct) => () => a;

describe("useGrummel", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("visits after a quiet period and leaves again", () => {
    const onAct = vi.fn();
    const { result } = renderHook(() =>
      useGrummel({ enabled: true, paused: false, onAct, idleMs: 1000, pick: always("window") }),
    );
    expect(result.current.visit).toBeNull();
    act(() => void vi.advanceTimersByTime(1000));
    expect(result.current.visit?.act).toBe("window");
    expect(onAct).toHaveBeenCalledWith("window");
    act(() => void vi.advanceTimersByTime(ACT_MS.window));
    expect(result.current.visit).toBeNull();
  });

  it("does not visit while paused or disabled", () => {
    const { result, rerender } = renderHook(
      (p: { enabled: boolean; paused: boolean }) => useGrummel({ ...p, idleMs: 1000, pick: always("thief") }),
      { initialProps: { enabled: true, paused: true } },
    );
    act(() => void vi.advanceTimersByTime(5000));
    expect(result.current.visit).toBeNull();
    rerender({ enabled: false, paused: false });
    act(() => void vi.advanceTimersByTime(5000));
    expect(result.current.visit).toBeNull();
  });

  it("appears after every n-th draw, shortly after the winner", () => {
    const { result } = renderHook(() =>
      useGrummel({
        enabled: true,
        paused: false,
        everyNthDraw: 3,
        idleMs: 60_000,
        afterWinnerMs: 500,
        pick: always("chimney"),
      }),
    );
    for (let i = 1; i <= 2; i++) {
      act(() => void result.current.onDrawStart());
      act(() => result.current.onDrawEnd());
      act(() => void vi.advanceTimersByTime(600));
      expect(result.current.visit).toBeNull();
    }
    act(() => void result.current.onDrawStart());
    act(() => result.current.onDrawEnd());
    act(() => void vi.advanceTimersByTime(500));
    expect(result.current.visit?.act).toBe("chimney");
  });

  it("crashes the shuffle itself when the imposter act is picked", () => {
    const onAct = vi.fn();
    const { result } = renderHook(() =>
      useGrummel({ enabled: true, paused: false, onAct, everyNthDraw: 1, pick: always("imposter") }),
    );
    let imposter = false;
    act(() => {
      imposter = result.current.onDrawStart();
    });
    expect(imposter).toBe(true);
    expect(onAct).toHaveBeenCalledWith("imposter");
    act(() => result.current.onDrawEnd());
    act(() => void vi.advanceTimersByTime(5000));
    expect(result.current.visit).toBeNull();
  });
});
