
// ==========================================
// DATA STRUCTURES VISUALIZER
// ALL 10 MODULES
// ==========================================


// ==========================================
// COMMON TAB NAVIGATION
// ==========================================

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        panels.forEach(p => p.classList.remove("active"));

        tab.classList.add("active");
        document.getElementById(tab.dataset.panel).classList.add("active");
    });
});


// ==========================================
// MODULE 1: STACK
// ==========================================

const stack = [];
const MAX_SIZE = 8;

function renderStack() {
    const visual = document.getElementById("stackVisual");

    document.getElementById("stackCount").textContent =
        `${stack.length} / ${MAX_SIZE}`;

    visual.innerHTML = "";

    if (stack.length === 0) {
        visual.textContent = "Stack is empty";
        return;
    }

    [...stack].reverse().forEach((value, index) => {
        const item = document.createElement("div");
        item.className = "stack-item";
        item.textContent = value;

        if (index === 0) {
            item.textContent = "TOP → " + value;
        }

        visual.appendChild(item);
    });
}

document.getElementById("pushStack").addEventListener("click", () => {
    const input = document.getElementById("stackValue");
    const status = document.getElementById("stackStatus");
    const value = input.value.trim();

    if (!value) {
        status.textContent = "Please enter a value.";
        return;
    }

    if (stack.length === MAX_SIZE) {
        status.textContent = "STACK OVERFLOW! Stack is full.";
        return;
    }

    stack.push(value);
    input.value = "";

    status.textContent = `${value} pushed into the stack.`;
    renderStack();
});

document.getElementById("popStack").addEventListener("click", () => {
    const status = document.getElementById("stackStatus");

    if (stack.length === 0) {
        status.textContent = "STACK UNDERFLOW! Stack is empty.";
        return;
    }

    const removed = stack.pop();
    status.textContent = `${removed} popped from the stack.`;

    renderStack();
});

document.getElementById("peekStack").addEventListener("click", () => {
    const status = document.getElementById("stackStatus");

    if (stack.length === 0) {
        status.textContent = "Stack is empty. Nothing to peek.";
        return;
    }

    status.textContent = `Top element: ${stack[stack.length - 1]}`;
});

document.getElementById("clearStack").addEventListener("click", () => {
    stack.length = 0;
    document.getElementById("stackStatus").textContent =
        "Stack reset successfully.";

    renderStack();
});

renderStack();


// ==========================================
// MODULE 2: TOWER OF HANOI
// ==========================================

const hanoiDisks = document.getElementById("hanoiDisks");
const hanoiBoard = document.getElementById("hanoiBoard");
const hanoiStatus = document.getElementById("hanoiStatus");
const hanoiLog = document.getElementById("hanoiLog");
const hanoiMoveCount = document.getElementById("hanoiMoveCount");

let towers = {};
let hanoiMoves = [];
let currentHanoiMove = 0;
let hanoiTimer = null;

function generateHanoiMoves(n, from, auxiliary, to, moves = []) {
    if (n === 1) {
        moves.push({ disk: 1, from, to });
        return moves;
    }

    generateHanoiMoves(n - 1, from, to, auxiliary, moves);
    moves.push({ disk: n, from, to });
    generateHanoiMoves(n - 1, auxiliary, from, to, moves);

    return moves;
}

function stopHanoiAuto() {
    if (hanoiTimer !== null) {
        clearInterval(hanoiTimer);
        hanoiTimer = null;
    }
}

function renderHanoi() {
    hanoiBoard.querySelectorAll(".hanoi-peg").forEach(peg => {
        const name = peg.dataset.peg;
        const diskStack = peg.querySelector(".disk-stack");

        diskStack.innerHTML = "";

        towers[name].forEach(disk => {
            const element = document.createElement("div");
            element.className = "hanoi-disk";
            element.textContent = disk;
            element.style.width = `${35 + disk * 18}px`;

            diskStack.appendChild(element);
        });
    });

    hanoiMoveCount.textContent =
        `Moves: ${currentHanoiMove} / ${hanoiMoves.length}`;
}

function resetHanoi() {
    stopHanoiAuto();

    const count = Number(hanoiDisks.value);

    towers = { A: [], B: [], C: [] };

    for (let i = count; i >= 1; i--) {
        towers.A.push(i);
    }

    hanoiMoves = generateHanoiMoves(count, "A", "B", "C");
    currentHanoiMove = 0;

    hanoiStatus.textContent = "Ready. Select Next Move or Auto Solve.";
    hanoiLog.textContent = "Move history will appear here.";

    renderHanoi();
}

