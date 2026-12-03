export class InvalidSyncInput extends Error {}

function parameter(query: URLSearchParams, name: string): string | undefined {
    const values = query.getAll(name);
    if (values.length > 1 || values[0]?.includes("\0")) {
        throw new InvalidSyncInput(name);
    }
    return values[0];
}

function identifier(value: string | undefined) {
    const number =
        value !== undefined && /^-?\d+$/.test(value) ? Number(value) : NaN;
    if (
        !Number.isInteger(number) ||
        number < -2147483648 ||
        number > 2147483647
    ) {
        throw new InvalidSyncInput("identifier");
    }
    return number;
}

function repairDate(value: string | undefined) {
    if (value === undefined || value === "") return undefined;
    const date = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(value);
    if (!date || date[3] === "0000") throw new InvalidSyncInput("date");
    const iso = `${date[3]}-${date[2]}-${date[1]}`;
    const timestamp = new Date(`${iso}T00:00:00Z`);
    if (
        Number.isNaN(timestamp.getTime()) ||
        timestamp.toISOString().slice(0, 10) !== iso
    ) {
        throw new InvalidSyncInput("date");
    }
    return iso;
}

function repairEnded(value: string | undefined) {
    if (value === undefined) return undefined;
    if (value !== "0" && value !== "1") throw new InvalidSyncInput("success");
    return value === "1";
}

export function parseCustomerSyncInput(query: URLSearchParams) {
    const password = parameter(query, "code");
    if (password === "") throw new InvalidSyncInput("code");

    return {
        customerId: identifier(parameter(query, "uid")),
        login: parameter(query, "login")?.trim(),
        password,
        company: parameter(query, "comp"),
        contactName: parameter(query, "uname"),
    };
}

export function parseRepairSyncInput(query: URLSearchParams) {
    const uid = parameter(query, "uid");
    return {
        repairId: identifier(parameter(query, "repid")),
        customerId: uid === undefined ? undefined : identifier(uid),
        ended: repairEnded(parameter(query, "success")),
        repairType: parameter(query, "type"),
        deviceName: parameter(query, "dname"),
        serialNumber: parameter(query, "dsn"),
        status: parameter(query, "state"),
        receivedOn: repairDate(parameter(query, "startdate")),
        completedOn: repairDate(parameter(query, "enddate")),
    };
}

export type CustomerSyncInput = ReturnType<typeof parseCustomerSyncInput>;
export type RepairSyncInput = ReturnType<typeof parseRepairSyncInput>;
