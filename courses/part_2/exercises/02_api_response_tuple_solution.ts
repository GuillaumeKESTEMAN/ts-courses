type ApiResponse<StatusCode, T> = {
	statusCode: StatusCode;
} & T;

type SuccessResponse<T> = ApiResponse<200, { data: T }>;

type ApiErrorResponse = {
	message: string;
	code: number;
	details?: unknown;
};
type ErrorResponse = ApiResponse<500, { error: ApiErrorResponse }>;

type HandlerReturnType<Status extends 'success' | 'error', Data> = {
	status: Status;
} & Data;
type SuccessHandlerReturn<T> = HandlerReturnType<'success', { data: T }>;
type ErrorHandlerReturn = HandlerReturnType<
	'error',
	{ message: string; code: number }
>;

type HandlerReturn<T> = T extends SuccessResponse<infer U>
	? SuccessHandlerReturn<U>
	: T extends ErrorResponse
	? ErrorHandlerReturn
	: never;

function handleResponse<
	Data,
	Response extends SuccessResponse<Data> | ErrorResponse
>(response: Response): HandlerReturn<Response> {
	if (response.statusCode === 200) {
		response satisfies SuccessResponse<Data>;
		const returnValue: SuccessHandlerReturn<Data> = {
			status: 'success',
			data: response.data,
		};

		return returnValue as HandlerReturn<Response>;
	}

	if (response.statusCode === 500) {
		response satisfies ErrorResponse;
		const returnValue: ErrorHandlerReturn = {
			status: 'error',
			message: response.error.message,
			code: response.error.code,
		};

		return returnValue as HandlerReturn<Response>;
	}

	throw new Error('Unhandled response status code');
}

const Response200: SuccessResponse<{ id: number; name: string }> = {
	statusCode: 200,
	data: { id: 42, name: 'Alice' },
};

const Response500: ErrorResponse = {
	statusCode: 500,
	error: {
		message: 'Internal server error',
		code: 500,
		details: { requestId: 'abc123', timestamp: '2025-10-22T14:00:00Z' },
	},
};