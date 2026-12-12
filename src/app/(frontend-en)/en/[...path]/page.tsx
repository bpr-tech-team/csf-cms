import {
    UnmatchedRoute,
    type UnmatchedRouteParams,
} from "@/app/(frontend)/_templates/UnmatchedRoute";

// Routes with fixed segments and `[slug]` take precedence over this catch-all.
export default function Page({ params }: { params: UnmatchedRouteParams }) {
    return <UnmatchedRoute locale="en" params={params} />;
}
