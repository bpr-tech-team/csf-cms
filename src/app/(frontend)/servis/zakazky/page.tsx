import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getServiceDashboard } from "@/client-service/dashboard";
import { serviceLoginPath } from "@/client-service/paths";
import { serviceSessionCookie } from "@/client-service/session";
import { SystemFooter } from "@/collections/Footers/PageFooter";
import { SystemHeader } from "@/collections/Headers/PageHeader";
import { Button } from "@/components/ui/button";
import { defaultLocale } from "@/i18n/config";
import { frontendMessages } from "@/i18n/frontend";
import { RepairSearch } from "./RepairSearch";

const messages = frontendMessages[defaultLocale].serviceOrders;

export const metadata: Metadata = {
    title: messages.title,
    robots: { index: false, follow: false },
};

export default async function ServiceOrders() {
    const token = (await cookies()).get(serviceSessionCookie)?.value;
    const dashboard = await getServiceDashboard(token);
    if (!dashboard) redirect(serviceLoginPath);

    return (
        <SystemHeader locale={defaultLocale}>
            <main className="mx-auto w-full min-w-0 max-w-7xl px-6 pt-[calc(var(--site-header-height)+3rem)] pb-16">
                <div className="flex flex-col items-start gap-5 sm:flex-row sm:justify-between">
                    <div className="min-w-0">
                        <h1 className="text-4xl font-bold md:text-heading-xl">
                            {messages.title}
                        </h1>
                        {(dashboard.company || dashboard.contactName) && (
                            <p className="mt-3 wrap-anywhere text-muted-foreground">
                                {[dashboard.company, dashboard.contactName]
                                    .filter(Boolean)
                                    .join(", ")}
                            </p>
                        )}
                    </div>
                    <form
                        action="/api/client-service/logout"
                        method="post"
                        className="shrink-0"
                    >
                        <Button variant="outline" type="submit">
                            {messages.signOut}
                        </Button>
                    </form>
                </div>
                <RepairSearch repairs={dashboard.repairs} />
            </main>
            <SystemFooter locale={defaultLocale} />
        </SystemHeader>
    );
}
