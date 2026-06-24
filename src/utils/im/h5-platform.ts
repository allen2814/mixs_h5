import { showToast, showLoadingToast, closeToast, showImagePreview } from 'vant';

type UniHandler = (...args: any[]) => void;

const uniEventMap = new Map<string, Set<UniHandler>>();
const keyboardHandlers = new Set<(res: { height: number }) => void>();

export function getSystemInfoSync() {
  const vv = window.visualViewport;
  const safeBottom = vv ? Math.max(0, window.innerHeight - vv.height - vv.offsetTop) : 0;
  return {
    windowWidth: window.innerWidth,
    windowHeight: window.innerHeight,
    screenHeight: window.screen.height,
    safeArea: {
      bottom: window.innerHeight - safeBottom,
    },
  };
}

function createSelectorQuery() {
  let selector = '';
  let rectCallback: ((rect: DOMRect | null) => void) | null = null;

  const query = {
    select(sel: string) {
      selector = sel;
      return query;
    },
    boundingClientRect(callback?: (rect: DOMRect | null) => void) {
      rectCallback = callback ?? null;
      return query;
    },
    exec(cb?: (res: Array<DOMRect | null | DOMRect[]>) => void) {
      const element = selector ? document.querySelector(selector) : null;
      const rect = element?.getBoundingClientRect() ?? null;
      rectCallback?.(rect);
      cb?.([rect]);
    },
  };

  return query;
}

function pageScrollTo(options: { scrollTop: number; duration?: number }) {
  return new Promise<void>((resolve) => {
    window.scrollTo({ top: options.scrollTop, behavior: options.duration ? 'smooth' : 'auto' });
    resolve();
  });
}

function chooseImage(options?: { count?: number; sourceType?: string[] }) {
  return new Promise<{ tempFilePaths: string[]; tempFiles: Array<{ path: string; file: File }> }>((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    if (options?.sourceType?.includes('camera') && !options?.sourceType?.includes('album')) {
      input.capture = 'environment';
    }
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) {
        reject({ errMsg: 'chooseImage:fail cancel' });
        return;
      }
      const path = URL.createObjectURL(file);
      resolve({ tempFilePaths: [path], tempFiles: [{ path, file }] });
    };
    input.oncancel = () => reject({ errMsg: 'chooseImage:fail cancel' });
    input.click();
  });
}

function chooseMessageFile() {
  return new Promise<{ tempFiles: Array<{ name: string; size: number; path: string; file: File }> }>((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) {
        reject({ errMsg: 'chooseMessageFile:fail cancel' });
        return;
      }
      const path = URL.createObjectURL(file);
      resolve({
        tempFiles: [{ name: file.name, size: file.size, path, file }],
      });
    };
    input.oncancel = () => reject({ errMsg: 'chooseMessageFile:fail cancel' });
    input.click();
  });
}

interface RecorderStopResult {
  tempFilePath: string;
  duration: number;
  file?: File;
}

class H5RecorderManager {
  private mediaRecorder: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private chunks: Blob[] = [];
  private startTime = 0;
  private stopHandler: ((res: RecorderStopResult) => void) | null = null;
  private errorHandler: ((err: any) => void) | null = null;

  start(_options?: Record<string, unknown>) {
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        this.stream = stream;
        this.chunks = [];
        this.startTime = Date.now();
        this.mediaRecorder = new MediaRecorder(stream);
        this.mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) this.chunks.push(event.data);
        };
        this.mediaRecorder.onstop = () => {
          const blob = new Blob(this.chunks, { type: this.mediaRecorder?.mimeType || 'audio/webm' });
          const file = new File([blob], `audio-${Date.now()}.webm`, { type: blob.type });
          const tempFilePath = URL.createObjectURL(blob);
          this.stopHandler?.({
            tempFilePath,
            duration: Date.now() - this.startTime,
            file,
          });
          this.stream?.getTracks().forEach((track) => track.stop());
          this.stream = null;
        };
        this.mediaRecorder.onerror = (event: any) => {
          this.errorHandler?.(event);
        };
        this.mediaRecorder.start();
      })
      .catch((err) => this.errorHandler?.(err));
  }

  stop() {
    if (this.mediaRecorder?.state === 'recording') {
      this.mediaRecorder.stop();
    }
  }

  onStop(callback: (res: RecorderStopResult) => void) {
    this.stopHandler = callback;
  }

  onError(callback: (err: any) => void) {
    this.errorHandler = callback;
  }
}