function performHanoiMove() {
    if (currentHanoiMove >= hanoiMoves.length) {
        stopHanoiAuto();
        hanoiStatus.textContent = "Puzzle completed successfully!";
        return false;
    }

    const move = hanoiMoves[currentHanoiMove];
    const source = towers[move.from];
    const destination = towers[move.to];

    const disk = source.pop();
    destination.push(disk);

    currentHanoiMove++;

    hanoiStatus.textContent =
        `Disk ${disk} moved from ${move.from} to ${move.to}.`;

    const line =
        `Move ${currentHanoiMove}: Disk ${disk} | ${move.from} → ${move.to}`;

    hanoiLog.textContent =
        currentHanoiMove === 1
            ? line
            : hanoiLog.textContent + "\n" + line;

    renderHanoi();

    if (currentHanoiMove === hanoiMoves.length) {
        stopHanoiAuto();
        hanoiStatus.textContent = "Congratulations! Puzzle completed.";
    }

    return true;
}

document.getElementById("hanoiNext").addEventListener("click", () => {
    stopHanoiAuto();
    performHanoiMove();
});

document.getElementById("hanoiAuto").addEventListener("click", () => {
    if (currentHanoiMove >= hanoiMoves.length) {
        hanoiStatus.textContent = "Already completed. Reset to play again.";
        return;
    }

    if (hanoiTimer !== null) return;

    hanoiTimer = setInterval(() => {
        if (!performHanoiMove()) stopHanoiAuto();
    }, 700);
});

document.getElementById("hanoiReset").addEventListener("click", resetHanoi);
hanoiDisks.addEventListener("change", resetHanoi);

resetHanoi();


// ==========================================
// MODULE 3: QUEUE
// ==========================================

const queue = [];

function renderQueue() {
    const visual = document.getElementById("queueVisual");

    document.getElementById("queueCount").textContent =
        `${queue.length} / ${MAX_SIZE}`;

    visual.innerHTML = "";

    if (queue.length === 0) {
        visual.textContent = "Queue is empty";
        return;
    }

    queue.forEach(value => {
        const item = document.createElement("div");
        item.className = "queue-item";
        item.textContent = value;
        visual.appendChild(item);
    });
}

document.getElementById("enqueue").addEventListener("click", () => {
    const input = document.getElementById("queueValue");
    const status = document.getElementById("queueStatus");
    const value = input.value.trim();

    if (!value) {
        status.textContent = "Please enter a value.";
        return;
    }

    if (queue.length === MAX_SIZE) {
        status.textContent = "QUEUE OVERFLOW! Queue is full.";
        return;
    }

    queue.push(value);
    input.value = "";

    status.textContent = `${value} inserted at REAR.`;
    renderQueue();
});

document.getElementById("dequeue").addEventListener("click", () => {
    const status = document.getElementById("queueStatus");

    if (queue.length === 0) {
        status.textContent = "QUEUE UNDERFLOW! Queue is empty.";
        return;
    }

    const removed = queue.shift();

    status.textContent = `${removed} removed from FRONT.`;
    renderQueue();
});

document.getElementById("frontQueue").addEventListener("click", () => {
    const status = document.getElementById("queueStatus");

    status.textContent = queue.length === 0
        ? "Queue is empty."
        : `Front element: ${queue[0]}`;
});

document.getElementById("clearQueue").addEventListener("click", () => {
    queue.length = 0;
    document.getElementById("queueStatus").textContent =
        "Queue reset successfully.";

    renderQueue();
});

renderQueue();


// ==========================================
// MODULE 4: SINGLY LINKED LIST
// ==========================================

let linkedList = [];

