// ------------------ Node and Tree Functions ------------------

class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

function buildTree(array) {
  const sortedUniqueArray = [...new Set(array)].sort((a, b) => a - b);

  function buildRecursive(arr) {
    if (arr.length === 0) return null;
    const mid = Math.floor(arr.length / 2);
    const root = new Node(arr[mid]);
    root.left = buildRecursive(arr.slice(0, mid));
    root.right = buildRecursive(arr.slice(mid + 1));
    return root;
  }

  return buildRecursive(sortedUniqueArray);
}

// Traversal functions
function levelOrderForEach(root, callback) {
  if (!callback) throw new Error("Callback function required.");
  if (root === null) return;
  const queue = [root];

  while (queue.length > 0) {
    const node = queue.shift();
    callback(node);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
}

function inOrderForEach(root, callback) {
  if (!callback) throw new Error("Callback function required.");
  if (root === null) return;
  inOrderForEach(root.left, callback);
  callback(root);
  inOrderForEach(root.right, callback);
}

function preOrderForEach(root, callback) {
  if (!callback) throw new Error("Callback function required.");
  if (root === null) return;
  callback(root);
  preOrderForEach(root.left, callback);
  preOrderForEach(root.right, callback);
}

function postOrderForEach(root, callback) {
  if (!callback) throw new Error("Callback function required.");
  if (root === null) return;
  postOrderForEach(root.left, callback);
  postOrderForEach(root.right, callback);
  callback(root);
}

// Height and Balance Utilities
function find(root, value) {
  if (root === null) return null;
  if (root.data === value) return root;
  if (value < root.data) return find(root.left, value);
  return find(root.right, value);
}

function height(node) {
  if (node === null) return -1;
  const left = height(node.left);
  const right = height(node.right);
  return Math.max(left, right) + 1;
}

function isBalanced(root) {
  function checkBalance(node) {
    if (node === null) return { balanced: true, height: -1 };
    const left = checkBalance(node.left);
    const right = checkBalance(node.right);

    const balanced =
      left.balanced &&
      right.balanced &&
      Math.abs(left.height - right.height) <= 1;

    return { balanced, height: Math.max(left.height, right.height) + 1 };
  }
  return checkBalance(root).balanced;
}

// Rebalance function
function inOrderArray(root, array = []) {
  if (root === null) return array;
  inOrderArray(root.left, array);
  array.push(root.data);
  inOrderArray(root.right, array);
  return array;
}

function rebalance(root) {
  const values = inOrderArray(root);
  return buildTree(values);
}

// Pretty print tree (for visualization)
const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null) return;
  if (node.right !== null)
    prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  if (node.left !== null)
    prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

// ------------------ DRIVER SCRIPT ------------------

function randomArray(size = 15, max = 100) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * max));
}

// Create tree from random numbers < 100
const randomNums = randomArray();
let root = buildTree(randomNums);

console.log("🌱 Initial Balanced Tree:");
prettyPrint(root);
console.log("Is balanced?", isBalanced(root));

// Print traversals
console.log("\nLevel Order:");
levelOrderForEach(root, (node) => console.log(node.data));

console.log("\nPre Order:");
preOrderForEach(root, (node) => console.log(node.data));

console.log("\nPost Order:");
postOrderForEach(root, (node) => console.log(node.data));

console.log("\nIn Order:");
inOrderForEach(root, (node) => console.log(node.data));

// Unbalance the tree by adding numbers > 100
root.right.right = new Node(120);
root.right.right.right = new Node(150);
root.right.right.right.right = new Node(200);

console.log("\n🌲 Unbalanced Tree:");
prettyPrint(root);
console.log("Is balanced?", isBalanced(root));

// Rebalance the tree
root = rebalance(root);

console.log("\n🌳 Rebalanced Tree:");
prettyPrint(root);
console.log("Is balanced?", isBalanced(root));

// Print traversals again
console.log("\nLevel Order (After Rebalancing):");
levelOrderForEach(root, (node) => console.log(node.data));

console.log("\nPre Order (After Rebalancing):");
preOrderForEach(root, (node) => console.log(node.data));

console.log("\nPost Order (After Rebalancing):");
postOrderForEach(root, (node) => console.log(node.data));

console.log("\nIn Order (After Rebalancing):");
inOrderForEach(root, (node) => console.log(node.data));
