import { Signer } from "ethers";
import type { Provider } from "@ethersproject/providers";
import type { IBLSAccount, IBLSAccountInterface } from "../../../samples/bls/IBLSAccount.js";
export declare class IBLSAccount__factory {
    static readonly abi: readonly [{
        readonly anonymous: false;
        readonly inputs: readonly [{
            readonly indexed: false;
            readonly internalType: "uint256[4]";
            readonly name: "oldPublicKey";
            readonly type: "uint256[4]";
        }, {
            readonly indexed: false;
            readonly internalType: "uint256[4]";
            readonly name: "newPublicKey";
            readonly type: "uint256[4]";
        }];
        readonly name: "PublicKeyChanged";
        readonly type: "event";
    }, {
        readonly inputs: readonly [];
        readonly name: "getBlsPublicKey";
        readonly outputs: readonly [{
            readonly internalType: "uint256[4]";
            readonly name: "";
            readonly type: "uint256[4]";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "sender";
                readonly type: "address";
            }, {
                readonly internalType: "uint256";
                readonly name: "nonce";
                readonly type: "uint256";
            }, {
                readonly internalType: "bytes";
                readonly name: "initCode";
                readonly type: "bytes";
            }, {
                readonly internalType: "bytes";
                readonly name: "callData";
                readonly type: "bytes";
            }, {
                readonly internalType: "bytes32";
                readonly name: "accountGasLimits";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint256";
                readonly name: "preVerificationGas";
                readonly type: "uint256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "gasFees";
                readonly type: "bytes32";
            }, {
                readonly internalType: "bytes";
                readonly name: "paymasterAndData";
                readonly type: "bytes";
            }, {
                readonly internalType: "bytes";
                readonly name: "signature";
                readonly type: "bytes";
            }];
            readonly internalType: "struct PackedUserOperation";
            readonly name: "userOp";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "userOpHash";
            readonly type: "bytes32";
        }, {
            readonly internalType: "uint256";
            readonly name: "missingAccountFunds";
            readonly type: "uint256";
        }];
        readonly name: "validateUserOp";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "validationData";
            readonly type: "uint256";
        }];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }];
    static createInterface(): IBLSAccountInterface;
    static connect(address: string, signerOrProvider: Signer | Provider): IBLSAccount;
}
//# sourceMappingURL=IBLSAccount__factory.d.ts.map