import { getCurrentYear } from "@/lib/utils";
import { InvoiceListSchema, InvoiceSchema } from "@invoice/shared";
import { InvoiceRepository } from "./repository";
import {
    Invoice,
    QueryResult,
    type URLQuery,
    MAX_PAGE_SIZE,
    type InvoiceRequest,
    InvoiceNumber
} from "@invoice/shared";
import { Schema } from "effect";
import { HTTPException } from "hono/http-exception";
import { ClientRepository } from "../client/repository";
import { OrgRepository } from "../organization/repository";

export class InvoiceService {
    private readonly invoiceRepo: InvoiceRepository
    private readonly clientRepo: ClientRepository
    private readonly orgRepo: OrgRepository

    constructor(
        invoiceRepository: InvoiceRepository,
        clientRepository: ClientRepository,
        orgRepository: OrgRepository
    ) {
        this.invoiceRepo = invoiceRepository
        this.clientRepo = clientRepository
        this.orgRepo = orgRepository
    }

    public async getOrgInvoices(orgID: number, query: URLQuery): Promise<
        QueryResult<readonly Invoice[]>
    > {
        const limit = Math.min(query.size, MAX_PAGE_SIZE);
        const offset = (query.page - 1) * limit;

        const { result, totalCount } = await this.invoiceRepo
            .findInvoicesByOrgID(orgID, limit, offset)

        return {
            data: Schema.decodeUnknownSync(InvoiceListSchema)(result),
            meta: {
                totalCount: totalCount,
                totalPages: Math.ceil(totalCount / limit),
                currentPage: query.page,
                perPage: limit
            }
        }
    }

    public async getInvoice(invoiceID: string): Promise<Invoice> {
        const result = await this.invoiceRepo.findInvoiceByID(invoiceID)

        if (!result) throw new HTTPException(404, { message: "Invoice not found" })

        return Schema.decodeUnknownSync(InvoiceSchema)(result)
    }

    public async createInvoice(orgID: number, request: InvoiceRequest): Promise<Invoice> {
        // Get organization and client info
        const [org, client] = await Promise.all([
            this.orgRepo.findOrgByID(orgID),
            this.clientRepo.findClientByID(request.clientID)
        ])

        if (!org) throw new HTTPException(404, { message: "Organization not found" })
        if (!client) throw new HTTPException(404, { message: "Client not found" })

        const invoiceNumber = this.getInvoiceNumber(org.invoiceNumber)
        const stringInvoiceNumber = "INV-" + invoiceNumber.year + "-" + invoiceNumber.currentNumber;

        const result = this.invoiceRepo.createInvoice(orgID, stringInvoiceNumber, client, request)
        return Schema.decodeUnknownSync(InvoiceSchema)(result)
    }

    public async updateInvoice(invoiceID: string, request: InvoiceRequest): Promise<Invoice> {
        const result = await this.invoiceRepo.updateInvoiceByID(invoiceID, request)
        return Schema.decodeUnknownSync(InvoiceSchema)(result)
    }

    public async deleteInvoice(invoiceID: string) {
        await this.invoiceRepo.deleteInvoiceByID(invoiceID)
    }

    private getInvoiceNumber(invoiceNumber: InvoiceNumber): InvoiceNumber {
        let year = 0;
        let currentNumber = 0;

        if (getCurrentYear() > invoiceNumber.year) {
            year = getCurrentYear();
            currentNumber = 1;
        } else {
            year = invoiceNumber.year;
            currentNumber = invoiceNumber.currentNumber + 1;
        }

        return { year, currentNumber };
    }
}
