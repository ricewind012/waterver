import {
	type BrowserContext,
	definePlugin,
	IconsModule,
	sleep,
} from "millennium";

import { SettingsPanel } from "@/components/settingspanel";
import { PLUGIN_PATH } from "@/consts";
import type { Unsubscribable } from "@/types";
import { CLogger } from "@/utils/log";
import { ChangeNotificationPropsForInstance } from "@/utils/shared";

const g_pLogger = new CLogger("index");

/**
 * Replacement function to avoid JSON modules because of localization - it's
 * easier to just create 1 file instead of doing the same thing, then typing an
 * import somewhere here, checking if it works, and so on.
 *
 * @param path A path that's relative to the plugin's path.
 */
async function ImportJSON(path: string) {
	return {};
	return (await fetch(`${PLUGIN_PATH}/${path}`)).json();
}

async function InitLocalization() {
	const lang = await SteamClient.Settings.GetCurrentLanguage();
	const tokens = await ImportJSON(`locales/${lang}.json`).catch(() => {
		g_pLogger.Warn("No %o locale, reverting to English", lang);
		return ImportJSON(`locales/english.json`);
	});

	LocalizationManager.AddTokens(tokens);
}

function OnOverlayBrowserCreated(pBrowser: BrowserContext) {
	const pInstance = SteamUIStore.GetWindowInstanceForPID(pBrowser.m_unPID);
	ChangeNotificationPropsForInstance(pInstance);
}

export default definePlugin(async () => {
	await InitLocalization();
	// Wait until services load to prevent early access to modal manager
	await App.WaitForServicesInitialized();
	// TODO: shitty workaround for millennium ui rerender
	await sleep(1_000);

	const vecHandles: Unsubscribable[] = [
		overlayStore.RegisterForBrowserCreated(OnOverlayBrowserCreated),
	].filter(Boolean);

	const pMainInstance = SteamUIStore.WindowStore.MainWindowInstance;
	ChangeNotificationPropsForInstance(pMainInstance);

	function onDismount() {
		for (const handle of vecHandles) {
			handle.Unregister();
		}
	}

	return {
		content: <SettingsPanel />,
		icon: <IconsModule.Notifications />,
		onDismount,
		title: "Hardcoded Shit Changer",
	};
});
