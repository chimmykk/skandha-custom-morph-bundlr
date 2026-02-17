import RpcError from "@skandha/types/lib/api/errors/rpc-error";
import * as RpcErrorCodes from "@skandha/types/lib/api/errors/rpc-error-codes.js";
import { EntryPointV8Service } from "./versions/index.js";
import { EntryPointVersion } from "./interfaces.js";
export class EntryPointService {
    constructor(chainId, networkConfig, publicClient, db, logger) {
        this.chainId = chainId;
        this.networkConfig = networkConfig;
        this.publicClient = publicClient;
        this.db = db;
        this.logger = logger;
        this.entryPoints = {};
        for (const addr of networkConfig.entryPoints) {
            const address = addr.toLowerCase();
            this.entryPoints[address] = new EntryPointV8Service(addr, this.networkConfig, this.publicClient, this.logger);
        }
    }
    /*******************/
    /** View functions */
    async getUserOperationByHash(userOpHash) {
        if (!userOpHash) {
            throw new RpcError("Missing/invalid userOpHash", RpcErrorCodes.INVALID_USEROP);
        }
        for (const [_, entryPoint] of Object.entries(this.entryPoints)) {
            try {
                const res = entryPoint.getUserOperationByHash(userOpHash);
                if (res)
                    return res;
            }
            catch (err) {
                /* empty */
            }
        }
        return null;
    }
    async getUserOperationReceipt(userOpHash) {
        if (!userOpHash) {
            throw new RpcError("Missing/invalid userOpHash", RpcErrorCodes.INVALID_USEROP);
        }
        for (const [_, entryPoint] of Object.entries(this.entryPoints)) {
            try {
                const res = await entryPoint.getUserOperationReceipt(userOpHash);
                if (res)
                    return res;
            }
            catch (err) {
                /* empty */
            }
        }
        return null;
    }
    async getUserOpHash(entryPoint, userOp) {
        return await this.entryPoints[entryPoint.toLowerCase()].getUserOperationHash(userOp);
    }
    async balanceOf(entryPoint, entity) {
        return await this.entryPoints[entryPoint.toLowerCase()]
            .contract.read.balanceOf([entity]);
    }
    async simulateHandleOpUsingSimulatorContracts(entryPoint, userOp, stateOverrides) {
        return await this.entryPoints[entryPoint.toLowerCase()].simulateHandleOpUsingSimulatorContracts(userOp, stateOverrides);
    }
    async simulateHandleOp(entryPoint, userOp, stateOverrides) {
        return await this.entryPoints[entryPoint.toLowerCase()].simulateHandleOp(userOp, stateOverrides);
    }
    async simulateValidation(entryPoint, userOp) {
        return await this.entryPoints[entryPoint.toLowerCase()].simulateValidation(userOp);
    }
    /********************/
    /** Write functions */
    encodeHandleOps(entryPoint, userOps, beneficiary) {
        return this.entryPoints[entryPoint.toLowerCase()].encodeHandleOps(userOps, beneficiary);
    }
    encodeSimulateHandleOp(entryPoint, userOp, target, targetCallData) {
        return this.entryPoints[entryPoint.toLowerCase()].encodeSimulateHandleOp(userOp, target, targetCallData);
    }
    encodeSimulateValidation(entryPoint, userOp) {
        return this.entryPoints[entryPoint.toLowerCase()].encodeSimulateValidation(userOp);
    }
    /**********************/
    /** Utility functions */
    isEntryPointSupported(entryPoint) {
        return this.entryPoints[entryPoint.toLowerCase()] != undefined;
    }
    getSupportedEntryPoints() {
        return Object.keys(this.entryPoints);
    }
    getEntryPointVersion(entryPoint) {
        if (!this.isEntryPointSupported(entryPoint)) {
            return EntryPointVersion.UNKNOWN;
        }
        return EntryPointVersion.SEVEN;
    }
    getEntryPoint(entryPoint) {
        return this.entryPoints[entryPoint.toLowerCase()];
    }
    calcPreverificationGas(entryPoint, userOp, forSignature = true) {
        return this.entryPoints[entryPoint.toLowerCase()].calcPreverificationGas(userOp, forSignature);
    }
    parseValidationResult(entryPoint, userOp, data) {
        return this.entryPoints[entryPoint.toLowerCase()].parseValidationResult(userOp, data);
    }
    getFactory(entryPoint, userOp) {
        var _a;
        return (_a = userOp.factory) === null || _a === void 0 ? void 0 : _a.toLowerCase();
    }
    getPaymaster(entryPoint, userOp) {
        var _a;
        return (_a = userOp.paymaster) === null || _a === void 0 ? void 0 : _a.toLowerCase();
    }
    getDepositInfo(entryPoint, address) {
        return this.entryPoints[entryPoint.toLowerCase()].getDepositInfo(address);
    }
}
//# sourceMappingURL=service.js.map