import { z } from "zod";

export class InvalidSyncInput extends Error {}

export type SyncTarget =
    { operation: "create" } | { operation: "update"; pathId: string };

export type SyncOperation = SyncTarget["operation"];

const syncId = z.int32();
const pathId = z
    .string()
    .regex(/^-?\d+$/)
    .transform(Number)
    .pipe(syncId);
const syncText = z.string().refine((value) => !value.includes("\0"));
const login = syncText.trim();
const password = syncText.min(1);
const completionFlag = z.literal([0, 1]).transform((value) => value === 1);
const repairDate = z.union([
    z.literal("").transform(() => undefined),
    z
        .string()
        .regex(/^\d{2}\.\d{2}\.(?!0000)\d{4}$/)
        .transform((value) => {
            const [day, month, year] = value.split(".");
            return `${year}-${month}-${day}`;
        })
        .pipe(z.iso.date()),
]);

const customerPatch = z.strictObject({
    login: login.optional(),
    code: password.optional(),
    comp: syncText.optional(),
    uname: syncText.optional(),
});

const customerPost = customerPatch.extend({
    uid: syncId,
    login: login.min(1),
    code: password,
});

const repairPatch = z.strictObject({
    uid: syncId.optional(),
    success: completionFlag.optional(),
    type: syncText.optional(),
    dname: syncText.optional(),
    dsn: syncText.optional(),
    state: syncText.optional(),
    startdate: repairDate.optional(),
    enddate: repairDate.optional(),
});

const repairPost = repairPatch.extend({
    repid: syncId,
    uid: syncId,
    success: completionFlag,
});

function parseSyncValue<Output>(schema: z.ZodType<Output>, input: unknown) {
    // Zod skips this key even in strict objects. The sync API rejects every unknown key.
    if (
        typeof input === "object" &&
        input !== null &&
        Object.hasOwn(input, "__proto__")
    ) {
        throw new InvalidSyncInput();
    }
    const result = schema.safeParse(input);
    if (!result.success) throw new InvalidSyncInput();
    return result.data;
}

export function parseCustomerSyncInput(input: unknown, target: SyncTarget) {
    const body =
        target.operation === "create"
            ? parseSyncValue(customerPost, input)
            : {
                  ...parseSyncValue(customerPatch, input),
                  uid: parseSyncValue(pathId, target.pathId),
              };
    return {
        customerId: body.uid,
        login: body.login,
        password: body.code,
        company: body.comp,
        contactName: body.uname,
    };
}

export function parseRepairSyncInput(input: unknown, target: SyncTarget) {
    const body =
        target.operation === "create"
            ? parseSyncValue(repairPost, input)
            : {
                  ...parseSyncValue(repairPatch, input),
                  repid: parseSyncValue(pathId, target.pathId),
              };
    return {
        repairId: body.repid,
        customerId: body.uid,
        ended: body.success,
        repairType: body.type,
        deviceName: body.dname,
        serialNumber: body.dsn,
        status: body.state,
        receivedOn: body.startdate,
        completedOn: body.enddate,
    };
}

export type CustomerSyncInput = ReturnType<typeof parseCustomerSyncInput>;
export type RepairSyncInput = ReturnType<typeof parseRepairSyncInput>;
