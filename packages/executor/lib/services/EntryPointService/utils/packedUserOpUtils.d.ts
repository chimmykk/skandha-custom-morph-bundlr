import { UserOperation, PackedUserOperation } from "@skandha/types/lib/contracts/UserOperation";
import { Hex } from "viem";
type BigNumberish = bigint | number | `0x${string}` | `${number}` | string;
export declare function packAccountGasLimits(validationGasLimit: BigNumberish, callGasLimit: BigNumberish): string;
export declare function unpackAccountGasLimits(accountGasLimits: Hex): {
    verificationGasLimit: bigint;
    callGasLimit: bigint;
};
export declare function packUint(high128: BigNumberish, low128: BigNumberish): Hex;
export declare function unpackUint(packed: Hex): [high128: bigint, low128: bigint];
export declare function packPaymasterData(paymaster: Hex, paymasterVerificationGasLimit: BigNumberish, postOpGasLimit: BigNumberish, paymasterData?: Hex): Hex;
export interface ValidationData {
    aggregator: Hex;
    validAfter: number;
    validUntil: number;
}
export declare const maxUint48: number;
export declare const SIG_VALIDATION_FAILED: `0x${string}`;
/**
 * parse validationData as returned from validateUserOp or validatePaymasterUserOp into ValidationData struct
 * @param validationData
 */
export declare function parseValidationData(validationData: BigNumberish): ValidationData;
export declare function mergeValidationDataValues(accountValidationData: BigNumberish, paymasterValidationData: BigNumberish): ValidationData;
/**
 * merge validationData structure returned by paymaster and account
 * @param accountValidationData returned from validateUserOp
 * @param paymasterValidationData returned from validatePaymasterUserOp
 */
export declare function mergeValidationData(accountValidationData: ValidationData, paymasterValidationData: ValidationData): ValidationData;
export declare function packValidationData(validationData: ValidationData): bigint;
export declare function unpackPaymasterAndData(paymasterAndData: Hex): {
    paymaster: Hex;
    paymasterVerificationGas: BigNumberish;
    postOpGasLimit: BigNumberish;
    paymasterData: Hex;
} | null;
export declare function packUserOp(op: UserOperation): PackedUserOperation;
export declare function unpackUserOp(packed: PackedUserOperation): UserOperation;
/**
 * abi-encode the userOperation
 * @param op a PackedUserOp
 * @param forSignature "true" if the hash is needed to calculate the getUserOpHash()
 *  "false" to pack entire UserOp, for calculating the calldata cost of putting it on-chain.
 */
export declare function encodeUserOp(op1: PackedUserOperation | UserOperation, forSignature?: boolean): Hex;
/**
 * calculate the userOpHash of a given userOperation.
 * The userOpHash is a hash of all UserOperation fields, except the "signature" field.
 * The entryPoint uses this value in the emitted UserOperationEvent.
 * A wallet may use this value as the hash to sign (the SampleWallet uses this method)
 * @param op
 * @param entryPoint
 * @param chainId
 */
export declare function getUserOpHash(op: UserOperation, entryPoint: Hex, chainId: number): string;
export {};
//# sourceMappingURL=packedUserOpUtils.d.ts.map