export class TreeNode {
    name: string;
    children: TreeNode[];

    constructor(name: string) {
        this.name = name;
        this.children = [];
    }

    addPath(pathParts: string[]): void {
        if (pathParts.length === 0) return;

        const current = pathParts[0];

        let child = this.children.find(c => c.name === current);

        if (!child) {
            child = new TreeNode(current);
            this.children.push(child);
        }

        child.addPath(pathParts.slice(1));
    }

    display(level: number = 0): void {
        console.log(" ".repeat(level * 2) + this.name);

        for (const child of this.children) {
            child.display(level + 1);
        }
    }
}
