import type { Guest, Table } from '@/types';
import { buildLotteryPersonRows } from '@/lib/storage-core';
import { getLotteryImportPageUrl, getLotteryPostMessageTargetOrigin } from '@/lib/lotteryBridge';

/** 与抽奖端 `weddingSeatingLiveSync.ts` 一致 */
export const LOTTERY_MSG_LIVE_SYNC = 'WEDDING_SEATING_SYNC';
/** 抽奖 iframe 挂载 listener 后向排座父页发送，避免首包在 Vue 就绪前丢失 */
export const LOTTERY_MSG_LIVE_SYNC_READY = 'WEDDING_SEATING_SYNC_READY';

const STORAGE_KEY = 'weddingSeats:lotteryLiveSync';

/** Trailing debounce + max wait so rapid edits (e.g. drag) still sync within a bounded delay. */
const LIVE_SYNC_WAIT_MS = 800;
const LIVE_SYNC_MAX_WAIT_MS = 2800;

/** 隐藏 iframe 内嵌抽奖页的 contentWindow；无需弹窗 */
let syncTargetWindow: Window | null = null;

/** Monotonic id per tab so the lottery iframe can ignore stale / reordered postMessages. */
let liveSyncSeq = 0;

export function readLotteryLiveSyncEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function writeLotteryLiveSyncEnabled(value: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, value ? '1' : '0');
  } catch {
    /* ignore */
  }
}

export function buildLotteryLiveSyncUrl(): string {
  const page = getLotteryImportPageUrl();
  const sep = page.includes('?') ? '&' : '?';
  const from = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000',
  );
  return `${page}${sep}liveSync=1&from=${from}&embed=1`;
}

export function registerLotteryLiveSyncTarget(win: Window | null): void {
  syncTargetWindow = win;
}

export function unregisterLotteryLiveSyncTarget(): void {
  syncTargetWindow = null;
}

/** 监听 iframe 内抽奖页 READY；返回取消函数 */
export function listenLotteryLiveSyncReady(onReady: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const targetOrigin = getLotteryPostMessageTargetOrigin();
  function onMessage(e: MessageEvent) {
    if (e.origin !== targetOrigin) return;
    if (e.data?.type !== LOTTERY_MSG_LIVE_SYNC_READY) return;
    onReady();
  }
  window.addEventListener('message', onMessage);
  return () => window.removeEventListener('message', onMessage);
}

/** 首次同步：立即推送 + 短延迟重试（每次实时读取最新快照），返回取消函数以防卸载后或关开关后仍发出旧包 */
export function postLotteryLiveSyncWithRetry(
  getSnapshot: () => { guests: Guest[]; tables: Table[] },
  delaysMs: number[] = [0, 600, 1800],
): () => void {
  if (typeof window === 'undefined') return () => {};
  const timerIds: number[] = [];
  let cancelled = false;

  const sendCurrent = () => {
    if (cancelled) return;
    const { guests, tables } = getSnapshot();
    postLotteryLiveSync(guests, tables);
  };

  for (const ms of delaysMs) {
    if (ms === 0) {
      sendCurrent();
    } else {
      timerIds.push(window.setTimeout(sendCurrent, ms));
    }
  }

  return () => {
    cancelled = true;
    for (const id of timerIds) {
      window.clearTimeout(id);
    }
    timerIds.length = 0;
  };
}

/**
 * 向隐藏 iframe 内的抽奖页推送当前名单（合并同步，保留抽奖端删除与中奖项）。
 * 附带单调递增的 `seq`，供 iframe 侧忽略乱序或重复的 postMessage。
 * `guestCount` 与 `persons.length` 一致（有效姓名行）。`plannerGuestTotal` 为座位规划里宾客条数（含被过滤的空白名）。
 * `tableCount` 为餐桌数量。`sentAt` 为发送端 `Date.now()`，供 iframe 估算投递延迟（仅调试）。
 */
export function postLotteryLiveSync(guests: Guest[], tables: Table[]): void {
  if (typeof window === 'undefined' || !syncTargetWindow) return;
  try {
    if (syncTargetWindow.closed) {
      unregisterLotteryLiveSyncTarget();
      return;
    }
  } catch {
    /* cross-origin or restricted Window — still attempt postMessage below */
  }
  const targetOrigin = getLotteryPostMessageTargetOrigin();
  const persons = buildLotteryPersonRows(guests, tables);
  const seq = ++liveSyncSeq;
  const guestCount = persons.length;
  const plannerGuestTotal = guests.length;
  const tableCount = tables.length;
  const sentAt = Date.now();
  try {
    syncTargetWindow.postMessage(
      {
        type: LOTTERY_MSG_LIVE_SYNC,
        persons,
        seq,
        guestCount,
        plannerGuestTotal,
        tableCount,
        sentAt,
      },
      targetOrigin,
    );
  } catch {
    unregisterLotteryLiveSyncTarget();
  }
}

/**
 * Coalesces rapid `schedule()` calls: fires after idle `LIVE_SYNC_WAIT_MS`, or at latest
 * `LIVE_SYNC_MAX_WAIT_MS` after the first pending call in a burst. Uses refs via `getGuestsAndTables`.
 */
export function createLotteryLiveSyncScheduler(getGuestsAndTables: () => { guests: Guest[]; tables: Table[] }) {
  /** DOM timer ids are `number`; Node ambient types use `Timeout` — keep `number` in this client-only path. */
  let waitTimer: number | null = null;
  let maxTimer: number | null = null;

  function clearTimers(): void {
    if (waitTimer !== null) {
      window.clearTimeout(waitTimer);
      waitTimer = null;
    }
    if (maxTimer !== null) {
      window.clearTimeout(maxTimer);
      maxTimer = null;
    }
  }

  function flush(): void {
    clearTimers();
    const { guests, tables } = getGuestsAndTables();
    postLotteryLiveSync(guests, tables);
  }

  return {
    schedule(): void {
      if (waitTimer !== null) window.clearTimeout(waitTimer);
      waitTimer = window.setTimeout(flush, LIVE_SYNC_WAIT_MS);

      if (maxTimer === null) {
        maxTimer = window.setTimeout(flush, LIVE_SYNC_MAX_WAIT_MS);
      }
    },
    cancel(): void {
      clearTimers();
    },
  };
}
