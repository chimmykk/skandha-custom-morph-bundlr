import { MempoolEntry } from "../../entities/MempoolEntry";
export function rawEntryToMempoolEntry(raw) {
    return new MempoolEntry({
        ...raw
    });
}
//# sourceMappingURL=utils.js.map