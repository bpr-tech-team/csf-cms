import type { ReactNode } from "react";
import type { DashboardRepair } from "@/client-service/dashboard";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { defaultLocale, localeLanguages } from "@/i18n/config";
import { frontendMessages } from "@/i18n/frontend";
import { cn } from "@/utilities/ui";

const messages = frontendMessages[defaultLocale].serviceOrders;

const dateFormat = new Intl.DateTimeFormat(localeLanguages[defaultLocale], {
    dateStyle: "medium",
    timeZone: "UTC",
});

function serviceDate(value: string | null) {
    if (!value) return null;
    return (
        <time dateTime={value} className="whitespace-nowrap">
            {dateFormat.format(new Date(value))}
        </time>
    );
}

const fields: {
    title: string;
    render: (repair: DashboardRepair) => ReactNode;
    columnWidth?: string;
    cardSpan?: string;
}[] = [
    {
        title: messages.deviceName,
        render: (repair) => repair.deviceName,
        columnWidth: "w-[17%]",
        cardSpan: "col-span-2",
    },
    {
        title: messages.serialNumber,
        render: (repair) => repair.serialNumber,
        columnWidth: "w-[15%]",
        cardSpan: "col-span-2 sm:col-span-1",
    },
    {
        title: messages.repairType,
        render: (repair) => repair.repairType,
        columnWidth: "w-[16%]",
        cardSpan: "col-span-2 sm:col-span-1",
    },
    {
        title: messages.receivedOn,
        render: (repair) => serviceDate(repair.receivedOn),
        columnWidth: "w-26",
    },
    {
        title: messages.completedOn,
        render: (repair) => serviceDate(repair.completedOn),
        columnWidth: "w-26",
    },
    {
        title: messages.status,
        render: (repair) => repair.status,
        cardSpan: "col-span-2",
    },
];

function fieldValue(value: ReactNode) {
    return value === "" || value == null ? "—" : value;
}

function RepairCards({ repairs }: { repairs: DashboardRepair[] }) {
    return (
        <ul role="list" className="space-y-3 lg:hidden">
            {repairs.map((repair) => (
                <li
                    key={repair.repairId}
                    className="overflow-hidden rounded-xl border border-border bg-card"
                >
                    <h3 className="flex flex-wrap items-baseline gap-x-2 gap-y-1 border-b border-border bg-muted px-4 py-3 text-sm font-semibold">
                        <span className="text-muted-foreground">
                            {messages.repairNumber}
                        </span>
                        <span className="tabular-nums">{repair.repairId}</span>
                    </h3>
                    <dl className="grid grid-cols-2 gap-x-4 gap-y-3 p-4 text-sm">
                        {fields.map(({ title, render, cardSpan }) => (
                            <div key={title} className={cardSpan}>
                                <dt className="font-medium text-muted-foreground">
                                    {title}
                                </dt>
                                <dd className="mt-0.5 wrap-anywhere">
                                    {fieldValue(render(repair))}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </li>
            ))}
        </ul>
    );
}

function RepairTable({
    labelId,
    repairs,
}: {
    labelId: string;
    repairs: DashboardRepair[];
}) {
    return (
        <Table
            aria-labelledby={labelId}
            className="table-fixed text-left"
            containerProps={{
                className:
                    "hidden rounded-xl border border-border bg-card lg:block",
            }}
        >
            <TableHeader className="bg-muted text-muted-foreground">
                <TableRow>
                    <TableHead scope="col" className="w-32 px-3 font-semibold">
                        {messages.repairNumber}
                    </TableHead>
                    {fields.map(({ title, columnWidth }) => (
                        <TableHead
                            key={title}
                            scope="col"
                            className={cn("px-3 font-semibold", columnWidth)}
                        >
                            {title}
                        </TableHead>
                    ))}
                </TableRow>
            </TableHeader>
            <TableBody>
                {repairs.map((repair) => (
                    <TableRow key={repair.repairId}>
                        <TableHead
                            scope="row"
                            className="px-3 align-top font-semibold tabular-nums"
                        >
                            {repair.repairId}
                        </TableHead>
                        {fields.map(({ title, render }) => (
                            <TableCell
                                key={title}
                                className="px-3 align-top wrap-anywhere"
                            >
                                {fieldValue(render(repair))}
                            </TableCell>
                        ))}
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

export function RepairList({
    title,
    id,
    repairs,
    emptyMessage,
}: {
    title: string;
    id: string;
    repairs: DashboardRepair[];
    emptyMessage: string;
}) {
    return (
        <section aria-labelledby={id} className="mt-10">
            <h2 id={id} className="mb-4 text-2xl font-bold">
                {title}
            </h2>
            {repairs.length === 0 ? (
                <p className="rounded-xl border border-border bg-card p-5 text-muted-foreground">
                    {emptyMessage}
                </p>
            ) : (
                <>
                    <RepairCards repairs={repairs} />
                    <RepairTable labelId={id} repairs={repairs} />
                </>
            )}
        </section>
    );
}
