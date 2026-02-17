import { PeerId } from "@libp2p/interface-peer-id";
import { Server } from "@skandha/api/lib/server";
import { ApiApp } from "@skandha/api/lib/app";
import { Config } from "@skandha/executor/lib/config";
import { IDbController } from "@skandha/types/lib";
import { INodeAPI } from "@skandha/types/lib/node";
import { Executor } from "@skandha/executor/lib/executor";
import { BundlingMode } from "@skandha/types/lib/api/interfaces";
import { MetricsOptions } from "@skandha/types/lib/options/metrics";
import { SkandhaVersion } from "@skandha/types/lib/executor";
import { Network } from "./network/network";
import { SyncService } from "./sync";
import { IBundlerNodeOptions } from "./options";
export * from "./options";
export declare enum BundlerNodeStatus {
    started = "started",
    closing = "closing",
    closed = "closed",
    running = "running"
}
export interface BundlerNodeOptions {
    network: Network;
    server: Server;
    bundler: ApiApp;
    nodeApi: INodeAPI;
    executor: Executor;
    syncService: SyncService;
}
export interface BundlerNodeInitOptions {
    nodeOptions: IBundlerNodeOptions;
    relayersConfig: Config;
    relayerDb: IDbController;
    peerId?: PeerId;
    testingMode: boolean;
    redirectRpc: boolean;
    bundlingMode: BundlingMode;
    metricsOptions: MetricsOptions;
    version: SkandhaVersion;
}
export declare class BundlerNode {
    server: Server;
    bundler: ApiApp;
    status: BundlerNodeStatus;
    network: Network;
    syncService: SyncService;
    constructor(opts: BundlerNodeOptions);
    static init(opts: BundlerNodeInitOptions): Promise<BundlerNode>;
    start(): Promise<void>;
    /**
     * Stop beacon node and its sub-components.
     */
    close(): Promise<void>;
}
//# sourceMappingURL=index.d.ts.map