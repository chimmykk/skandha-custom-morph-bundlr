import { Config } from "@skandha/executor/lib/config";
import { Executor } from "@skandha/executor/lib/executor";
import { AllChainsMetrics } from "@skandha/monitoring/lib";
import * as protocols from "../../../reqresp/protocols";
import { EncodedPayloadSsz, HandlerTypeFromMessage } from "../../../reqresp/types";
import { ts } from "@skandha/types/lib";
export interface ReqRespHandlers {
    onStatus: () => AsyncIterable<EncodedPayloadSsz<ts.Status>>;
    onPooledUserOpHashes: HandlerTypeFromMessage<typeof protocols.PooledUserOpHashes>;
    onPooledUserOpsByHash: HandlerTypeFromMessage<typeof protocols.PooledUserOpsByHash>;
}
export declare function getReqRespHandlers(executor: Executor, config: Config, metrics: AllChainsMetrics | null): ReqRespHandlers;
//# sourceMappingURL=index.d.ts.map