function renderLinkedList(highlight = -1) {
    const visual = document.getElementById("linkedListVisual");

    document.getElementById("listCount").textContent =
        `${linkedList.length} nodes`;

    visual.innerHTML = "";

    if (linkedList.length === 0) {
        visual.textContent = "HEAD → NULL";
        document.getElementById("listTraversal").textContent =
            "HEAD → NULL";
        return;
    }

    const head = document.createElement("span");
    head.className = "head-label";
    head.textContent = "HEAD";
    visual.appendChild(head);

    linkedList.forEach((value, index) => {
        const arrow = document.createElement("span");
        arrow.className = "arrow";
        arrow.textContent = "→";
        visual.appendChild(arrow);

        const node = document.createElement("div");
        node.className = "list-node";

        if (index === highlight) node.classList.add("highlight");

        const data = document.createElement("div");
        data.className = "node-data";
        data.textContent = value;

        const next = document.createElement("div");
        next.className = "node-link";
        next.textContent = "next";

        node.append(data, next);
        visual.appendChild(node);
    });

    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.textContent = "→";
    visual.appendChild(arrow);

    const nullNode = document.createElement("span");
    nullNode.className = "null-node";
    nullNode.textContent = "NULL";
    visual.appendChild(nullNode);

    document.getElementById("listTraversal").textContent =
        "HEAD → " + linkedList.join(" → ") + " → NULL";
}

function listInputValue() {
    return document.getElementById("listValue").value.trim();
}

document.getElementById("insertHead").addEventListener("click", () => {
    const value = listInputValue();
    const status = document.getElementById("listStatus");

    if (!value) {
        status.textContent = "Enter a value first.";
        return;
    }

    linkedList.unshift(value);
    document.getElementById("listValue").value = "";

    status.textContent = `${value} inserted at HEAD.`;
    renderLinkedList();
});

document.getElementById("insertTail").addEventListener("click", () => {
    const value = listInputValue();
    const status = document.getElementById("listStatus");

    if (!value) {
        status.textContent = "Enter a value first.";
        return;
    }

    linkedList.push(value);
    document.getElementById("listValue").value = "";

    status.textContent = `${value} inserted at TAIL.`;
    renderLinkedList();
});

document.getElementById("insertPosition").addEventListener("click", () => {
    const value = listInputValue();
    const position = Number(document.getElementById("listPosition").value);
    const status = document.getElementById("listStatus");

    if (!value) {
        status.textContent = "Enter a value first.";
        return;
    }

    if (!Number.isInteger(position) ||
        position < 1 ||
        position > linkedList.length + 1) {
        status.textContent =
            `Enter a position from 1 to ${linkedList.length + 1}.`;
        return;
    }

    linkedList.splice(position - 1, 0, value);

    document.getElementById("listValue").value = "";
    document.getElementById("listPosition").value = "";

    status.textContent = `${value} inserted at position ${position}.`;
    renderLinkedList();
});

document.getElementById("deleteNode").addEventListener("click", () => {
    const value = document.getElementById("deleteValue").value.trim();
    const status = document.getElementById("listStatus");
    const index = linkedList.indexOf(value);

    if (!value) {
        status.textContent = "Enter a value to delete.";
        return;
    }

    if (index === -1) {
        status.textContent = `${value} not found.`;
        return;
    }

    linkedList.splice(index, 1);
    document.getElementById("deleteValue").value = "";

    status.textContent = `${value} deleted successfully.`;
    renderLinkedList();
});

document.getElementById("searchNode").addEventListener("click", () => {
    const value = document.getElementById("searchValue").value.trim();
    const index = linkedList.indexOf(value);
    const status = document.getElementById("listStatus");

    if (!value) {
        status.textContent = "Enter a value to search.";
        return;
    }

    if (index === -1) {
        status.textContent = `${value} not found.`;
        renderLinkedList();
    } else {
        status.textContent = `${value} found at position ${index + 1}.`;
        renderLinkedList(index);
    }
});

document.getElementById("clearList").addEventListener("click", () => {
    linkedList = [];
    document.getElementById("listStatus").textContent =
        "Linked list cleared.";

    renderLinkedList();
});

renderLinkedList();


// ==========================================
// MODULE 5: SPARSE MATRIX
// ==========================================

let sparseInputs = [];

