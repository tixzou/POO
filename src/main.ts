import { TreeNode } from "./TreeNode";

const paths: string[] = [
    "/home/josh/project/app/src/index.js",
    "/home/peter/.bashrc",
    "/home/josh/project/app/images/logo1.png",
    "/home/josh/project/app/images/logo2.png",
    "/home/peter/.profile",
    "/home/peter/test",
    "/var/log",
    "/usr/lib/node14",
    "/home/josh/project/app/test.jpg",
    "/home/josh/project/app/images/logo3.png",
    "/opt/apache2",
    "/etc/hosts"
];

const root = new TreeNode("root");

for (const path of paths) {
    const parts = path.split("/").filter(p => p !== "");
    root.addPath(parts);
}

root.display();
