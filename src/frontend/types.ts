import type { BrowserContext } from "millennium";

// #region To be removed with https://github.com/SteamDeckHomebrew/decky-frontend-lib/pull/121
// biome-ignore lint/suspicious/noExplicitAny: XD
export type SteamUIWIndowInstance = any;

export interface SteamPopup {
	GetName(): string;
	browser_info?: BrowserContext;
	window: Window;
}

export interface Unsubscribable {
	Unregister(): void;
}

declare global {
	// biome-ignore lint/suspicious/noExplicitAny: XD
	const App: any;
	// biome-ignore lint/suspicious/noExplicitAny: XD
	const g_PopupManager: any;
	// biome-ignore lint/suspicious/noExplicitAny: XD
	const LocalizationManager: any;
	const overlayStore: {
		RegisterForBrowserCreated(
			callback: (
				pBrowser: BrowserContext,
				nScreenWidth: number,
				nScreenHeight: number,
				flDisplayScale: number,
			) => void,
		): Unsubscribable;
	};
	// biome-ignore lint/suspicious/noExplicitAny: XD
	const SteamUIStore: any;
}
// #endregion
