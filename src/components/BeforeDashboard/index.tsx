import { Banner } from "@payloadcms/ui/elements/Banner";
import type { ServerProps } from "payload";
import React from "react";

import { translateCsf, type CsfTranslationKey } from "@/i18n/admin";

import "./index.scss";

const baseClass = "before-dashboard";

const BeforeDashboard: React.FC<ServerProps> = ({ i18n }) => {
    const t = (key: CsfTranslationKey) => translateCsf(i18n.t, key);

    return (
        <div className={baseClass}>
            <Banner className={`${baseClass}__banner`} type="success">
                <h4>{t("csf:components:beforeDashboard:welcome")}</h4>
            </Banner>
            {t("csf:components:beforeDashboard:nextSteps")}
            <ul className={`${baseClass}__instructions`}>
                <li>
                    <a href="/" rel="noopener noreferrer" target="_blank">
                        {t("csf:components:beforeDashboard:openSite")}
                    </a>
                    {t("csf:components:beforeDashboard:reviewContent")}
                </li>
                <li>
                    {t("csf:components:beforeDashboard:edit")}
                    <a
                        href="https://payloadcms.com/docs/configuration/collections"
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        {t("csf:components:beforeDashboard:collections")}
                    </a>
                    {t("csf:components:beforeDashboard:addMore")}
                    <a
                        href="https://payloadcms.com/docs/fields/overview"
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        {t("csf:components:beforeDashboard:fields")}
                    </a>
                    {t("csf:components:beforeDashboard:docsIntro")}
                    <a
                        href="https://payloadcms.com/docs/getting-started/what-is-payload"
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        {t("csf:components:beforeDashboard:docs")}
                    </a>
                    {"."}
                </li>
                <li>{t("csf:components:beforeDashboard:deploy")}</li>
            </ul>
            {t("csf:components:beforeDashboard:tip")}
            <a
                href="https://payloadcms.com/docs/custom-components/overview"
                rel="noopener noreferrer"
                target="_blank"
            >
                {t("csf:components:beforeDashboard:customComponent")}
            </a>
            {t("csf:components:beforeDashboard:removeHint")}{" "}
            <strong>payload.config</strong>.
        </div>
    );
};

export default BeforeDashboard;
