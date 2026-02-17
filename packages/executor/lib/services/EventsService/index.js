import { EntryPointV8EventsService, } from "./versions/index.js";
export class EventsService {
    constructor(chainId, networkConfig, reputationService, mempoolService, entryPointService, publicClient, eventBus, db, logger) {
        this.chainId = chainId;
        this.networkConfig = networkConfig;
        this.reputationService = reputationService;
        this.mempoolService = mempoolService;
        this.entryPointService = entryPointService;
        this.publicClient = publicClient;
        this.eventBus = eventBus;
        this.db = db;
        this.logger = logger;
        this.eventsService = {};
        for (const addr of this.networkConfig.entryPoints) {
            const address = addr.toLowerCase();
            this.eventsService[address] = new EntryPointV8EventsService(addr, this.chainId, this.entryPointService.getEntryPoint(address).contract, this.publicClient, this.reputationService, this.mempoolService, this.eventBus, this.db, this.logger, this.networkConfig.pollingInterval, this.networkConfig.disableWatchContract);
            this.eventsService[address].initEventListener();
        }
    }
}
//# sourceMappingURL=index.js.map