function createSparseMatrix() {
    const rows = Number(document.getElementById("sparseRows").value);
    const cols = Number(document.getElementById("sparseCols").value);
    const visual = document.getElementById("sparseMatrix");
    const status = document.getElementById("sparseStatus");

    if (
        !Number.isInteger(rows) || !Number.isInteger(cols) ||
        rows < 1 || rows > 8 || cols < 1 || cols > 8
    ) {
        status.textContent = "Rows and columns must be between 1 and 8.";
        return;
    }

    sparseInputs = [];

    visual.innerHTML = "";
    visual.style.display = "grid";
    visual.style.gridTemplateColumns = `repeat(${cols}, minmax(45px, 1fr))`;
    visual.style.gap = "8px";

    for (let r = 0; r < rows; r++) {
        sparseInputs[r] = [];

        for (let c = 0; c < cols; c++) {
            const input = document.createElement("input");
            input.type = "number";
            input.value = "0";
            input.setAttribute("aria-label", `Row ${r + 1}, column ${c + 1}`);

            sparseInputs[r][c] = input;
            visual.appendChild(input);
        }
    }

    document.getElementById("sparseResult").textContent =
        "Enter matrix values and click CONVERT.";

    status.textContent = "Matrix created successfully.";
}

document.getElementById("createSparse").addEventListener("click", createSparseMatrix);

document.getElementById("convertSparse").addEventListener("click", () => {
    const result = document.getElementById("sparseResult");
    const status = document.getElementById("sparseStatus");

    if (sparseInputs.length === 0) {
        status.textContent = "Create a matrix first.";
        return;
    }

    const rows = sparseInputs.length;
    const cols = sparseInputs[0].length;

    const triplets = [[rows, cols, 0]];

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const value = Number(sparseInputs[r][c].value);

            if (!Number.isFinite(value)) {
                status.textContent = "Enter valid numeric values.";
                return;
            }

            if (value !== 0) {
                triplets.push([r, c, value]);
            }
        }
    }

    triplets[0][2] = triplets.length - 1;

    const table = document.createElement("table");
    table.className = "sparse-table";

    const heading = document.createElement("tr");

    ["Row", "Column", "Value"].forEach(label => {
        const th = document.createElement("th");
        th.textContent = label;
        heading.appendChild(th);
    });

    table.appendChild(heading);

    triplets.forEach(row => {
        const tr = document.createElement("tr");

        row.forEach(value => {
            const td = document.createElement("td");
            td.textContent = value;
            tr.appendChild(td);
        });

        table.appendChild(tr);
    });

    result.innerHTML = "";
    const title = document.createElement("strong");
    title.textContent = "Triplet Representation";
    result.append(title, table);

    status.textContent =
        `Conversion completed. Non-zero elements: ${triplets[0][2]}.`;
});

createSparseMatrix();


// ==========================================
// MODULE 6: CIRCULAR SINGLY LINKED LIST
// ==========================================

let circularList = [];

function renderCSLL() {
    const visual = document.getElementById("csllVisual");

    document.getElementById("csllCount").textContent =
        `${circularList.length} nodes`;

    visual.innerHTML = "";

    if (circularList.length === 0) {
        visual.textContent = "HEAD → NULL";
        return;
    }

    const head = document.createElement("span");
    head.className = "head-label";
    head.textContent = "HEAD";
    visual.appendChild(head);

    circularList.forEach(value => {
        const arrow = document.createElement("span");
        arrow.className = "arrow";
        arrow.textContent = "→";
        visual.appendChild(arrow);

        const node = document.createElement("div");
        node.className = "list-node";

        const data = document.createElement("div");
        data.className = "node-data";
        data.textContent = value;

        const next = document.createElement("div");
        next.className = "node-link";
        next.textContent = "next";

        node.append(data, next);
        visual.appendChild(node);
    });

    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.textContent = "↶";
    visual.appendChild(arrow);

    const end = document.createElement("span");
    end.className = "null-node";
    end.textContent = "HEAD";
    visual.appendChild(end);
}

document.getElementById("csllInsert").addEventListener("click", () => {
    const input = document.getElementById("csllValue");
    const status = document.getElementById("csllStatus");
    const value = input.value.trim();

    if (!value) {
        status.textContent = "Enter a value first.";
        return;
    }

    circularList.push(value);
    input.value = "";

    status.textContent = `${value} inserted into circular linked list.`;
    renderCSLL();
});

document.getElementById("csllDelete").addEventListener("click", () => {
    const input = document.getElementById("csllValue");
    const status = document.getElementById("csllStatus");
    const value = input.value.trim();

    if (!value) {
        status.textContent = "Enter a value to delete.";
        return;
    }

    const index = circularList.indexOf(value);

    if (index === -1) {
        status.textContent = `${value} not found.`;
        return;
    }

    circularList.splice(index, 1);
    input.value = "";

    status.textContent = `${value} deleted from circular list.`;
    renderCSLL();
});

