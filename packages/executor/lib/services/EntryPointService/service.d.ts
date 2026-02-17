import { UserOperation } from "@skandha/types/lib/contracts/UserOperation";
import { IDbController, Logger } from "@skandha/types/lib/index.js";
import { UserOperationByHashResponse, UserOperationReceipt } from "@skandha/types/lib/api/interfaces";
import { Hex, PublicClient } from "viem";
import { DepositInfoStructOutput, NetworkConfig, StateOverrides, UserOpValidationResult } from "../../interfaces.js";
import { IEntryPointService } from "./versions/index.js";
import { EntryPointVersion } from "./interfaces.js";
export declare class EntryPointService {
    private chainId;
    private networkConfig;
    private publicClient;
    private db;
    private logger;
    private entryPoints;
    constructor(chainId: number, networkConfig: NetworkConfig, publicClient: PublicClient, db: IDbController, logger: Logger);
    /*******************/
    /** View functions */
    getUserOperationByHash(userOpHash: string): Promise<UserOperationByHashResponse | null>;
    getUserOperationReceipt(userOpHash: string): Promise<UserOperationReceipt | null>;
    getUserOpHash(entryPoint: Hex, userOp: UserOperation): Promise<Hex>;
    balanceOf(entryPoint: Hex, entity: Hex): Promise<bigint>;
    simulateHandleOpUsingSimulatorContracts(entryPoint: Hex, userOp: UserOperation, stateOverrides?: StateOverrides): Promise<any>;
    simulateHandleOp(entryPoint: string, userOp: UserOperation, stateOverrides?: StateOverrides): Promise<any>;
    simulateValidation(entryPoint: string, userOp: UserOperation): Promise<any>;
    /********************/
    /** Write functions */
    encodeHandleOps(entryPoint: string, userOps: UserOperation[], beneficiary: string): Hex;
    encodeSimulateHandleOp(entryPoint: string, userOp: UserOperation, target: string, targetCallData: string): any;
    encodeSimulateValidation(entryPoint: string, userOp: UserOperation): any;
    /**********************/
    /** Utility functions */
    isEntryPointSupported(entryPoint: string): boolean;
    getSupportedEntryPoints(): string[];
    getEntryPointVersion(entryPoint: string): EntryPointVersion;
    getEntryPoint(entryPoint: string): IEntryPointService;
    calcPreverificationGas(entryPoint: string, userOp: UserOperation, forSignature?: boolean): number;
    parseValidationResult(entryPoint: string, userOp: UserOperation, data: string): UserOpValidationResult;
    getFactory(entryPoint: string, userOp: UserOperation): string | undefined;
    getPaymaster(entryPoint: string, userOp: UserOperation): string | undefined;
    getDepositInfo(entryPoint: string, address: string): Promise<DepositInfoStructOutput>;
}
//# sourceMappingURL=service.d.ts.map