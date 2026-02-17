import { EntryPoint__factory } from "@skandha/types/lib/contracts/EPv8/factories/core";
import { UserOperation } from "@skandha/types/lib/contracts/UserOperation";
import { Logger } from "@skandha/types/lib/index.js";
import { UserOperationReceipt, UserOperationByHashResponse } from "@skandha/types/lib/api/interfaces";
import { PublicClient, Hex, Log, GetContractReturnType } from "viem";
import { NetworkConfig, UserOpValidationResult, StateOverrides, SimulateHandleOpResultAndGasLimits } from "../../../interfaces.js";
import { IEntryPointService } from "./base.js";
export declare class EntryPointV8Service implements IEntryPointService {
    address: Hex;
    private networkConfig;
    private publicClient;
    private logger;
    contract: GetContractReturnType<typeof EntryPoint__factory.abi, PublicClient>;
    constructor(address: Hex, networkConfig: NetworkConfig, publicClient: PublicClient, logger: Logger);
    /*******************/
    /** View functions */
    getUserOperationHash(userOp: UserOperation): Promise<Hex>;
    private performBinarySearch;
    private simulateAndEstimateGasLimits;
    simulateHandleOpUsingSimulatorContracts(userOp: UserOperation, stateOverrides?: StateOverrides): Promise<SimulateHandleOpResultAndGasLimits>;
    simulateHandleOp(userOp: UserOperation, stateOverrides?: StateOverrides): Promise<any>;
    simulateValidation(userOp: UserOperation): Promise<any>;
    getDepositInfo(address: Hex): Promise<{
        deposit: bigint;
        staked: boolean;
        stake: bigint;
        unstakeDelaySec: number;
        withdrawTime: number;
    }>;
    /******************************************/
    /** Write functions (return encoded data) */
    encodeHandleOps(userOps: UserOperation[], beneficiary: Hex): Hex;
    encodeSimulateHandleOp(userOp: UserOperation, target: Hex, targetCallData: Hex): [Hex, StateOverrides];
    encodeSimulateValidation(userOp: UserOperation): [Hex, any];
    /******************/
    /** UserOp Events */
    getUserOperationEvent(userOpHash: Hex): Promise<Log<bigint, number, false, {
        readonly name: "UserOperationEvent";
        readonly type: "event";
        readonly inputs: readonly [{
            readonly type: "bytes32";
            readonly name: "userOpHash";
            readonly indexed: true;
        }, {
            readonly type: "address";
            readonly name: "sender";
            readonly indexed: true;
        }, {
            readonly type: "address";
            readonly name: "paymaster";
            readonly indexed: true;
        }, {
            readonly type: "uint256";
            readonly name: "nonce";
        }, {
            readonly type: "bool";
            readonly name: "success";
        }, {
            readonly type: "uint256";
            readonly name: "actualGasCost";
        }, {
            readonly type: "uint256";
            readonly name: "actualGasUsed";
        }];
    }, undefined, [{
        readonly name: "UserOperationEvent";
        readonly type: "event";
        readonly inputs: readonly [{
            readonly type: "bytes32";
            readonly name: "userOpHash";
            readonly indexed: true;
        }, {
            readonly type: "address";
            readonly name: "sender";
            readonly indexed: true;
        }, {
            readonly type: "address";
            readonly name: "paymaster";
            readonly indexed: true;
        }, {
            readonly type: "uint256";
            readonly name: "nonce";
        }, {
            readonly type: "bool";
            readonly name: "success";
        }, {
            readonly type: "uint256";
            readonly name: "actualGasCost";
        }, {
            readonly type: "uint256";
            readonly name: "actualGasUsed";
        }];
    }], "UserOperationEvent"> | null>;
    getUserOperationReceipt(hash: Hex): Promise<UserOperationReceipt | null>;
    getUserOperationByHash(hash: Hex): Promise<UserOperationByHashResponse | null>;
    /**************/
    /** Utilities */
    calcPreverificationGas(userOp: Partial<UserOperation>, forSignature?: boolean): number;
    parseValidationResult(userOp: UserOperation, data: Hex): UserOpValidationResult;
    private filterLogs;
}
//# sourceMappingURL=0.0.8.d.ts.map