import { providers } from "ethers";
import { PerChainMetrics } from "@skandha/monitoring/lib";
import { Logger } from "@skandha/types/lib";
import { Config } from "../../../config";
import { Bundle, NetworkConfig } from "../../../interfaces";
import { MempoolService } from "../../MempoolService";
import { ReputationService } from "../../ReputationService";
import { ExecutorEventBus } from "../../SubscriptionService";
import { BaseRelayer } from "./base";
export declare class MerkleRelayer extends BaseRelayer {
    private submitTimeout;
    constructor(logger: Logger, chainId: number, provider: providers.JsonRpcProvider, config: Config, networkConfig: NetworkConfig, mempoolService: MempoolService, reputationService: ReputationService, eventBus: ExecutorEventBus, metrics: PerChainMetrics | null);
    sendBundle(bundle: Bundle): Promise<void>;
    waitForTransaction(hash: string): Promise<boolean>;
}
//# sourceMappingURL=merkle.d.ts.map