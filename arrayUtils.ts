export const unique = <T>(arr: T[]): T[] => Array.from(new Set(arr));

export interface GroupBy<T> {
    [key: string]: T[];
}

export const groupBy = <T>(arr: T[], key: keyof T): GroupBy<T> =>
    arr.reduce((acc, obj) => {
        const groupKey = String(obj[key]);
        (acc[groupKey] = acc[groupKey] || []).push(obj);
        return acc;
    }, {} as GroupBy<T>);

export const sumBy = <T>(arr: T[], key: keyof T): number =>
    arr.reduce((total, obj) => {
        const value = obj[key];
        return total + (typeof value === 'number' ? value : 0);
    }, 0);
