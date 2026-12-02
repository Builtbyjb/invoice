import { Hono } from "hono";
import type { TokenPayload } from "@/lib/types";
import { sValidator } from "@hono/standard-validator";
import { Schema } from "effect";
// import planAccessMiddleware from "@/middleware/plan-access";
import { AuthMiddlewareContext, authMiddleware } from "@/middleware/authentication";
import { URLQuerySchema, InvoiceRequestSchema } from "@invoice/shared";
import { InvoiceContext, invoiceMiddleware } from "./middleware";

const invoiceRouteV1 = new Hono<InvoiceContext & AuthMiddlewareContext>()
invoiceRouteV1.use(authMiddleware);
invoiceRouteV1.use(invoiceMiddleware)

// Get all invoices for an organization
invoiceRouteV1.get("/", sValidator("query", Schema.toStandardSchemaV1(URLQuerySchema)), async (c) => {
    const jwt = c.get("jwt");
    const query = c.req.valid("query");
    const service = c.var.service;

    const result = await service.getOrgInvoices(jwt.currentOrgID, query)

    return c.json({ message: "Invoices fetched", data: result.data, meta: result.meta }, 200);
});

// Get a single invoice
invoiceRouteV1.get("/:invoiceID", async (c) => {
    const id = c.req.param("invoiceID");
    const service = c.var.service

    const result = await service.getInvoice(id)

    return c.json({ message: "Invoice fetched successfully", data: result }, 200);
});

invoiceRouteV1.post(
    "/create",
    // planAccessMiddleware(),
    sValidator("json", Schema.toStandardSchemaV1(InvoiceRequestSchema)),
    async (c) => {
        const request = c.req.valid("json");
        const jwt = c.get("jwtPayload") as TokenPayload;
        const service = c.var.service

        const result = await service.createInvoice(jwt.currentOrgID, request)

        return c.json({ message: "Invoice created", data: result }, 200);
    },
);

invoiceRouteV1.put("/:invoiceID/edit", sValidator("json", Schema.toStandardSchemaV1(InvoiceRequestSchema)), async (c) => {
    const invoiceID = c.req.param("invoiceID");
    const request = c.req.valid("json");
    const service = c.var.service

    const result = await service.updateInvoice(invoiceID, request)

    return c.json({ message: "Invoice Updated", data: result }, 200);
},
);

invoiceRouteV1.delete("/:invoiceID/delete", async (c) => {
    const invoiceID = c.req.param("invoiceID");
    const service = c.var.service

    await service.deleteInvoice(invoiceID)

    return c.json({ message: "Invoice deleted" }, 200);
});

export default invoiceRouteV1;