document.getElementById("csllTraverse").addEventListener("click", () => {
    const output = document.getElementById("csllTraversal");

    if (circularList.length === 0) {
        output.textContent = "Circular linked list is empty.";
        return;
    }

    output.textContent =
        "HEAD → " + circularList.join(" → ") + " → HEAD";
});

document.getElementById("csllClear").addEventListener("click", () => {
    circularList = [];

    document.getElementById("csllStatus").textContent =
        "Circular linked list cleared.";

    document.getElementById("csllTraversal").textContent =
        "Traversal will appear here.";

    renderCSLL();
});

renderCSLL();


// ==========================================
// TREE HELPER FUNCTIONS
// ==========================================

function createTreeNode(value) {
    return {
        value,
        left: null,
        right: null,
        height: 1
    };
}

function renderTree(root, container, showBalance = false) {
    container.innerHTML = "";

    if (!root) {
        container.textContent = "Tree is empty";
        return;
    }

    function buildNode(node) {
        if (!node) return null;

        const wrapper = document.createElement("div");
        wrapper.className = "tree-node-wrapper";

        const circle = document.createElement("div");
        circle.className = "tree-node";
        circle.textContent = node.value;

        if (showBalance) {
            const balance = document.createElement("small");
            balance.className = "balance-label";
            balance.textContent = `BF: ${getBalance(node)}`;
            circle.appendChild(balance);
        }

        wrapper.appendChild(circle);

        if (node.left || node.right) {
            const children = document.createElement("div");
            children.className = "tree-children";

            const left = buildNode(node.left);
            const right = buildNode(node.right);

            const emptyLeft = document.createElement("div");
            emptyLeft.className = "tree-node-wrapper";

            const emptyRight = document.createElement("div");
            emptyRight.className = "tree-node-wrapper";

            children.appendChild(left || emptyLeft);
            children.appendChild(right || emptyRight);

            wrapper.appendChild(children);
        }

        return wrapper;
    }

    const tree = document.createElement("div");
    tree.className = "tree-root";
    tree.appendChild(buildNode(root));

    container.appendChild(tree);
}


// ==========================================
// MODULE 7: TREE TRAVERSAL
// ==========================================

const sampleTree = {
    value: "A",
    left: {
        value: "B",
        left: { value: "D", left: null, right: null },
        right: { value: "E", left: null, right: null }
    },
    right: {
        value: "C",
        left: { value: "F", left: null, right: null },
        right: { value: "G", left: null, right: null }
    }
};

function inorder(node, result = []) {
    if (!node) return result;

    inorder(node.left, result);
    result.push(node.value);
    inorder(node.right, result);

    return result;
}

function preorder(node, result = []) {
    if (!node) return result;

    result.push(node.value);
    preorder(node.left, result);
    preorder(node.right, result);

    return result;
}

function postorder(node, result = []) {
    if (!node) return result;

    postorder(node.left, result);
    postorder(node.right, result);
    result.push(node.value);

    return result;
}

const traversalTree = document.getElementById("traversalTree");
const traversalResult = document.getElementById("traversalResult");

renderTree(sampleTree, traversalTree);

document.getElementById("inorderBtn").addEventListener("click", () => {
    traversalResult.textContent =
        "Inorder (Left, Root, Right): " + inorder(sampleTree).join(" → ");
});

document.getElementById("preorderBtn").addEventListener("click", () => {
    traversalResult.textContent =
        "Preorder (Root, Left, Right): " + preorder(sampleTree).join(" → ");
});

document.getElementById("postorderBtn").addEventListener("click", () => {
    traversalResult.textContent =
        "Postorder (Left, Right, Root): " + postorder(sampleTree).join(" → ");
});

document.getElementById("resetTraversal").addEventListener("click", () => {
    traversalResult.textContent = "Select a traversal method.";
});


// ==========================================
// MODULE 8: BINARY TREE
// ==========================================

let binaryTreeValues = [];

function buildCompleteBinaryTree(values, index = 0) {
    if (index >= values.length) return null;

    const node = createTreeNode(values[index]);

    node.left = buildCompleteBinaryTree(values, 2 * index + 1);
    node.right = buildCompleteBinaryTree(values, 2 * index + 2);

    return node;
}

function renderBinaryTree() {
    const root = buildCompleteBinaryTree(binaryTreeValues);

    renderTree(root, document.getElementById("btVisual"));
}

