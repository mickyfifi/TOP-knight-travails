import Node from "./Node.js";

export default class Tree {

    constructor(array) {
        this.root = this.#buildTree(array);
    }

    #buildTree(array) {
        const draft = [...new Set(array)];
        draft.sort();

        return this.#sortedArrayToBST(array, 0, array.length - 1);
    }

    prettyPrint(node, prefix = '', isLeft = true) {
        if (node === null || node === undefined) {
            return;
        }

        this.prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
        console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
        this.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }

    #sortedArrayToBST(arr, start, end) {
        if (start > end) return null;

        let mid = Math.floor(start + (end - start) / 2);
        let root = new Node(arr[mid]);

        // Divide from middle element
        root.left = this.#sortedArrayToBST(arr, start, mid - 1);
        root.right = this.#sortedArrayToBST(arr, mid + 1, end);

        return root;
    }

    includes(value) {
        let result = false;
        this.levelOrderForEach((currValue) => {
            if (currValue == value) {
                result = true;
            }
        });

        return result;
    }

    insert(value) {

        if (this.includes(value) || value == null || value === undefined) {
            return;
        }

        this.#insertRecur(value, this.root);

    }

    #insertRecur(value, node) {
        if (value < node.data) {
            if (!node.left) {
                node.left = new Node(value);
                return;
            }

            this.#insertRecur(value, node.left);
        }

        if (value >= node.data) {
            if (!node.right) {
                node.right = new Node(value);
                return;
            }

            this.#insertRecur(value, node.right);
        }

    }

    deleteItem(value) {
        if (!this.includes(value) || value == null || value === undefined) {
            return;
        }

        const array = [];
        const pushCallback = (node) => array.push(node);

        this.#inOrderForEachRecurNode(pushCallback, this.root);
        const node = array.find((node) => node.data == value);
        const root = array.find((currNode) => currNode.left == node || currNode.right == node);

        // No direct children

        if (!node.left && !node.right) {
            if (root == undefined) {
                this.root = null;
                return;
            }

            if (root.left == node) {
                root.left = null;
            }

            if (root.right == node) {
                root.right = null;
            }

            return;
        }

        // there are direct children
        const directChildren = [];
        if (node.left) {
            directChildren.push(node.left);
        }

        if (node.right) {
            directChildren.push(node.right);
        }

        // 1 direct child
        if (directChildren.length == 1) {
            if (root == undefined) {
                this.root = directChildren[0];
                return;
            }

            if (root.left == node) {
                root.left = directChildren[0];
            }

            if (root.right == node) {
                root.right = directChildren[0];
            }

            return;
        }

        // 2 direct children
        const nodeIndex = array.findIndex((currNode) => currNode == node);
        const tempData = array[nodeIndex + 1].data;
        this.deleteItem(array[nodeIndex + 1].data);

        node.data = tempData;
    }

    levelOrderForEach(callback) {
        if (!callback || typeof callback !== 'function') {
            throw new Error('Callback is required.');
        }
        const queue = [];
        queue.push(this.root);

        while(queue.length > 0) {
            const current = queue.shift();
            callback(current.data);
            if (current.left) {
                queue.push(current.left);
            }
            if (current.right) {
                queue.push(current.right);
            }
        }

    }

    #getNode(value) {
        const queue = [];
        queue.push(this.root);

        while(queue.length > 0) {
            const current = queue.shift();
            if (current.data == value) {
                return current;
            }
            if (current.left) {
                queue.push(current.left);
            }
            if (current.right) {
                queue.push(current.right);
            }
        }

    }

    preOrderForEach(callback) {
        if (!callback || typeof callback !== 'function') {
            throw new Error('Callback is required.');
        }
        this.#preOrderForEachRecur(callback, this.root);
    }

    #preOrderForEachRecur(callback, node) {
        if (node == null) return;

        callback(node.data);

        this.#preOrderForEachRecur(callback, node.left);
        this.#preOrderForEachRecur(callback, node.right);
    }

    inOrderForEach(callback) {
        if (!callback || typeof callback !== 'function') {
            throw new Error('Callback is required.');
        }
        this.#inOrderForEachRecur(callback, this.root);
    }

    #inOrderForEachRecur(callback, node) {
        if (node == null) return;

        this.#inOrderForEachRecur(callback, node.left);
        callback(node.data);
        this.#inOrderForEachRecur(callback, node.right);
    }

    #inOrderForEachRecurNode(callback, node) {
        if (node == null) return;

        this.#inOrderForEachRecurNode(callback, node.left);
        callback(node);
        this.#inOrderForEachRecurNode(callback, node.right);
    }

    postOrderForEach(callback) {
        if (!callback || typeof callback !== 'function') {
            throw new Error('Callback is required.');
        }
        this.#postOrderForEachRecur(callback, this.root);
    }

    #postOrderForEachRecur(callback, node) {
        if (node == null) return;

        this.#postOrderForEachRecur(callback, node.left);
        this.#postOrderForEachRecur(callback, node.right);
        callback(node.data);
    }

    height(value) {
        if (!this.includes(value) || value == null || value === undefined) {
            return undefined;
        }

        const node = this.#getNode(value);
        
        return this.#heightRecur(node).highest;
        
    }

    #heightRecur(node) {
        let left = 0;
        let right = 0;
        
        if (node.left) {
            left += 1;
            left += this.#heightRecur(node.left).highest;
        }

        if (node.right) {
            right += 1;
            right += this.#heightRecur(node.right).highest;
        }

        const highest = left > right ? left : right;

        return {
            'right': right,
            'left': left,
            'highest': highest
            
        };
    }

    depth(value) {
        if (!this.includes(value) || value == null || value === undefined) {
            return undefined;
        }

        // const node = this.#getNode(value);
        
        return this.#depthRecur(value, this.root, 0);
    }

    #depthRecur(value, node, depthCount) {

        if (value == node.data) {
            return depthCount;
        }

        if (value < node.data) {
            if (!node.left) {
                return -1;
            }

            return this.#depthRecur(value, node.left, depthCount + 1);
        }

        if (value >= node.data) {
            if (!node.right) {
                return -1;
            }

            return this.#depthRecur(value, node.right, depthCount + 1);
        }

    }

    isBalanced() {
        const data = this.#heightRecur(this.root);

        return data.left == data.right || data.left - 1 == data.right || data.left == data.right - 1;
    }

    rebalance() {
        const array = [];
        const pushCallback = (node) => array.push(node);

        this.#inOrderForEachRecur(pushCallback, this.root);

        this.root = this.#buildTree(array);
    }

}