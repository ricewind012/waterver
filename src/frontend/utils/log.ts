const LOG_STYLE = [
	"background-color: AccentColor",
	"color: AccentColorText",
	"padding: 0 1ch",
].join(";");
const SHOULD_LOG = true;

export class CLogger {
	private m_strScope: string;

	constructor(strScope: string) {
		this.m_strScope = strScope;
	}

	private Print<T extends "error" | "log" | "warn">(
		strMethod: T,
		strFormat: string,
		...args: Parameters<Console[T]>
	) {
		if (!SHOULD_LOG) {
			return;
		}

		console[strMethod](
			`%c${this.m_strScope}%c ${strFormat}`,
			`${LOG_STYLE}`,
			"",
			...args,
		);
	}

	// biome-ignore lint/suspicious/noExplicitAny: intentional
	Log(strFormat: string, ...args: any[]) {
		this.Print("log", strFormat, ...args);
	}

	// biome-ignore lint/suspicious/noExplicitAny: intentional
	Warn(strFormat: string, ...args: any[]) {
		this.Print("warn", strFormat, ...args);
	}

	// biome-ignore lint/suspicious/noExplicitAny: intentional
	Error(strFormat: string, ...args: any[]) {
		this.Print("error", strFormat, ...args);
	}

	// biome-ignore lint/suspicious/noExplicitAny: intentional
	Assert(bAssertion: boolean, strFormat: string, ...args: any[]) {
		if (bAssertion) {
			return;
		}

		this.Error(`Assertion failed: ${strFormat}`, ...args);
	}
}

export class CTimeLogger extends CLogger {
	private m_strLabel: string;
	private m_unTimestamp = 0;

	constructor(strScope: string, strLabel: string) {
		super(strScope);
		this.m_strLabel = strLabel;
	}

	TimeStart() {
		this.m_unTimestamp = Date.now();
	}

	TimeEnd() {
		const unCurrentDate = Date.now();
		this.Log(
			"%s: took %o seconds",
			this.m_strLabel,
			(unCurrentDate - this.m_unTimestamp) / 1_000,
		);
	}
}
