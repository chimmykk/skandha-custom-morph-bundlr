import publishVerifiedUserOperation from "./publishVerifiedUserOperation";
import publishVerifiedUserOperationJSON from "./publishVerifiedUserOperationJSON";
export function getApi(modules) {
    return {
        publishVerifiedUserOperation: publishVerifiedUserOperation(modules),
        publishVerifiedUserOperationJSON: publishVerifiedUserOperationJSON(modules),
        getPeers() {
            return modules.network.getConnectedPeers().map(peerId => {
                return {
                    cid: peerId.toCID().toString(),
                    str: peerId.toString(),
                    type: peerId.type,
                };
            });
        }
    };
}
//# sourceMappingURL=index.js.map