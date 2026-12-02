import { Hono } from "hono";
import { sValidator } from "@hono/standard-validator";
import { Schema } from "effect";
import { signinRequestSchema, otpRequestSchema, signupRequestSchema } from "@invoice/shared";
import { AuthContext, injectService } from "./middleware";

const authRouteV1 = new Hono<AuthContext>();
authRouteV1.use("*", injectService())

authRouteV1.post(
    "/signin",
    sValidator("json", Schema.toStandardSchemaV1(signinRequestSchema)),
    async (c) => {
        const { email } = c.req.valid("json");
        const authService = c.get("service");

        const tempAccessToken = authService.signin(c, email)

        return c.json({ message: "OTP sent to your email", accessToken: tempAccessToken }, 200);
    },
);

authRouteV1.post(
    "/signup",
    sValidator("json", Schema.toStandardSchemaV1(signupRequestSchema)),
    async (c) => {
        const data = c.req.valid("json");
        const authService = c.get("service");

        // console.log(data);
        const tempAccessToken = await authService.signup(c, data)

        return c.json({ message: "OTP sent to your email", accessToken: tempAccessToken }, 200);
    },
);

authRouteV1.post(
    "/verify-otp",
    sValidator("json", Schema.toStandardSchemaV1(otpRequestSchema)),
    async (c) => {
        const { code } = c.req.valid("json");
        const authService = c.get("service")

        const accessToken = await authService.verifyOTP(c, code)

        return c.json({ message: "OTP verified", accessToken }, 200);
    },
);

authRouteV1.get("/signout", async (c) => {
    const authService = c.get("service")
    await authService.signout(c)

    return c.json({ message: "Signout Successful" }, 200);
});

export default authRouteV1;
