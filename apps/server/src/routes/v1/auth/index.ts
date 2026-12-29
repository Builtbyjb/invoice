import { Hono } from "hono";
import { sValidator } from "@hono/standard-validator";
import { Schema } from "effect";
import {
    SigninRequestSchema,
    OTPRequestSchema,
    SignupRequestSchema,
    TokenSchema,
    TokenResponse
} from "@invoice/shared";
import { AuthContext, injectService } from "./middleware";

const authRouteV1 = new Hono<AuthContext>();
authRouteV1.use("*", injectService())

authRouteV1.post(
    "/signin",
    sValidator("json", Schema.toStandardSchemaV1(SigninRequestSchema)),
    async (c) => {
        const { email } = c.req.valid("json");
        const authService = c.get("service");

        const tempAccessToken = await authService.signin(c, email)
        const response: TokenResponse = {
            message: "OTP sent to your email",
            data: { accessToken: tempAccessToken }
        }

        return c.json(response, 200);
    },
);

authRouteV1.post(
    "/signup",
    sValidator("json", Schema.toStandardSchemaV1(SignupRequestSchema)),
    async (c) => {
        const request = c.req.valid("json");
        const authService = c.get("service");

        const tempAccessToken = await authService.signup(c, request)
        const response: TokenResponse = {
            message: "OTP sent to your email",
            data: { accessToken: tempAccessToken }
        }

        return c.json(response, 200);
    },
);

authRouteV1.post(
    "/verify-otp",
    sValidator("json", Schema.toStandardSchemaV1(OTPRequestSchema)),
    async (c) => {
        const { code } = c.req.valid("json");
        const authService = c.get("service")

        const accessToken = await authService.verifyOTP(c, code)
        const response: TokenResponse = {
            message: "OTP verified",
            data: { accessToken }
        }

        return c.json(response, 200);
    },
);

authRouteV1.post("/refresh-token",
    sValidator("json", Schema.toStandardSchemaV1(TokenSchema)),
    async (c) => {
        const request = c.req.valid("json")
        const authService = c.var.service

        const accessToken = await authService.refreshToken(request.accessToken)
        const response: TokenResponse = {
            message: "Token refreshed",
            data: { accessToken }
        }

        return c.json(response, 200)
    }
)

authRouteV1.post("/resend-otp", async (c) => {
    // TODO

    return c.json({ message: "OTP resent successfully" }, 200)
})

authRouteV1.get("/signout", async (c) => {
    const authService = c.get("service")
    await authService.signout(c)

    return c.json({ message: "Signout Successful" }, 200);
});

export default authRouteV1;
