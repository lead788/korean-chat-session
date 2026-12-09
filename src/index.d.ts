export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface CreateChatSessionInput {
	/** 세션 ID(`llms_`로 시작). `get`·`reset`·`delete`에서 필수입니다. */
	session_id?: string;
	/** 대화 전체에 적용할 지시문(최대 100,000자). `create`에서 저장하고, `reset`에서 보내면 바꿉니다. 비워 두면 한국어로 답하도록 하는 기본 지시문을 씁니다. */
	system?: string;
	/** `create`에서 붙이는 세션 이름(최대 100자). 생략하면 첫 질문 앞부분으로 정해집니다. */
	title?: string;
	/** `create`에서 기록해 둘 모델 ID. 실제 대화의 모델은 대화 요청의 `model`이 정합니다. */
	model?: string;
	/** `list`에서 받을 개수. 기본 20, 최대 100. */
	limit?: number;
	/** `list`에서 건너뛸 개수. 기본 0. 최근에 쓴 세션부터 정렬됩니다. */
	offset?: number;
}
/** LLM 대화 세션 만들기 */
export function createChatSession(input: CreateChatSessionInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	createChatSession(input: CreateChatSessionInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof createChatSession;
export default main;
