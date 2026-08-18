import {
	DialogButton,
	Dropdown,
	ENotificationPosition,
	Field,
	IconsModule,
	Millennium,
	type SingleDropdownOption,
	TextField,
	toaster,
	usePluginConfig,
} from "millennium";
import type { ToastNotification } from "millennium/build/hooks/toaster-hook";
import {
	createContext,
	type PropsWithChildren,
	useContext,
	useState,
} from "react";

import { LocalizedButton, LocalizedPanelSection } from "@/components/localized";
import { Localize } from "@/modules/localization";
import { GetSettings, SetSettingsKey, type Settings_t } from "@/settings";
import { CLogger } from "@/utils/log";
import { ChangeNotificationPropsForInstance } from "@/utils/shared";

const g_pLogger = new CLogger("settingspanel");

function UpdateWindowInstances() {
	for (const pInstance of SteamUIStore.WindowStore.SteamUIWindows) {
		ChangeNotificationPropsForInstance(pInstance);
	}
}

function LocalizeNotificationPos(str: string) {
	return Localize(`#HardcodedShitChanger_Field_notification_ePosition_${str}`);
}

function NotificationPosToDropdownOption(
	data: ENotificationPosition,
): SingleDropdownOption {
	const label = LocalizeNotificationPos(ENotificationPosition[data]);
	return { data, label };
}

const SettingsDialogSubHeader = ({ children }: PropsWithChildren) => (
	<div className="SettingsDialogSubHeader">{children}</div>
);

const SettingsContext = createContext<Settings_t>(null);

interface SettingsFieldProps<
	F extends keyof Settings_t,
	K extends keyof Settings_t[F],
> extends PropsWithChildren {
	strField: F;
	strKey: Exclude<K, symbol>;
}

function SettingsField<
	F extends keyof Settings_t,
	K extends keyof Settings_t[F],
>(props: SettingsFieldProps<F, K>) {
	const { children, strField, strKey } = props;
	const label = Localize(`#HardcodedShitChanger_Field_${strField}_${strKey}`);

	return <Field label={label}>{children}</Field>;
}

function NotificationSettings() {
	const pSettings = useContext(SettingsContext);
	const [ePosition, setPosition] = useState(pSettings.notification.ePosition);
	const [nHorizontalInset, setHorizontalInset] = useState(
		pSettings.notification.nHorizontalInset,
	);
	const [nVerticalInset, setVerticalInset] = useState(
		pSettings.notification.nVerticalInset,
	);

	const rgOptions = [
		NotificationPosToDropdownOption(ENotificationPosition.TopLeft),
		NotificationPosToDropdownOption(ENotificationPosition.TopRight),
		NotificationPosToDropdownOption(ENotificationPosition.BottomLeft),
		NotificationPosToDropdownOption(ENotificationPosition.BottomRight),
	];

	return (
		<LocalizedPanelSection strToken="#HardcodedShitChanger_Section_Verified">
			<SettingsDialogSubHeader>
				{Localize("#HardcodedShitChanger_Subsection_Notifications")}
			</SettingsDialogSubHeader>
			<SettingsField strField="notification" strKey="ePosition">
				<Dropdown
					rgOptions={rgOptions}
					selectedOption={ePosition}
					onChange={(opt) => {
						setPosition(opt.data);
						SetSettingsKey("notification", "ePosition", opt.data);
						UpdateWindowInstances();
					}}
				/>
			</SettingsField>
			<SettingsField strField="notification" strKey="nHorizontalInset">
				<TextField
					mustBeNumeric
					value={nHorizontalInset.toString()}
					onChange={(ev) => {
						const value = Number(ev.target.value);
						setHorizontalInset(value);
						SetSettingsKey("notification", "nHorizontalInset", value);
						UpdateWindowInstances();
					}}
				/>
			</SettingsField>
			<SettingsField strField="notification" strKey="nVerticalInset">
				<TextField
					mustBeNumeric
					value={nVerticalInset.toString()}
					onChange={(ev) => {
						const value = Number(ev.target.value);
						setVerticalInset(value);
						SetSettingsKey("notification", "nVerticalInset", value);
						UpdateWindowInstances();
					}}
				/>
			</SettingsField>
		</LocalizedPanelSection>
	);
}

function VerifiedSettings() {
	return (
		<>
			<NotificationSettings />
		</>
	);
}

function Actions() {
	const pSettings = useContext(SettingsContext);

	let pToast: ToastNotification;
	const strWhere = LocalizeNotificationPos(
		ENotificationPosition[pSettings.notification.ePosition],
	);

	return (
		<LocalizedPanelSection strToken="#HardcodedShitChanger_Section_Actions">
			<LocalizedButton
				onClick={() => {
					pToast = toaster.toast({
						body: Localize("#HardcodedShitChanger_Notification_Body", strWhere),
						duration: 30_000,
						logo: <IconsModule.Notifications />,
						onClick: () => pToast.dismiss(),
						title: strWhere,
					});
				}}
				strToken="#HardcodedShitChanger_Buttons_TestNotification"
			/>
		</LocalizedPanelSection>
	);
}

function hookedSettingsIcon() {
	return {
		SteamButton: () => {
			return <IconsModule.Caution height={"20px"} />;
		},
	};
}

Millennium.exposeObj({ hookedSettingsIcon });

export function SettingsPanel() {
	if (true) {
		const [greeting, setGreeting] = usePluginConfig<string>("greeting");

		return (
			<Field label="Greeting" description={greeting ?? "Loading..."}>
				<DialogButton
					onClick={async () => {
						const next =
							greeting === "Hello from Lua!"
								? "Hello from Frontend!"
								: "Hello from Lua!";
						await setGreeting(next);
					}}
				>
					Toggle Greeting
				</DialogButton>
			</Field>
		);
	}

	const pSettings = GetSettings();

	return (
		<SettingsContext value={pSettings}>
			<Actions />
			<VerifiedSettings />
		</SettingsContext>
	);
}
