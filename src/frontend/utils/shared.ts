import { type ShowModalProps, showModal } from "millennium";
import type { ReactNode } from "react";

import type { SteamUIWIndowInstance } from "@/types";

import { GetSettings } from "../settings";

export function ChangeNotificationPropsForInstance(
	pInstance: SteamUIWIndowInstance,
) {
	const pSettings = GetSettings();

	pInstance.NotificationPosition.horizontalInset =
		pSettings.notification.nHorizontalInset;
	pInstance.NotificationPosition.position = pSettings.notification.ePosition;
	pInstance.NotificationPosition.verticalInset =
		pSettings.notification.nVerticalInset;
}

/**
 * Cool wrapper for {@link showModal} that doesn't require a parent.
 */
export function ShowDialog(modal: ReactNode, props: ShowModalProps) {
	const wnd = SteamUIStore.WindowStore.MainWindowInstance.BrowserWindow;
	return showModal(modal, wnd, props);
}
