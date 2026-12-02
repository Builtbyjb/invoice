import type { MonthlyRevenue, Invoice } from "@invoice/shared";
// import { calculateTotalAmount } from "@/lib/utils";

export class UserService {

}

export function getMonthlyRevenues(
    invoices: Invoice[],
    year: number,
    currency: string,
): MonthlyRevenue[] {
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
