import { globalOptions } from "../../options";
import { nodeHandler } from "./handler";
export const node = {
    command: "node",
    describe: "Quickly bootstrap a bundler node with p2p interface.",
    examples: [
        {
            command: "node --sepolia",
            description: "Start a skandha bundler node on sepolia network",
        },
    ],
    options: globalOptions,
    handler: nodeHandler,
};
//# sourceMappingURL=index.js.map