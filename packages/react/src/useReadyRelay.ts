import { useCallback, useEffect, useRef, useState } from 'react';
import {
	ERROR_MESSAGE_TYPE,
	READY_MESSAGE_TYPE,
	type GuestToHostMessage,
	type HostToGuestMessage,
	isGuestToHostMessage
} from 'vscode-wasm-react-protocol';

/**
 * How long to keep retrying a message after the iframe's own `load` event,
 * for the case the `playground:ready` signal itself gets lost (dropped
 * before any listener was attached, a race during a reload). Once a real
 * `playground:ready` arrives, retrying stops immediately and every further
 * message sends once, synchronously - this window is a fallback, not the
 * primary mechanism (unlike the blind-retry-only design this replaces).
 */
const FALLBACK_RETRY_WINDOW_MS = 20_000;
const FALLBACK_RETRY_INTERVAL_MS = 1_000;

function targetOrigin(src: string): string {
	if (typeof window === 'undefined') return '*';
	try {
		return new URL(src, window.location.origin).origin;
	} catch {
		return '*';
	}
}

export interface UseReadyRelayOptions {
	src: string;
	onReady?: () => void;
	onError?: (error: { message: string; cause?: unknown }) => void;
}

export interface ReadyRelay {
	iframeRef: React.RefObject<HTMLIFrameElement>;
	/** Call once the iframe's own `load` event fires. */
	handleLoad: () => void;
	/** Queues `message` for delivery: sent immediately once ready, retried defensively until then. */
	send: (message: HostToGuestMessage) => void;
}

export function useReadyRelay({ src, onReady, onError }: UseReadyRelayOptions): ReadyRelay {
	const iframeRef = useRef<HTMLIFrameElement>(null);
	const loadedRef = useRef(false);
	const readyRef = useRef(false);
	const pendingRef = useRef<HostToGuestMessage[]>([]);
	const retryTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
	const [origin, setOrigin] = useState(() => targetOrigin(src));

	useEffect(() => setOrigin(targetOrigin(src)), [src]);

	const flush = useCallback(() => {
		if (!loadedRef.current || !iframeRef.current?.contentWindow) return;
		for (const message of pendingRef.current) {
			iframeRef.current.contentWindow.postMessage(message, origin);
		}
		if (readyRef.current && retryTimerRef.current) {
			clearInterval(retryTimerRef.current);
			retryTimerRef.current = null;
		}
	}, [origin]);

	useEffect(() => {
		const onMessage = (event: MessageEvent) => {
			if (event.source !== iframeRef.current?.contentWindow) return;
			if (!isGuestToHostMessage(event.data)) return;
			const message: GuestToHostMessage = event.data;
			if (message.type === READY_MESSAGE_TYPE) {
				readyRef.current = true;
				flush();
				onReady?.();
			} else if (message.type === ERROR_MESSAGE_TYPE) {
				onError?.({ message: message.message });
			}
		};
		window.addEventListener('message', onMessage);
		return () => window.removeEventListener('message', onMessage);
	}, [flush, onError, onReady]);

	const send = useCallback(
		(message: HostToGuestMessage) => {
			pendingRef.current = [...pendingRef.current.filter((pending) => pending.type !== message.type), message];
			flush();
			if (readyRef.current || retryTimerRef.current) return;
			const startedAt = Date.now();
			retryTimerRef.current = setInterval(() => {
				if (readyRef.current || Date.now() - startedAt > FALLBACK_RETRY_WINDOW_MS) {
					if (retryTimerRef.current) clearInterval(retryTimerRef.current);
					retryTimerRef.current = null;
					return;
				}
				flush();
			}, FALLBACK_RETRY_INTERVAL_MS);
		},
		[flush]
	);

	const handleLoad = useCallback(() => {
		loadedRef.current = true;
		flush();
	}, [flush]);

	useEffect(() => {
		return () => {
			if (retryTimerRef.current) clearInterval(retryTimerRef.current);
		};
	}, []);

	return { iframeRef, handleLoad, send };
}
