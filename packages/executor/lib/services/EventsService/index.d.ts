import { IDbController, Logger } from "@skandha/types/lib/index.js";
import { PublicClient } from "viem";
import { ReputationService } from "../ReputationService.js";
import { MempoolService } from "../MempoolService/index.js";
import { EntryPointService } from "../EntryPointService/index.js";
import { NetworkConfig } from "../../interfaces.js";
import { ExecutorEventBus } from "../SubscriptionService.js";
export declare class EventsService {
    private chainId;
    private networkConfig;
    private reputationService;
    private mempoolService;
    private entryPointService;
    private publicClient;
    private eventBus;
    private db;
    private logger;
    private eventsService;
    constructor(chainId: number, networkConfig: NetworkConfig, reputationService: ReputationService, mempoolService: MempoolService, entryPointService: EntryPointService, publicClient: PublicClient, eventBus: ExecutorEventBus, db: IDbController, logger: Logger);
}
//# sourceMappingURL=index.d.ts.map