document.getElementById("btInsert").addEventListener("click", () => {
    const input = document.getElementById("btValue");
    const status = document.getElementById("btStatus");
    const value = input.value.trim();

    if (!value) {
        status.textContent = "Enter a node value.";
        return;
    }

    binaryTreeValues.push(value);
    input.value = "";

    status.textContent = `${value} inserted in level order.`;
    renderBinaryTree();
});

document.getElementById("btDelete").addEventListener("click", () => {
    const status = document.getElementById("btStatus");

    if (binaryTreeValues.length === 0) {
        status.textContent = "Binary tree is empty.";
        return;
    }

    const removed = binaryTreeValues.pop();

    status.textContent = `${removed} deleted from the last position.`;
    renderBinaryTree();
});

document.getElementById("btClear").addEventListener("click", () => {
    binaryTreeValues = [];

    document.getElementById("btStatus").textContent =
        "Binary tree cleared.";

    renderBinaryTree();
});

renderBinaryTree();


// ==========================================
// MODULE 9: BINARY SEARCH TREE
// ==========================================

let bstRoot = null;

function bstInsert(node, value) {
    if (!node) return createTreeNode(value);

    if (value < node.value) {
        node.left = bstInsert(node.left, value);
    } else if (value > node.value) {
        node.right = bstInsert(node.right, value);
    }

    return node;
}

function bstSearch(node, value) {
    if (!node || node.value === value) return node;

    return value < node.value
        ? bstSearch(node.left, value)
        : bstSearch(node.right, value);
}

function bstMinimum(node) {
    while (node.left) node = node.left;
    return node;
}

function bstDelete(node, value) {
    if (!node) return null;

    if (value < node.value) {
        node.left = bstDelete(node.left, value);
    } else if (value > node.value) {
        node.right = bstDelete(node.right, value);
    } else {
        if (!node.left) return node.right;
        if (!node.right) return node.left;

        const successor = bstMinimum(node.right);
        node.value = successor.value;
        node.right = bstDelete(node.right, successor.value);
    }

    return node;
}

function renderBST() {
    renderTree(bstRoot, document.getElementById("bstVisual"));
}

document.getElementById("bstInsert").addEventListener("click", () => {
    const input = document.getElementById("bstValue");
    const result = document.getElementById("bstResult");
    const value = Number(input.value);

    if (input.value.trim() === "" || !Number.isFinite(value)) {
        result.textContent = "Enter a valid number.";
        return;
    }

    if (bstSearch(bstRoot, value)) {
        result.textContent = `${value} already exists in the BST.`;
        return;
    }

    bstRoot = bstInsert(bstRoot, value);
    input.value = "";

    result.textContent = `${value} inserted successfully.`;
    renderBST();
});

document.getElementById("bstSearch").addEventListener("click", () => {
    const input = document.getElementById("bstValue");
    const result = document.getElementById("bstResult");
    const value = Number(input.value);

    if (input.value.trim() === "" || !Number.isFinite(value)) {
        result.textContent = "Enter a valid number to search.";
        return;
    }

    result.textContent = bstSearch(bstRoot, value)
        ? `${value} found in the Binary Search Tree.`
        : `${value} not found in the Binary Search Tree.`;
});

document.getElementById("bstDelete").addEventListener("click", () => {
    const input = document.getElementById("bstValue");
    const result = document.getElementById("bstResult");
    const value = Number(input.value);

    if (input.value.trim() === "" || !Number.isFinite(value)) {
        result.textContent = "Enter a valid number to delete.";
        return;
    }

    if (!bstSearch(bstRoot, value)) {
        result.textContent = `${value} not found.`;
        return;
    }

    bstRoot = bstDelete(bstRoot, value);
    input.value = "";

    result.textContent = `${value} deleted successfully.`;
    renderBST();
});

document.getElementById("bstClear").addEventListener("click", () => {
    bstRoot = null;
    document.getElementById("bstResult").textContent =
        "Binary Search Tree cleared.";

    renderBST();
});

renderBST();


// ==========================================
// MODULE 10: AVL TREE
// ==========================================

let avlRoot = null;

function getHeight(node) {
    return node ? node.height : 0;
}

function getBalance(node) {
    return node
        ? getHeight(node.left) - getHeight(node.right)
        : 0;
}

function updateHeight(node) {
    node.height =
        1 + Math.max(getHeight(node.left), getHeight(node.right));
}

