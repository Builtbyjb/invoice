import type { Country, SelectOptions } from "../types"

export function isTokenExpired(exp?: number): boolean {
    if (!exp) return false
    return Math.floor(Date.now() / 1000) >= exp
}

export function toCountrySelectOptions<T extends String>(values: T[]): SelectOptions<T>[] {
    return values.map((value) => {
        const result: SelectOptions<T> = {
            value,
            label: String(value)
        }

        return result
    })
}

export function getCountryNames(countries: Country[]): string[] {
    return countries.map((c) => c.name)
}

export function getCountryCurrency(countries: Country[]): string[] {
    return countries.map((c) => c.currency)
}
