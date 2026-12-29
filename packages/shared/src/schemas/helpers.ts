import { Schema as S } from "effect";

export const ResponseSchema = <T extends S.Schema<unknown>>(data: T) => {
    return S.Struct({
        message: S.optional(S.String),
        error: S.optional(S.String),
        data,
    });
};
