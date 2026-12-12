"use client";

import {
    FieldError,
    FieldLabel,
    useField,
    useTranslation,
} from "@payloadcms/ui";
import type { TextFieldClientComponent } from "payload";
import { useId, useRef, useState } from "react";
import { ContentIcon } from "@/components/ContentIcon";
import type { CsfTranslationKey } from "@/i18n/admin";
import type { IconCatalogEntry } from "@/utilities/contentIcon";
import "./styles.css";

const pageSize = 60;

export const FontAwesomePicker: TextFieldClientComponent = ({
    field,
    path,
    readOnly,
}) => {
    const { value, setValue, showError, errorMessage, disabled } =
        useField<string>({ path });
    const { t } = useTranslation<object, CsfTranslationKey>();
    const styleLabels = {
        solid: t("csf:components:fontAwesomePicker:styles:solid"),
        regular: t("csf:components:fontAwesomePicker:styles:regular"),
        brands: t("csf:components:fontAwesomePicker:styles:brands"),
    };
    const id = useId();
    const dialog = useRef<HTMLDialogElement>(null);
    const [catalog, setCatalog] = useState<IconCatalogEntry[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    const [query, setQuery] = useState("");
    const [style, setStyle] = useState("all");
    const [page, setPage] = useState(0);
    const locked = readOnly || disabled;
    const terms = query.trim().toLowerCase().replaceAll("-", " ").split(/\s+/);
    const matches = catalog.filter(
        (icon) =>
            (style === "all" || icon.style === style) &&
            terms.every((term) => icon.search.includes(term)),
    );
    const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
    const currentPage = Math.min(page, pageCount - 1);

    const open = async () => {
        dialog.current?.showModal();
        if (catalog.length || loading) return;
        setLoading(true);
        setError(false);
        try {
            const response = await fetch("/api/content-icons");
            if (!response.ok) throw new Error("Catalog unavailable");
            setCatalog(await response.json());
        } catch {
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="field-type content-icon-picker">
            <FieldLabel
                htmlFor={id}
                label={field.label}
                required={field.required}
                path={path}
            />
            <FieldError
                path={path}
                showError={showError}
                message={errorMessage}
            />
            <div className="content-icon-picker__selection">
                {value && (
                    <ContentIcon
                        icon={{ source: "fontawesome", fontAwesome: value }}
                        style={{ width: 32, height: 32 }}
                    />
                )}
                <span>
                    {value || t("csf:components:fontAwesomePicker:noIcon")}
                </span>
                <button
                    id={id}
                    type="button"
                    disabled={locked}
                    aria-haspopup="dialog"
                    onClick={open}
                >
                    {t("csf:components:fontAwesomePicker:choose")}
                </button>
                {value && (
                    <button
                        type="button"
                        disabled={locked}
                        onClick={() => setValue(null)}
                    >
                        {t("csf:components:fontAwesomePicker:remove")}
                    </button>
                )}
            </div>
            <dialog
                ref={dialog}
                className="content-icon-picker__dialog"
                aria-labelledby={`${id}-title`}
            >
                <div className="content-icon-picker__toolbar">
                    <h2 id={`${id}-title`}>
                        {t("csf:components:fontAwesomePicker:title")}
                    </h2>
                    <button
                        type="button"
                        onClick={() => dialog.current?.close()}
                    >
                        {t("csf:components:fontAwesomePicker:close")}
                    </button>
                </div>
                <div className="content-icon-picker__filters">
                    <label>
                        {t("csf:components:fontAwesomePicker:search")}
                        <input
                            type="search"
                            value={query}
                            onChange={(event) => {
                                setQuery(event.target.value);
                                setPage(0);
                            }}
                        />
                    </label>
                    <label>
                        {t("csf:components:fontAwesomePicker:style")}
                        <select
                            value={style}
                            onChange={(event) => {
                                setStyle(event.target.value);
                                setPage(0);
                            }}
                        >
                            <option value="all">
                                {t(
                                    "csf:components:fontAwesomePicker:styles:all",
                                )}
                            </option>
                            <option value="solid">{styleLabels.solid}</option>
                            <option value="regular">
                                {styleLabels.regular}
                            </option>
                            <option value="brands">{styleLabels.brands}</option>
                        </select>
                    </label>
                </div>
                <p role="status">
                    {loading
                        ? t("csf:components:fontAwesomePicker:loading")
                        : error
                          ? t("csf:components:fontAwesomePicker:loadError")
                          : t("csf:components:fontAwesomePicker:count", {
                                count: matches.length,
                            })}
                </p>
                {error && (
                    <button type="button" onClick={open}>
                        {t("csf:components:fontAwesomePicker:retry")}
                    </button>
                )}
                <div className="content-icon-picker__grid">
                    {matches
                        .slice(
                            currentPage * pageSize,
                            (currentPage + 1) * pageSize,
                        )
                        .map((icon) => (
                            <button
                                type="button"
                                key={icon.id}
                                disabled={locked}
                                aria-pressed={value === icon.id}
                                aria-label={`${icon.name} (${styleLabels[icon.style]})`}
                                onClick={() => {
                                    setValue(icon.id);
                                    dialog.current?.close();
                                }}
                            >
                                <ContentIcon
                                    icon={{
                                        source: "fontawesome",
                                        fontAwesome: icon.id,
                                    }}
                                    style={{ width: 28, height: 28 }}
                                />
                                <span>{icon.name}</span>
                                <small>{styleLabels[icon.style]}</small>
                            </button>
                        ))}
                </div>
                <div className="content-icon-picker__toolbar">
                    <button
                        type="button"
                        disabled={currentPage === 0}
                        onClick={() => setPage(currentPage - 1)}
                    >
                        {t("csf:components:fontAwesomePicker:previous")}
                    </button>
                    <span>
                        {currentPage + 1} / {pageCount}
                    </span>
                    <button
                        type="button"
                        disabled={currentPage + 1 >= pageCount}
                        onClick={() => setPage(currentPage + 1)}
                    >
                        {t("csf:components:fontAwesomePicker:next")}
                    </button>
                </div>
                <small>
                    <a
                        href="https://fontawesome.com/license/free"
                        target="_blank"
                        rel="noreferrer"
                    >
                        {t("csf:components:fontAwesomePicker:license")}
                    </a>
                </small>
            </dialog>
        </div>
    );
};
