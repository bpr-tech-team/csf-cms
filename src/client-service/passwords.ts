import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const saltLength = 16;
const keyLength = 32;

// Keep existing profiles available for verification when choosing a new write profile.
const profiles = {
    scrypt32MiB: {
        N: 2 ** 15,
        r: 8,
        p: 3,
        maxmem: 64 * 1024 * 1024,
    },
};
type ScryptProfile = (typeof profiles)[keyof typeof profiles];

function profileId({ N, r, p }: ScryptProfile) {
    return `${N}:${r}:${p}`;
}

const writeProfile = profiles.scrypt32MiB;
const supportedProfiles = new Map(
    Object.values(profiles).map((profile) => [profileId(profile), profile]),
);
const hashPattern = new RegExp(
    `^scrypt:(\\d+:\\d+:\\d+):([0-9a-f]{${saltLength * 2}}):([0-9a-f]{${keyLength * 2}})$`,
);

// Run the same derivation for unknown logins and unrecognized hashes.
const dummySalt = randomBytes(saltLength);
const dummyKey = randomBytes(keyLength);

function deriveKey(password: string, salt: Buffer, profile: ScryptProfile) {
    return new Promise<Buffer>((resolve, reject) => {
        scrypt(password, salt, keyLength, profile, (error, key) => {
            if (error) reject(error);
            else resolve(key);
        });
    });
}

export async function hashServicePassword(password: string) {
    const salt = randomBytes(saltLength);
    const key = await deriveKey(password, salt, writeProfile);
    return `scrypt:${profileId(writeProfile)}:${salt.toString("hex")}:${key.toString("hex")}`;
}

export async function verifyServicePassword(
    passwordHash: string | undefined,
    password: string,
) {
    const match = hashPattern.exec(passwordHash ?? "");
    const profile = match ? supportedProfiles.get(match[1]) : undefined;
    const knownHash = profile ? match : null;
    const salt = knownHash ? Buffer.from(knownHash[2], "hex") : dummySalt;
    const expectedKey = knownHash ? Buffer.from(knownHash[3], "hex") : dummyKey;
    const actualKey = await deriveKey(password, salt, profile ?? writeProfile);
    return timingSafeEqual(actualKey, expectedKey) && knownHash !== null;
}
