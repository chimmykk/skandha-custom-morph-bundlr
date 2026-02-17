import { Config } from "@skandha/executor/lib/config";
import { AllChainsMetrics } from "@skandha/monitoring/lib";
import { Executor } from "@skandha/executor/lib/executor";
import { GossipHandlers } from "../gossip/interface";
import { NetworkEventBus } from "../events";
export type ValidatorFnsModules = {
    relayersConfig: Config;
    events: NetworkEventBus;
    executor: Executor;
    metrics: AllChainsMetrics | null;
};
export declare function getGossipHandlers(modules: ValidatorFnsModules): GossipHandlers;
//# sourceMappingURL=gossipHandlers.d.ts.map