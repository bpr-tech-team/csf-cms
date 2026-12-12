import type { ServerProps } from "payload";
import React from "react";

import { translateCsf } from "@/i18n/admin";

const BeforeLogin: React.FC<ServerProps> = ({ i18n }) => {
    return (
        <div>
            <p>
                <b>
                    {translateCsf(i18n.t, "csf:components:beforeLogin:welcome")}
                </b>
                {translateCsf(i18n.t, "csf:components:beforeLogin:description")}
            </p>
        </div>
    );
};

export default BeforeLogin;
