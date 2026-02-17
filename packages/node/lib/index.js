import { Server } from "@skandha/api/lib/server";
import { ApiApp } from "@skandha/api/lib/app";
import { Executor } from "@skandha/executor/lib/executor";
import logger from "@skandha/api/lib/logger";
import { createMetrics, getHttpMetricsServer } from "@skandha/monitoring/lib";
import { Network } from "./network/network";
import { SyncService } from "./sync";
import { getApi } from "./api";
export * from "./options";
export var BundlerNodeStatus;
(function (BundlerNodeStatus) {
    BundlerNodeStatus["started"] = "started";
    BundlerNodeStatus["closing"] = "closing";
    BundlerNodeStatus["closed"] = "closed";
    BundlerNodeStatus["running"] = "running";
})(BundlerNodeStatus || (BundlerNodeStatus = {}));
export class BundlerNode {
    constructor(opts) {
        this.status = BundlerNodeStatus.started;
        this.network = opts.network;
        this.server = opts.server;
        this.bundler = opts.bundler;
        this.syncService = opts.syncService;
    }
    static async init(opts) {
        var _a;
        const { nodeOptions, relayerDb, relayersConfig, testingMode, redirectRpc, bundlingMode, metricsOptions, version, } = opts;
        let { peerId } = opts;
        if (!peerId) {
            const enr = (_a = nodeOptions.network.discv5) === null || _a === void 0 ? void 0 : _a.enr;
            peerId = await enr.peerId();
        }
        let executor;
        let nodeApi = null;
        const metrics = metricsOptions.enable
            ? createMetrics({ p2p: true }, logger)
            : null;
        const getNodeApi = () => nodeApi;
        if (relayersConfig.testingMode) {
            metrics === null || metrics === void 0 ? void 0 : metrics.addChain(1337);
            executor = new Executor({
                chainId: 1337,
                db: relayerDb,
                config: relayersConfig,
                logger: logger,
                getNodeApi,
                bundlingMode,
                metrics: (metrics === null || metrics === void 0 ? void 0 : metrics.chains[1337]) || null,
                version,
            });
        }
        else {
            metrics === null || metrics === void 0 ? void 0 : metrics.addChain(relayersConfig.chainId);
            executor = new Executor({
                chainId: relayersConfig.chainId,
                db: relayerDb,
                config: relayersConfig,
                logger: logger,
                getNodeApi,
                bundlingMode,
                metrics: (metrics === null || metrics === void 0 ? void 0 : metrics.chains[relayersConfig.chainId]) || null,
                version,
            });
        }
        const network = await Network.init({
            opts: nodeOptions.network,
            relayersConfig: relayersConfig,
            peerId: peerId,
            peerStoreDir: nodeOptions.network.dataDir,
            executor, // ok: is null at the moment
            metrics: (metrics === null || metrics === void 0 ? void 0 : metrics.chains) || null,
        });
        const syncService = new SyncService({
            network,
            metrics: (metrics === null || metrics === void 0 ? void 0 : metrics.chains) || null,
            executor,
            executorConfig: relayersConfig,
        });
        nodeApi = getApi({ network });
        await relayerDb.start();
        const server = await Server.init({
            ...nodeOptions.api,
            host: nodeOptions.api.address,
        });
        metricsOptions.enable
            ? await getHttpMetricsServer(metricsOptions.port, metricsOptions.host, metrics.registry, logger)
            : null;
        const bundler = new ApiApp({
            server: server,
            config: relayersConfig,
            testingMode,
            redirectRpc,
            executor,
        });
        return new BundlerNode({
            network,
            server,
            bundler,
            nodeApi,
            executor,
            syncService,
        });
    }
    async start() {
        await this.network.start();
        await this.server.listen();
    }
    /**
     * Stop beacon node and its sub-components.
     */
    async close() {
        if (this.status === BundlerNodeStatus.started) {
            this.status = BundlerNodeStatus.closing;
            this.syncService.close();
            await this.network.stop();
            this.status = BundlerNodeStatus.closed;
        }
    }
}
//# sourceMappingURL=index.js.map