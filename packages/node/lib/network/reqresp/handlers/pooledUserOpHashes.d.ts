import { ts } from "@skandha/types/lib";
import { Config } from "@skandha/executor/lib/config";
import { Executor } from "@skandha/executor/lib/executor";
import { EncodedPayload } from "../../../reqresp/types";
export declare function onPooledUserOpHashes(executor: Executor, relayersConfig: Config, req: ts.PooledUserOpHashesRequest): AsyncIterable<EncodedPayload<ts.PooledUserOpHashes>>;
//# sourceMappingURL=pooledUserOpHashes.d.ts.map