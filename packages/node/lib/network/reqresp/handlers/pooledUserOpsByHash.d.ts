import { ts } from "@skandha/types/lib";
import { Config } from "@skandha/executor/lib/config";
import { Executor } from "@skandha/executor/lib/executor";
import { AllChainsMetrics } from "@skandha/monitoring/lib";
import { EncodedPayload } from "../../../reqresp/types";
export declare function onPooledUserOpsByHash(executor: Executor, relayersConfig: Config, req: ts.PooledUserOpsByHashRequest, metrics: AllChainsMetrics | null): AsyncIterable<EncodedPayload<ts.PooledUserOpsByHash>>;
//# sourceMappingURL=pooledUserOpsByHash.d.ts.map