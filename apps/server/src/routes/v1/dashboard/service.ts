import type { MonthlyRevenue, InvoiceStats, DashboardRevenueQuery } from "@invoice/shared";
import { InvoiceRepository } from "../invoice/repository";
import { OrgRepository } from "../organization/repository";
import { HTTPException } from "hono/http-exception";
import { getCurrentYear } from "@/lib/utils";
import { InvoiceEntry } from "@/db/db-types";

export class DashboardService {
    private readonly invoiceRepo: InvoiceRepository
    private readonly orgRepo: OrgRepository

    constructor(invoiceRepository: InvoiceRepository, orgRepository: OrgRepository) {
        this.invoiceRepo = invoiceRepository
        this.orgRepo = orgRepository
    }

    public async getDashboardStats(orgID: number): Promise<InvoiceStats> {
        const invoiceStats = await this.invoiceRepo.getInvoiceStatsByOrgID(orgID)
        return invoiceStats
    }

    public async getDashboardRevenues(orgID: number, query: DashboardRevenueQuery): Promise<
        MonthlyRevenue[]
    > {
        const org = await this.orgRepo.findOrgByID(orgID)
        if (!org) throw new HTTPException(404, { message: "Organization not found" })

        const year = query.year ?? getCurrentYear();
        const currency = query.currency ?? org.currency;

        const paidInvoices = await this.invoiceRepo.findPaidInvoicesByOrgIDFilterByYearAndCurrency(
            orgID, year, currency)

        const monthlyRevenues = this.getMonthlyRevenues(paidInvoices, year, currency)
        return monthlyRevenues
    }

    private getMonthlyRevenues(invoices: InvoiceEntry[], year: number, currency: string):
        MonthlyRevenue[] {
        const monthNames = [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
        ];

        console.log(monthNames)
        console.log(invoices)
        console.log(year)
        console.log(currency)

        return []
        //     const revenues = new Array(12).fill(0);
        //
        //     invoices.forEach((invoice) => {
        //         if (invoice.status !== "paid" || invoice.currency !== currency || !invoice.paymentDate)
        //             return;
        //
        //         const paymentDate = new Date(invoice.paymentDate);
        //         if (paymentDate.getFullYear() !== year) return;
        //
        //         const month = paymentDate.getMonth();
        //         revenues[month] += calculateTotalAmount(invoice.items, invoice.taxRate, invoice.discount);
        //     });
        //
        //     return monthNames.map((month, index) => ({ month, amount: revenues[index] }));
    }

}
