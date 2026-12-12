// Shown by the `footerMissingWarning` UI field only while no footer is selected.
export function FooterMissingWarning() {
    return (
        <p
            role="note"
            style={{
                background: "var(--theme-warning-100)",
                border: "1px solid var(--theme-warning-300)",
                borderRadius: "var(--style-radius-s)",
                color: "var(--theme-warning-800)",
                margin: "0 0 var(--base)",
                padding: "calc(var(--base) / 2) calc(var(--base) * 0.75)",
            }}
        >
            Stránka nemá vybranou patičku a na webu se zobrazí bez ní.
        </p>
    );
}
