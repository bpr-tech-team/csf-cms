"use client";

import { Search, X } from "lucide-react";
import { useRef, useState } from "react";
import type { DashboardRepair } from "@/client-service/dashboard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { defaultLocale } from "@/i18n/config";
import { frontendMessages } from "@/i18n/frontend";
import { RepairList } from "./RepairList";

const messages = frontendMessages[defaultLocale].serviceOrders;

function normalizeSearch(value: string) {
    return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export function RepairSearch({ repairs }: { repairs: DashboardRepair[] }) {
    const [query, setQuery] = useState("");
    const searchInput = useRef<HTMLInputElement>(null);
    const term = normalizeSearch(query.trim());
    const matchingRepairs = term
        ? repairs.filter(
              ({ repairId, deviceName, serialNumber }) =>
                  String(repairId).includes(term) ||
                  normalizeSearch(deviceName ?? "").includes(term) ||
                  normalizeSearch(serialNumber ?? "").includes(term),
          )
        : repairs;
    const emptyMessage = term ? messages.noSearchResults : messages.empty;

    return (
        <>
            <div
                role="search"
                aria-labelledby="service-order-search-label"
                className="mt-8 max-w-lg"
            >
                <label
                    id="service-order-search-label"
                    htmlFor="service-order-search"
                    className="mb-2 block text-sm font-semibold"
                >
                    {messages.search}
                </label>
                <div className="relative">
                    <Search
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                        ref={searchInput}
                        id="service-order-search"
                        type="search"
                        aria-describedby="service-order-search-hint"
                        className="h-11 bg-card pr-11 pl-10 [&::-webkit-search-cancel-button]:hidden"
                        value={query}
                        onChange={(event) =>
                            setQuery(event.currentTarget.value)
                        }
                    />
                    {query && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="clear"
                            aria-label={messages.clearSearch}
                            className="absolute inset-y-0 right-0 w-11 rounded-md text-muted-foreground focus-visible:-outline-offset-2"
                            onClick={() => {
                                setQuery("");
                                searchInput.current?.focus();
                            }}
                        >
                            <X aria-hidden="true" />
                        </Button>
                    )}
                </div>
                <p
                    id="service-order-search-hint"
                    className="mt-2 text-sm text-muted-foreground"
                >
                    {messages.searchHint}
                </p>
                <p role="status" className="sr-only">
                    {term &&
                        `${messages.searchResultCount} ${matchingRepairs.length}`}
                </p>
            </div>
            <RepairList
                id="aktivni"
                title={messages.active}
                repairs={matchingRepairs.filter((repair) => !repair.ended)}
                emptyMessage={emptyMessage}
            />
            <RepairList
                id="historie"
                title={messages.history}
                repairs={matchingRepairs.filter((repair) => repair.ended)}
                emptyMessage={emptyMessage}
            />
        </>
    );
}
