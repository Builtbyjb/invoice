import { ClientEntry, InvoiceEntry } from "@/db/db-types";
import { invoices } from "@/db/schema";
import { InvoiceRequest } from "@invoice/shared";
import { and, desc, eq } from "drizzle-orm";
import { NodePgDatabase } from "drizzle-orm/node-postgres";

export class InvoiceRepository {
    private readonly db: NodePgDatabase

    constructor(database: NodePgDatabase) {
        this.db = database
    }

    public async findInvoicesByClientID(clientID: string, limit: number, offset: number): Promise<{
        result: InvoiceEntry[], totalCount: number
    }> {
        const baseWhere = and(eq(invoices.clientID, clientID), eq(invoices.deleted, false))

        const [totalCount, result] = await Promise.all([
            this.db.$count(invoices, baseWhere),
            this.db
                .select()
                .from(invoices)
                .where(baseWhere)
                .orderBy(desc(invoices.createdAt))
                .limit(limit)
                .offset(offset)
        ])

        return { result, totalCount }
    }

    public async findInvoicesByOrgID(orgID: number, limit: number, offset: number): Promise<{
        result: InvoiceEntry[], totalCount: number
    }> {
        const baseWhere = and(eq(invoices.organizationID, orgID), eq(invoices.deleted, false));

        const [totalCount, result] = await Promise.all([
            this.db.$count(invoices, baseWhere),
            this.db
                .select()
                .from(invoices)
                .where(baseWhere)
                .orderBy(desc(invoices.createdAt))
                .limit(limit)
                .offset(offset)
        ])

        return { result, totalCount }
    }

    public async findInvoiceByID(invoiceID: string): Promise<InvoiceEntry | null> {
        const result = await this.db
            .select()
            .from(invoices)
            .where(and(eq(invoices.id, invoiceID), eq(invoices.deleted, false)))
            .then((result) => result[0])

        return result
    }

    public async createInvoice(
        orgID: number,
        invoiceNumber: string,
        client: ClientEntry,
        request: InvoiceRequest
    ): Promise<InvoiceEntry> {
        const result = await this.db
            .insert(invoices)
            .values({
                id: crypto.randomUUID(),
                organizationID: orgID,
                invoiceNumber: invoiceNumber,
                clientID: request.clientID,
                clientName: client.name,
                clientInfo: {
                    name: client.name,
                    email: client.email,
                    phone: client.phone,
                    address: client.address,
                    city: client.city,
                    country: client.country,
                },
                issueDate: request.issueDate,
                dueDate: request.dueDate,
                status: request.status,
                signature: request.signature,
                discount: request.discount,
                taxRate: request.taxRate,
                items: request.items,
                notes: request.notes,
                currency: request.currency,
            })
            .returning()
            .then((result) => result[0]);

        return result
    }

    public async updateInvoiceByID(invoiceID: string, request: InvoiceRequest):
        Promise<InvoiceEntry> {
        const result = await this.db
            .update(invoices)
            .set({
                issueDate: request.issueDate,
                dueDate: request.dueDate,
                status: request.status,
                discount: request.discount,
                taxRate: request.taxRate,
                items: request.items,
                signature: request.signature,
                notes: request.notes,
                currency: request.currency,
            })
            .where(and(eq(invoices.id, invoiceID), eq(invoices.deleted, false)))
            .returning()
            .then((result) => result[0]);

        return result
    }

    public async deleteInvoiceByID(invoiceID: string) {
        await this.db.update(invoices).set({ deleted: true }).where(eq(invoices.id, invoiceID))
    }
}