function getRecorderManager() {
  return new H5RecorderManager();
}

function downloadFile(options: { url: string }) {
  return fetch(options.url)
    .then((res) => res.blob())
    .then((blob) => ({
      tempFilePath: URL.createObjectURL(blob),
    }));
}

function openDocument(options: { filePath: string; showMenu?: boolean }) {
  const link = document.createElement('a');
  link.href = options.filePath;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.click();
  return Promise.resolve();
}

class H5InnerAudioContext {
  private audio = new Audio();
  src = '';

  play() {
    this.audio.src = this.src;
    return this.audio.play();
  }

  stop() {
    this.audio.pause();
    this.audio.currentTime = 0;
  }

  destroy() {
    this.stop();
    this.audio.src = '';
  }

  onEnded(callback: () => void) {
    this.audio.onended = callback;
  }

  onStop(callback: () => void) {
    this.audio.onpause = callback;
  }

  onError(callback: () => void) {
    this.audio.onerror = callback;
  }
}

function createInnerAudioContext() {
  return new H5InnerAudioContext();
}

function onKeyboardHeightChange(callback: (res: { height: number }) => void) {
  keyboardHandlers.add(callback);
}

function offKeyboardHeightChange(callback?: (res: { height: number }) => void) {
  if (callback) {
    keyboardHandlers.delete(callback);
    return;
  }
  keyboardHandlers.clear();
}

function bindVisualViewport() {
  if (!window.visualViewport) return;
  const emit = () => {
    const keyboardHeight = Math.max(0, window.innerHeight - window.visualViewport!.height - window.visualViewport!.offsetTop);
    keyboardHandlers.forEach((handler) => handler({ height: keyboardHeight }));
  };
  window.visualViewport.addEventListener('resize', emit);
  window.visualViewport.addEventListener('scroll', emit);
}

bindVisualViewport();

function createUniPolyfill() {
  return {
    getSystemInfoSync,
    onKeyboardHeightChange,
    offKeyboardHeightChange,
    $on: (event: string, handler: UniHandler) => {
      if (!uniEventMap.has(event)) uniEventMap.set(event, new Set());
      uniEventMap.get(event)!.add(handler);
    },
    $off: (event: string, handler?: UniHandler) => {
      if (!handler) {
        uniEventMap.delete(event);
        return;
      }
      uniEventMap.get(event)?.delete(handler);
    },
    $emit: (event: string, ...args: any[]) => {
      uniEventMap.get(event)?.forEach((handler) => handler(...args));
    },
  };
}

/** 为 TUIKit 在 H5 环境提供 uni / wx 兼容 */
export function setupUniPolyfill() {
  if (typeof globalThis.uni === 'undefined') {
    globalThis.uni = createUniPolyfill();
  }
  if (typeof globalThis.wx === 'undefined') {
    globalThis.wx = {};
  }
}

const h5Platform = {
  getSystemInfoSync,
  createSelectorQuery,
  pageScrollTo,
  showToast: (options: { title: string; icon?: string }) => showToast(options.title),
  showLoading: (options: { title: string }) => showLoadingToast({ message: options.title, forbidClick: true, duration: 0 }),
  hideLoading: () => closeToast(),
  chooseImage,
  chooseMessageFile,
  getRecorderManager,
  previewImage: (options: { current: string; urls: string[] }) => {
    const startIndex = Math.max(0, options.urls.indexOf(options.current));
    showImagePreview({ images: options.urls, startPosition: startIndex, closeable: true });
  },
  downloadFile,
  openDocument,
  createInnerAudioContext,
  onKeyboardHeightChange,
  offKeyboardHeightChange,
  setNavigationBarTitle: (options: { title: string }) => {
    document.title = options.title;
  },
};

export default h5Platform;
