import { Signer } from "ethers";
import type { Provider } from "@ethersproject/providers";
import type { ISenderCreator, ISenderCreatorInterface } from "../../interfaces/ISenderCreator.js";
export declare class ISenderCreator__factory {
    static readonly abi: readonly [{
        readonly inputs: readonly [{
            readonly internalType: "bytes";
            readonly name: "initCode";
            readonly type: "bytes";
        }];
        readonly name: "createSender";
        readonly outputs: readonly [{
            readonly internalType: "address";
            readonly name: "sender";
            readonly type: "address";
        }];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }, {
        readonly inputs: readonly [{
            readonly internalType: "address";
            readonly name: "sender";
            readonly type: "address";
        }, {
            readonly internalType: "bytes";
            readonly name: "initCallData";
            readonly type: "bytes";
        }];
        readonly name: "initEip7702Sender";
        readonly outputs: readonly [];
        readonly stateMutability: "nonpayable";
        readonly type: "function";
    }];
    static createInterface(): ISenderCreatorInterface;
    static connect(address: string, signerOrProvider: Signer | Provider): ISenderCreator;
}
//# sourceMappingURL=ISenderCreator__factory.d.ts.map