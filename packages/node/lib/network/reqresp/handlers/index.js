import { onStatus } from "./status";
import { onPooledUserOpHashes } from "./pooledUserOpHashes";
import { onPooledUserOpsByHash } from "./pooledUserOpsByHash";
export function getReqRespHandlers(executor, config, metrics) {
    return {
        async *onStatus() {
            yield* onStatus(config);
        },
        async *onPooledUserOpHashes(req) {
            yield* onPooledUserOpHashes(executor, config, req);
        },
        async *onPooledUserOpsByHash(req) {
            yield* onPooledUserOpsByHash(executor, config, req, metrics);
        },
    };
}
//# sourceMappingURL=index.js.map