function rotateRight(y) {
    const x = y.left;
    const middle = x.right;

    x.right = y;
    y.left = middle;

    updateHeight(y);
    updateHeight(x);

    return x;
}

function rotateLeft(x) {
    const y = x.right;
    const middle = y.left;

    y.left = x;
    x.right = middle;

    updateHeight(x);
    updateHeight(y);

    return y;
}

function avlInsert(node, value) {
    if (!node) return createTreeNode(value);

    if (value < node.value) {
        node.left = avlInsert(node.left, value);
    } else if (value > node.value) {
        node.right = avlInsert(node.right, value);
    } else {
        return node;
    }

    updateHeight(node);

    const balance = getBalance(node);

    // LEFT LEFT CASE
    if (balance > 1 && value < node.left.value) {
        return rotateRight(node);
    }

    // RIGHT RIGHT CASE
    if (balance < -1 && value > node.right.value) {
        return rotateLeft(node);
    }

    // LEFT RIGHT CASE
    if (balance > 1 && value > node.left.value) {
        node.left = rotateLeft(node.left);
        return rotateRight(node);
    }

    // RIGHT LEFT CASE
    if (balance < -1 && value < node.right.value) {
        node.right = rotateRight(node.right);
        return rotateLeft(node);
    }

    return node;
}

function avlMinimum(node) {
    while (node.left) node = node.left;
    return node;
}

function avlDelete(node, value) {
    if (!node) return null;

    if (value < node.value) {
        node.left = avlDelete(node.left, value);
    } else if (value > node.value) {
        node.right = avlDelete(node.right, value);
    } else {
        if (!node.left || !node.right) {
            node = node.left || node.right;
        } else {
            const successor = avlMinimum(node.right);
            node.value = successor.value;
            node.right = avlDelete(node.right, successor.value);
        }
    }

    if (!node) return null;

    updateHeight(node);

    const balance = getBalance(node);

    // LEFT LEFT CASE
    if (balance > 1 && getBalance(node.left) >= 0) {
        return rotateRight(node);
    }

    // LEFT RIGHT CASE
    if (balance > 1 && getBalance(node.left) < 0) {
        node.left = rotateLeft(node.left);
        return rotateRight(node);
    }

    // RIGHT RIGHT CASE
    if (balance < -1 && getBalance(node.right) <= 0) {
        return rotateLeft(node);
    }

    // RIGHT LEFT CASE
    if (balance < -1 && getBalance(node.right) > 0) {
        node.right = rotateRight(node.right);
        return rotateLeft(node);
    }

    return node;
}

function avlSearch(node, value) {
    if (!node || node.value === value) return node;

    return value < node.value
        ? avlSearch(node.left, value)
        : avlSearch(node.right, value);
}

function renderAVL() {
    renderTree(avlRoot, document.getElementById("avlVisual"), true);
}

document.getElementById("avlInsert").addEventListener("click", () => {
    const input = document.getElementById("avlValue");
    const result = document.getElementById("avlResult");
    const value = Number(input.value);

    if (input.value.trim() === "" || !Number.isFinite(value)) {
        result.textContent = "Enter a valid number.";
        return;
    }

    if (avlSearch(avlRoot, value)) {
        result.textContent = `${value} already exists in the AVL tree.`;
        return;
    }

    avlRoot = avlInsert(avlRoot, value);
    input.value = "";

    result.textContent =
        `${value} inserted. AVL tree balanced automatically.`;

    renderAVL();
});

document.getElementById("avlDelete").addEventListener("click", () => {
    const input = document.getElementById("avlValue");
    const result = document.getElementById("avlResult");
    const value = Number(input.value);

    if (input.value.trim() === "" || !Number.isFinite(value)) {
        result.textContent = "Enter a valid number.";
        return;
    }

    if (!avlSearch(avlRoot, value)) {
        result.textContent = `${value} not found in AVL tree.`;
        return;
    }

    avlRoot = avlDelete(avlRoot, value);
    input.value = "";

    result.textContent =
        `${value} deleted. AVL tree balanced automatically.`;

    renderAVL();
});

document.getElementById("avlClear").addEventListener("click", () => {
    avlRoot = null;

    document.getElementById("avlResult").textContent =
        "AVL tree cleared.";

    renderAVL();
});

renderAVL();


// ==========================================
// END OF DATA STRUCTURES VISUALIZER
// ==========================================
