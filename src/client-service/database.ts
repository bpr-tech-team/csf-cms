import config from "@payload-config";
import { getPayload } from "payload";

export async function getServiceDatabase() {
    return (await getPayload({ config })).db.drizzle;
}
