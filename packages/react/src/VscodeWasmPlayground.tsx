import { useEffect, useRef } from 'react';
import { OPEN_FILE_MESSAGE_TYPE, seedFilesToMessage, type SeedFile } from 'vscode-wasm-react-protocol';
import { useReadyRelay } from './useReadyRelay.js';

export interface VscodeWasmPlaygroundProps {
	/** URL of the generated static host bundle's index.html (the output of `vscode-wasm-react-cli`'s build-host command, or a dev-server URL). May be same-origin-relative or cross-origin absolute. */
	src: string;

	/** Workspace-relative path to open/focus right now. Changing this re-sends the open-file relay message; passing the same value twice is a no-op. Queued and retried against the readiness signal internally - no need to reimplement that here. */
	activeFile?: string | null;

	/** Seed/replace the virtual workspace's file tree: [relativePath, textContent] pairs. Sent as a seed message whenever this array's identity changes - memoize it in the consumer rather than constructing a new array every render. Replaces the current tree outright (does not merge with it). */
	seedFiles?: ReadonlyArray<SeedFile>;

	/** Fires once the embedded ext-memfs-bridge extension confirms activation and relay-readiness. */
	onReady?: () => void;

	/** Forwards a relay-side error (e.g. showTextDocument rejecting) for consumer telemetry. */
	onError?: (error: { message: string; cause?: unknown }) => void;

	className?: string;
	style?: React.CSSProperties;
	/** Accessible name for the iframe. */
	title?: string;
	/** iframe `allow` attribute. */
	allow?: string;
}

const DEFAULT_TITLE = 'VS Code playground';
const DEFAULT_ALLOW = 'clipboard-read; clipboard-write';

export function VscodeWasmPlayground(props: VscodeWasmPlaygroundProps): React.ReactElement {
	const { src, activeFile, seedFiles, onReady, onError, className, style, title, allow } = props;
	const { iframeRef, handleLoad, send } = useReadyRelay({ src, onReady, onError });

	const lastSentFileRef = useRef<string | null | undefined>(undefined);
	useEffect(() => {
		if (activeFile == null || activeFile === lastSentFileRef.current) return;
		lastSentFileRef.current = activeFile;
		send({ type: OPEN_FILE_MESSAGE_TYPE, path: activeFile });
	}, [activeFile, send]);

	useEffect(() => {
		if (seedFiles === undefined) return;
		send(seedFilesToMessage(seedFiles));
		// seedFiles is a ReadonlyArray the consumer is documented to memoize -
		// this intentionally re-sends whenever that reference changes, not on
		// every render.
	}, [seedFiles, send]);

	return (
		<iframe
			ref={iframeRef}
			src={src}
			onLoad={handleLoad}
			className={className}
			style={style}
			title={title ?? DEFAULT_TITLE}
			allow={allow ?? DEFAULT_ALLOW}
		/>
	);
}
