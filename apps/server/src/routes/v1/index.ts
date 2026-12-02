import { Hono } from "hono";
import authRouteV1 from "./auth";
import dashboardRouteV1 from "./dashboard";
import settingRouteV1 from "./setting";
import clientRouteV1 from "./client";
import invoiceRouteV1 from "./invoice";
import blobRouteV1 from "./blob";
import referralRouteV1 from "./referral";

const routesV1 = new Hono()

routesV1.route("/auth", authRouteV1)
routesV1.route("/clients", clientRouteV1)
routesV1.route("/invoices", invoiceRouteV1)
routesV1.route("/blobs", blobRouteV1)
routesV1.route("/referral", referralRouteV1)
routesV1.route("/dashboard", dashboardRouteV1)
routesV1.route("/settings", settingRouteV1)

export default routesV1;
