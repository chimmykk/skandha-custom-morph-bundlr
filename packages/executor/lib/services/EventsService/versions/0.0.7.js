import { MempoolEntryStatus } from "@skandha/types/lib/executor";
import { parseAbi } from "viem";
import { EntryPoint__factory } from "@skandha/types/lib/contracts/EPv7/factories/core";
import { ExecutorEvent } from "../../SubscriptionService.js";
export class EntryPointV7EventsService {
    constructor(entryPoint, chainId, contract, publicClient, reputationService, mempoolService, eventBus, db, logger, pollingInterval, disableWatchContractevent) {
        this.entryPoint = entryPoint;
        this.chainId = chainId;
        this.contract = contract;
        this.publicClient = publicClient;
        this.reputationService = reputationService;
        this.mempoolService = mempoolService;
        this.eventBus = eventBus;
        this.db = db;
        this.logger = logger;
        this.pollingInterval = pollingInterval;
        this.disableWatchContractevent = disableWatchContractevent;
        this.lastBlock = BigInt(0);
        this.eventAggregator = null;
        this.eventAggregatorTxHash = null;
        this.LAST_BLOCK_KEY = `${this.chainId}:LAST_PARSED_BLOCK:${this.entryPoint}`;
        this.eventsAbi = parseAbi([
            "event UserOperationEvent(bytes32 indexed userOpHash, address indexed sender, address indexed paymaster, uint256 nonce, bool success, uint256 actualGasCost, uint256 actualGasUsed)",
            "event AccountDeployed(bytes32 indexed userOpHash, address indexed sender, address factory, address paymaster)",
            "event SignatureAggregatorChanged(address indexed aggregator)",
        ]);
    }
    async pollEvents(publicClient) {
        try {
            let blockNumber;
            const currentBlockNumber = await this.publicClient
                .getBlockNumber()
                .catch((err) => {
                this.logger.error(`Error fetching block number while polling for user operation events: ${JSON.stringify(err)}`);
                return err;
            });
            if (currentBlockNumber instanceof Error) {
                return;
            }
            if (this.lastBlock === BigInt(0)) {
                blockNumber = currentBlockNumber - BigInt(1);
            }
            else {
                blockNumber = this.lastBlock + BigInt(1);
            }
            const logs = await publicClient
                .getLogs({
                events: this.eventsAbi,
                address: this.entryPoint,
                fromBlock: blockNumber,
            })
                .catch((err) => {
                this.logger.error(`Error fetching logs while polling for user operation events: ${JSON.stringify(err)}`);
                return err;
            });
            if (logs instanceof Error) {
                return;
            }
            if (logs.length === 0) {
                this.lastBlock = currentBlockNumber;
            }
            for (const log of logs) {
                void this.handleEvent(log);
                this.lastBlock = log.blockNumber;
            }
        }
        catch (error) {
            this.logger.error("Error fetching block number during, polling for user operation events");
        }
    }
    initEventListener() {
        if (!this.disableWatchContractevent) {
            this.publicClient.watchContractEvent({
                abi: EntryPoint__factory.abi,
                eventName: "UserOperationEvent",
                address: this.entryPoint,
                onLogs: async (args) => {
                    const ev = args[args.length - 1];
                    await this.handleUserOperationEvent(ev);
                },
            });
            this.publicClient.watchContractEvent({
                abi: EntryPoint__factory.abi,
                address: this.entryPoint,
                eventName: "AccountDeployed",
                onLogs: async (args) => {
                    const ev = args[args.length - 1];
                    await this.handleAccountDeployedEvent(ev);
                },
            });
            this.publicClient.watchContractEvent({
                abi: EntryPoint__factory.abi,
                address: this.entryPoint,
                eventName: "SignatureAggregatorChanged",
                onLogs: async (args) => {
                    const ev = args[args.length - 1];
                    await this.handleAggregatorChangedEvent(ev);
                },
            });
        }
        setInterval(() => {
            void this.pollEvents(this.publicClient);
        }, this.pollingInterval);
    }
    async handleEvent(ev) {
        switch (ev.eventName) {
            case "UserOperationEvent":
                await this.handleUserOperationEvent(ev);
                break;
            case "AccountDeployed":
                await this.handleAccountDeployedEvent(ev);
                break;
            case "SignatureAggregatorChanged":
                await this.handleAggregatorChangedEvent(ev);
                break;
        }
    }
    async handleAggregatorChangedEvent(ev) {
        var _a;
        this.eventAggregator = (_a = ev.args.aggregator) !== null && _a !== void 0 ? _a : null;
        this.eventAggregatorTxHash = ev.transactionHash;
    }
    // aggregator event is sent once per events bundle for all UserOperationEvents in this bundle.
    // it is not sent at all if the transaction is handleOps
    getEventAggregator(ev) {
        if (ev.transactionHash !== this.eventAggregatorTxHash) {
            this.eventAggregator = null;
            this.eventAggregatorTxHash = ev.transactionHash;
        }
        return this.eventAggregator;
    }
    // AccountDeployed event is sent before each UserOperationEvent that deploys a contract.
    async handleAccountDeployedEvent(ev) {
        var _a;
        await this.includedAddress((_a = ev.args.factory) !== null && _a !== void 0 ? _a : null);
    }
    async handleUserOperationEvent(ev) {
        var _a, _b;
        const entry = await this.mempoolService.getEntryByHash(ev.args.userOpHash);
        if (entry) {
            this.logger.debug(`Found UserOperationEvent for ${ev.args.userOpHash}. Deleting userop...`);
            await this.mempoolService.updateStatus([entry], MempoolEntryStatus.OnChain, { transaction: ev.transactionHash });
            this.eventBus.emit(ExecutorEvent.onChainUserOps, entry);
            await this.includedAddress((_a = ev.args.sender) !== null && _a !== void 0 ? _a : null);
            await this.includedAddress((_b = ev.args.paymaster) !== null && _b !== void 0 ? _b : null);
            await this.includedAddress(this.getEventAggregator(ev));
        }
    }
    async includedAddress(data) {
        if (data != null && data.length >= 42) {
            const addr = data.slice(0, 42);
            await this.reputationService.updateIncludedStatus(addr);
        }
    }
}
//# sourceMappingURL=0.0.7.js.map