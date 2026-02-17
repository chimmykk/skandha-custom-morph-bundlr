export default function api(modules) {
    return function getConnectedPeers() {
        return modules.network.getConnectedPeerWithInfo();
    };
}
//# sourceMappingURL=peers.js.map