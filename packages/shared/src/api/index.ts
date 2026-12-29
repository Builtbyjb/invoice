import { Schema } from "effect"

export enum HTTPMethod {
    POST = "POST",
    GET = "GET",
    PUT = "PUT",
    PATCH = "PATCH",
    DELETE = "DELETE"
}

/**
 * Parameters:
 * @path the request api path
 * @authToken optional authentication token
 * @method http request method
 * @schema the shape of the return data
 * @body optional request body
 */
export type RequestOptions<S extends Schema.ConstraintDecoder<unknown, never>, R> = {
    path: string;
    authToken?: string;
    method: HTTPMethod;
    schema: S;
    body?: R | FormData;
}

export class API {
    private readonly base_url: string

    constructor(base_url: string) {
        this.base_url = base_url
    }

    public async fetch<
        S extends Schema.ConstraintDecoder<unknown, never>,
        R
    >(request: RequestOptions<S, R>): Promise<S["Type"]> {
        const url = `${this.base_url}${request.path}`
        const headers: Record<string, string> = { "Content-Type": "application/json" };
        if (request.authToken) headers.Authorization = `Bearer ${request.authToken}`
        const body = request.body instanceof FormData ? request.body : JSON.stringify(request.body)

        try {
            const response = await fetch(url, {
                method: request.method,
                headers,
                body,
                signal: undefined
            })

            const result = await response.json()

            return Schema.decodeUnknownSync(request.schema)(result)

        } catch (error) {
            throw error
        }
    }
}
