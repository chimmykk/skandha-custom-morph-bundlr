import { Signer, ContractFactory, Overrides } from "ethers";
import type { Provider, TransactionRequest } from "@ethersproject/providers";
import type { PromiseOrValue } from "../../../common.js";
import type { UserOperationLib, UserOperationLibInterface } from "../../core/UserOperationLib.js";
type UserOperationLibConstructorParams = [signer?: Signer] | ConstructorParameters<typeof ContractFactory>;
export declare class UserOperationLib__factory extends ContractFactory {
    constructor(...args: UserOperationLibConstructorParams);
    deploy(overrides?: Overrides & {
        from?: PromiseOrValue<string>;
    }): Promise<UserOperationLib>;
    getDeployTransaction(overrides?: Overrides & {
        from?: PromiseOrValue<string>;
    }): TransactionRequest;
    attach(address: string): UserOperationLib;
    connect(signer: Signer): UserOperationLib__factory;
    static readonly bytecode = "0x6080806040523460195761010a908161001e823930815050f35b5f80fdfe60808060405260043610156011575f80fd5b5f3560e01c90816325093e1b1460a357508063b29a8ff41460705763ede31502146039575f80fd5b5f7ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffc360112606c57602060405160348152f35b5f80fd5b5f7ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffc360112606c57602060405160148152f35b5f7ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffc360112606c5780602460209252f3fea26469706673582212206c0bddf76305c38ecee142d9696d895633bc04674f00f0bd1cf57310ef192c6264736f6c634300081c0033";
    static readonly abi: readonly [{
        readonly inputs: readonly [];
        readonly name: "PAYMASTER_DATA_OFFSET";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "PAYMASTER_POSTOP_GAS_OFFSET";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }, {
        readonly inputs: readonly [];
        readonly name: "PAYMASTER_VALIDATION_GAS_OFFSET";
        readonly outputs: readonly [{
            readonly internalType: "uint256";
            readonly name: "";
            readonly type: "uint256";
        }];
        readonly stateMutability: "view";
        readonly type: "function";
    }];
    static createInterface(): UserOperationLibInterface;
    static connect(address: string, signerOrProvider: Signer | Provider): UserOperationLib;
}
export {};
//# sourceMappingURL=UserOperationLib__factory.d.ts.map