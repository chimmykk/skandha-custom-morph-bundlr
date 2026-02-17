import { serializeUserOp, userOpHashToString } from "@skandha/params/lib/utils/userOp";
import logger from "@skandha/api/lib/logger";
import { EncodedPayloadType } from "../../../reqresp/types";
export async function* onPooledUserOpsByHash(executor, relayersConfig, req, metrics) {
    var _a;
    const userOpHashes = req.hashes.map((hash) => userOpHashToString(hash));
    logger.debug(`UserOpsByHash, received hashes: ${userOpHashes.join(", ")}`);
    const userOps = await executor.p2pService.getPooledUserOpsByHash(userOpHashes);
    logger.debug(`UserOpsByHash, found userops: ${userOps.length}`);
    const sszUserOps = userOps.map((userOp) => serializeUserOp(userOp));
    if (metrics)
        (_a = metrics[relayersConfig.chainId].useropsSent) === null || _a === void 0 ? void 0 : _a.inc(userOps.length);
    yield {
        type: EncodedPayloadType.ssz,
        data: sszUserOps,
    };
}
//# sourceMappingURL=pooledUserOpsByHash.js.map