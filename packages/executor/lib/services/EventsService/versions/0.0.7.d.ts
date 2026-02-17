import { IDbController, Logger } from "@skandha/types/lib/index.js";
import { GetContractReturnType, Hex, PublicClient, Log } from "viem";
import { EntryPoint__factory } from "@skandha/types/lib/contracts/EPv7/factories/core";
import { ReputationService } from "../../ReputationService.js";
import { MempoolService } from "../../MempoolService/index.js";
import { ExecutorEventBus } from "../../SubscriptionService.js";
type UserOperationEventAbi = {
    anonymous: false;
    inputs: [
        {
            indexed: true;
            internalType: "bytes32";
            name: "userOpHash";
            type: "bytes32";
        },
        {
            indexed: true;
            internalType: "address";
            name: "sender";
            type: "address";
        },
        {
            indexed: true;
            internalType: "address";
            name: "paymaster";
            type: "address";
        },
        {
            indexed: false;
            internalType: "uint256";
            name: "nonce";
            type: "uint256";
        },
        {
            indexed: false;
            internalType: "bool";
            name: "success";
            type: "bool";
        },
        {
            indexed: false;
            internalType: "uint256";
            name: "actualGasCost";
            type: "uint256";
        },
        {
            indexed: false;
            internalType: "uint256";
            name: "actualGasUsed";
            type: "uint256";
        }
    ];
    name: "UserOperationEvent";
    type: "event";
};
type AccountDeployedEventAbi = {
    anonymous: false;
    inputs: [
        {
            indexed: true;
            internalType: "bytes32";
            name: "userOpHash";
            type: "bytes32";
        },
        {
            indexed: true;
            internalType: "address";
            name: "sender";
            type: "address";
        },
        {
            indexed: false;
            internalType: "address";
            name: "factory";
            type: "address";
        },
        {
            indexed: false;
            internalType: "address";
            name: "paymaster";
            type: "address";
        }
    ];
    name: "AccountDeployed";
    type: "event";
};
type SignatureAggregatorChangedEventAbi = {
    anonymous: false;
    inputs: [
        {
            indexed: true;
            internalType: "address";
            name: "aggregator";
            type: "address";
        }
    ];
    name: "SignatureAggregatorChanged";
    type: "event";
};
export declare class EntryPointV7EventsService {
    private entryPoint;
    private chainId;
    private contract;
    private publicClient;
    private reputationService;
    private mempoolService;
    private eventBus;
    private db;
    private logger;
    private pollingInterval;
    private disableWatchContractevent;
    private lastBlock;
    private LAST_BLOCK_KEY;
    private eventsAbi;
    constructor(entryPoint: Hex, chainId: number, contract: GetContractReturnType<typeof EntryPoint__factory.abi, PublicClient>, publicClient: PublicClient, reputationService: ReputationService, mempoolService: MempoolService, eventBus: ExecutorEventBus, db: IDbController, logger: Logger, pollingInterval: number, disableWatchContractevent: boolean);
    pollEvents(publicClient: PublicClient): Promise<void>;
    initEventListener(): void;
    handleEvent(ev: Log<bigint, number, false, UserOperationEventAbi> | Log<bigint, number, false, AccountDeployedEventAbi> | Log<bigint, number, false, SignatureAggregatorChangedEventAbi>): Promise<void>;
    handleAggregatorChangedEvent(ev: Log<bigint, number, false, SignatureAggregatorChangedEventAbi>): Promise<void>;
    eventAggregator: string | null;
    eventAggregatorTxHash: string | null;
    getEventAggregator(ev: Log<bigint, number, false, SignatureAggregatorChangedEventAbi> | Log<bigint, number, false, UserOperationEventAbi>): string | null;
    handleAccountDeployedEvent(ev: Log<bigint, number, false, AccountDeployedEventAbi>): Promise<void>;
    handleUserOperationEvent(ev: Log<bigint, number, false, UserOperationEventAbi>): Promise<void>;
    private includedAddress;
}
export {};
//# sourceMappingURL=0.0.7.d.ts.map