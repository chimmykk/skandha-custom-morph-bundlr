import { toHex, } from "viem";
export function getAuthorizationList(bundle) {
    const authorizationList = [];
    const rpcAuthorizationList = [];
    for (const entry of bundle.entries) {
        const { userOp } = entry;
        if (!userOp.eip7702Auth)
            continue;
        const { address, chainId, nonce, r, s, yParity } = userOp.eip7702Auth;
        // Remove leading zeroes from r and s values
        const rTrimmed = r.startsWith('0x') ? `0x${BigInt(r).toString(16)}` : r;
        const sTrimmed = s.startsWith('0x') ? `0x${BigInt(s).toString(16)}` : s;
        const rpcAuthorization = {
            address,
            chainId: toHex(BigInt(chainId)),
            nonce: toHex(BigInt(nonce)),
            r: rTrimmed,
            s: sTrimmed,
            yParity,
        };
        const authorization = {
            address: address,
            chainId: Number(BigInt(chainId)),
            nonce: Number(BigInt(nonce)),
            r: rTrimmed,
            s: sTrimmed,
            yParity: yParity === "0x0" ? 0 : 1,
        };
        authorizationList.push(authorization);
        rpcAuthorizationList.push(rpcAuthorization);
    }
    return { authorizationList, rpcAuthorizationList };
}
//# sourceMappingURL=eip7702.js.map