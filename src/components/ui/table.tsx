import type { ComponentProps } from "react";
import { cn } from "@/utilities/ui";

type TableProps = ComponentProps<"table"> & {
    containerProps?: ComponentProps<"div">;
};

function Table({ className, containerProps, ...props }: TableProps) {
    const { className: containerClassName, ...container } =
        containerProps ?? {};
    return (
        <div
            data-slot="table-container"
            className={cn(
                "relative w-full overflow-x-auto",
                containerClassName,
            )}
            {...container}
        >
            <table
                data-slot="table"
                className={cn("w-full caption-bottom text-sm", className)}
                {...props}
            />
        </div>
    );
}

function TableHeader({ className, ...props }: ComponentProps<"thead">) {
    return (
        <thead
            data-slot="table-header"
            className={cn("[&_tr]:border-b", className)}
            {...props}
        />
    );
}

function TableBody({ className, ...props }: ComponentProps<"tbody">) {
    return (
        <tbody
            data-slot="table-body"
            className={cn("[&_tr:last-child]:border-0", className)}
            {...props}
        />
    );
}

function TableRow({ className, ...props }: ComponentProps<"tr">) {
    return (
        <tr
            data-slot="table-row"
            className={cn("border-b border-border", className)}
            {...props}
        />
    );
}

function TableHead({ className, ...props }: ComponentProps<"th">) {
    return (
        <th
            data-slot="table-head"
            className={cn(
                "px-4 py-3 text-left align-middle font-medium whitespace-nowrap",
                className,
            )}
            {...props}
        />
    );
}

function TableCell({ className, ...props }: ComponentProps<"td">) {
    return (
        <td
            data-slot="table-cell"
            className={cn("px-4 py-3 align-middle", className)}
            {...props}
        />
    );
}

export { Table, TableBody, TableCell, TableHead, TableHeader, TableRow };
