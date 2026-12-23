import type { Topic } from '../../types';

export const treeTopic: Topic = {
    id: 'tree',
    name: 'Tree',
    icon: '🌳',
    description: 'Problems involving binary trees, BSTs, traversals, and tree-based algorithms.',
    color: '#C44DFF',
    problems: [
      {
        id: 'tree-1',
        title: 'Maximum Depth of Binary Tree',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/',
        description: 'Given the root of a binary tree, return its maximum depth.',
        language: 'python',
        solution: `class Solution:
    def maxDepth(self, root: Optional[TreeNode]) -> int:
        if not root:
            return 0
        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))`
      },
      {
        id: 'tree-2',
        title: 'Invert Binary Tree',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/invert-binary-tree/',
        description: 'Given the root of a binary tree, invert the tree, and return its root.',
        language: 'python',
        solution: `class Solution:
    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        if not root:
            return None
        root.left, root.right = self.invertTree(root.right), self.invertTree(root.left)
        return root`
      },
      {
        id: 'tree-3',
        title: 'Validate Binary Search Tree',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/validate-binary-search-tree/',
        description: 'Given the root of a binary tree, determine if it is a valid binary search tree (BST).',
        language: 'python',
        solution: `class Solution:
    def isValidBST(self, root: Optional[TreeNode]) -> bool:
        def validate(node, low=float('-inf'), high=float('inf')):
            if not node:
                return True
            if node.val <= low or node.val >= high:
                return False
            return (validate(node.left, low, node.val) and 
                    validate(node.right, node.val, high))
        return validate(root)`
      },
      {
        id: 'tree-4',
        title: 'Lowest Common Ancestor of BST',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/',
        description: 'Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes.',
        language: 'python',
        solution: `class Solution:
    def lowestCommonAncestor(self, root: TreeNode, p: TreeNode, q: TreeNode) -> TreeNode:
        while root:
            if p.val < root.val and q.val < root.val:
                root = root.left
            elif p.val > root.val and q.val > root.val:
                root = root.right
            else:
                return root`
      },
      {
  id: 'tree-5',
  title: 'Binary Tree Level Order Traversal',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/binary-tree-level-order-traversal/',
  description: 'Given the root of a binary tree, return the level order traversal of its nodes\' values (i.e., from left to right, level by level).',
  language: 'python',
  solution: `class Solution:
    def levelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:
        if not root:
            return []
        result = []
        queue = deque([root])
        while queue:
            level = []
            for _ in range(len(queue)):
                node = queue.popleft()
                level.append(node.val)
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
            result.append(level)
        return result`
},
{
        id: 'tree-6',
        title: 'Binary Tree Right Side View',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/binary-tree-right-side-view/',
        description: 'Given the root of a binary tree, imagine yourself standing on the right side of it. Return the values of the nodes you can see ordered from top to bottom.',
        language: 'python',
        solution: `class Solution:
    def rightSideView(self, root: Optional[TreeNode]) -> List[int]:
        from collections import deque
        if not root:
            return []
        result = []
        queue = deque([root])
        while queue:
            for i in range(len(queue)):
                node = queue.popleft()
                if i == 0:
                    result.append(node.val)
                if node.right:
                    queue.append(node.right)
                if node.left:
                    queue.append(node.left)
        return result`,
      },
      {
        id: 'tree-7',
        title: 'Count Good Nodes in Binary Tree',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/count-good-nodes-in-binary-tree/',
        description: 'Given a binary tree root, a node X in the tree is named good if in the path from root to X there are no nodes with a value greater than X. Return the number of good nodes in the binary tree.',
        language: 'python',
        solution: `class Solution:
    def goodNodes(self, root: TreeNode) -> int:
        def dfs(node, max_val):
            if not node:
                return 0
            good = 1 if node.val >= max_val else 0
            max_val = max(max_val, node.val)
            good += dfs(node.left, max_val)
            good += dfs(node.right, max_val)
            return good
        return dfs(root, root.val)`,
      },
      {
        id: 'tree-8',
        title: 'Binary Tree Zigzag Level Order Traversal',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/',
        description: 'Given the root of a binary tree, return the zigzag level order traversal of its nodes values. (i.e., from left to right, then right to left for the next level and alternate between).',
        language: 'python',
        solution: `class Solution:
    def zigzagLevelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:
        from collections import deque
        if not root:
            return []
        result = []
        queue = deque([root])
        left_to_right = True
        while queue:
            level = []
            for _ in range(len(queue)):
                node = queue.popleft()
                level.append(node.val)
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
            result.append(level if left_to_right else level[::-1])
            left_to_right = not left_to_right
        return result`,
      },
      {
        id: 'tree-9',
        title: 'Diameter of Binary Tree',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/diameter-of-binary-tree/',
        description: 'Given the root of a binary tree, return the length of the diameter of the tree. The diameter is the length of the longest path between any two nodes which may or may not pass through the root.',
        language: 'python',
        solution: `class Solution:
    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        result = 0
        def dfs(node) -> int:
            nonlocal result
            if not node:
                return 0
            left = dfs(node.left)
            right = dfs(node.right)
            result = max(result, left + right)
            return 1 + max(left, right)
        dfs(root)
        return result`,
      },
      {
        id: 'tree-10',
        title: 'Balanced Binary Tree',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/balanced-binary-tree/',
        description: 'Given a binary tree, determine if it is height-balanced. A height-balanced binary tree is a binary tree in which the depth of the two subtrees of every node never differs by more than one.',
        language: 'python',
        solution: `class Solution:
    def isBalanced(self, root: Optional[TreeNode]) -> bool:
        def dfs(node) -> int:
            if not node:
                return 0
            left = dfs(node.left)
            right = dfs(node.right)
            if left == -1 or right == -1 or abs(left - right) > 1:
                return -1
            return 1 + max(left, right)
        return dfs(root) != -1`,
      },
      {
        id: 'tree-11',
        title: 'Same Tree',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/same-tree/',
        description: 'Given the roots of two binary trees p and q, write a function to check if they are the same or not. Two binary trees are considered the same if they are structurally identical and the nodes have the same value.',
        language: 'python',
        solution: `class Solution:
    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:
        if not p and not q:
            return True
        if not p or not q:
            return False
        if p.val != q.val:
            return False
        return self.isSameTree(p.left, q.left) and self.isSameTree(p.right, q.right)`,
      },
      {
        id: 'tree-12',
        title: 'Subtree of Another Tree',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/subtree-of-another-tree/',
        description: 'Given the roots of two binary trees root and subRoot, return true if there is a subtree of root with the same structure and node values as subRoot and false otherwise.',
        language: 'python',
        solution: `class Solution:
    def isSubtree(self, root: Optional[TreeNode], subRoot: Optional[TreeNode]) -> bool:
        def isSame(s, t):
            if not s and not t:
                return True
            if not s or not t:
                return False
            return s.val == t.val and isSame(s.left, t.left) and isSame(s.right, t.right)
        if not root:
            return False
        if isSame(root, subRoot):
            return True
        return self.isSubtree(root.left, subRoot) or self.isSubtree(root.right, subRoot)`,
      },
      {
        id: 'tree-13',
        title: 'Path Sum',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/path-sum/',
        description: 'Given the root of a binary tree and an integer targetSum, return true if the tree has a root-to-leaf path such that adding up all the values along the path equals targetSum.',
        language: 'python',
        solution: `class Solution:
    def hasPathSum(self, root: Optional[TreeNode], targetSum: int) -> bool:
        if not root:
            return False
        if not root.left and not root.right:
            return root.val == targetSum
        return self.hasPathSum(root.left, targetSum - root.val) or \
               self.hasPathSum(root.right, targetSum - root.val)`,
      },
      {
        id: 'tree-14',
        title: 'Binary Tree Maximum Path Sum',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/',
        description: 'Given the root of a binary tree, return the maximum path sum of any non-empty path. A path is a sequence of nodes where each pair of adjacent nodes has an edge, and no node appears more than once.',
        language: 'python',
        solution: `class Solution:
    def maxPathSum(self, root: Optional[TreeNode]) -> int:
        result = [root.val]
        def dfs(node) -> int:
            if not node:
                return 0
            left = max(dfs(node.left), 0)
            right = max(dfs(node.right), 0)
            result[0] = max(result[0], node.val + left + right)
            return node.val + max(left, right)
        dfs(root)
        return result[0]`,
      },
      {
        id: 'tree-15',
        title: 'Construct Binary Tree from Preorder and Inorder Traversal',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/',
        description: 'Given two integer arrays preorder and inorder where preorder is the preorder traversal and inorder is the inorder traversal of the same tree, construct and return the binary tree.',
        language: 'python',
        solution: `class Solution:
    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:
        if not preorder or not inorder:
            return None
        root = TreeNode(preorder[0])
        mid = inorder.index(preorder[0])
        root.left = self.buildTree(preorder[1:mid+1], inorder[:mid])
        root.right = self.buildTree(preorder[mid+1:], inorder[mid+1:])
        return root`,
      },
      {
        id: 'tree-16',
        title: 'Kth Smallest Element in a BST',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/',
        description: 'Given the root of a binary search tree and an integer k, return the kth smallest value of all the values of the nodes in the tree.',
        language: 'python',
        solution: `class Solution:
    def kthSmallest(self, root: Optional[TreeNode], k: int) -> int:
        stack = []
        curr = root
        count = 0
        while curr or stack:
            while curr:
                stack.append(curr)
                curr = curr.left
            curr = stack.pop()
            count += 1
            if count == k:
                return curr.val
            curr = curr.right`,
      },
      {
        id: 'tree-17',
        title: 'Lowest Common Ancestor of a Binary Tree',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/',
        description: 'Given a binary tree, find the lowest common ancestor (LCA) of two given nodes p and q. The LCA is the lowest node that has both p and q as descendants.',
        language: 'python',
        solution: `class Solution:
    def lowestCommonAncestor(self, root: TreeNode, p: TreeNode, q: TreeNode) -> TreeNode:
        if not root or root == p or root == q:
            return root
        left = self.lowestCommonAncestor(root.left, p, q)
        right = self.lowestCommonAncestor(root.right, p, q)
        if left and right:
            return root
        return left or right`,
      },
      {
        id: 'tree-18',
        title: 'Serialize and Deserialize Binary Tree',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/',
        description: 'Design an algorithm to serialize and deserialize a binary tree. Serialization is the process of converting a tree to a string, and deserialization is converting a string back to a tree.',
        language: 'python',
        solution: `class Codec:
    def serialize(self, root: Optional[TreeNode]) -> str:
        if not root:
            return 'N'
        return str(root.val) + ',' + self.serialize(root.left) + ',' + self.serialize(root.right)

    def deserialize(self, data: str) -> Optional[TreeNode]:
        vals = iter(data.split(','))
        def dfs():
            val = next(vals)
            if val == 'N':
                return None
            node = TreeNode(int(val))
            node.left = dfs()
            node.right = dfs()
            return node
        return dfs()`,
      },
      {
        id: 'tree-19',
        title: 'Binary Tree Level Order Traversal II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/binary-tree-level-order-traversal-ii/',
        description: 'Given the root of a binary tree, return the bottom-up level order traversal of its nodes values (from left to right, level by level from leaf to root).',
        language: 'python',
        solution: `class Solution:
    def levelOrderBottom(self, root: Optional[TreeNode]) -> List[List[int]]:
        from collections import deque
        if not root:
            return []
        result = []
        queue = deque([root])
        while queue:
            level = []
            for _ in range(len(queue)):
                node = queue.popleft()
                level.append(node.val)
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
            result.append(level)
        return result[::-1]`,
      },
      {
        id: 'tree-20',
        title: 'Path Sum II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/path-sum-ii/',
        description: 'Given the root of a binary tree and an integer targetSum, return all root-to-leaf paths where the sum of the node values equals targetSum.',
        language: 'python',
        solution: `class Solution:
    def pathSum(self, root: Optional[TreeNode], targetSum: int) -> List[List[int]]:
        result = []
        def dfs(node, path, remaining):
            if not node:
                return
            path.append(node.val)
            if not node.left and not node.right and remaining == node.val:
                result.append(path[:])
            dfs(node.left, path, remaining - node.val)
            dfs(node.right, path, remaining - node.val)
            path.pop()
        dfs(root, [], targetSum)
        return result`,
      },
      {
        id: 'tree-21',
        title: 'Flatten Binary Tree to Linked List',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/flatten-binary-tree-to-linked-list/',
        description: 'Given the root of a binary tree, flatten the tree into a linked list in-place. The linked list should use the same TreeNode class where the right child pointer points to the next node and the left child pointer is always null.',
        language: 'python',
        solution: `class Solution:
    def flatten(self, root: Optional[TreeNode]) -> None:
        curr = root
        while curr:
            if curr.left:
                prev = curr.left
                while prev.right:
                    prev = prev.right
                prev.right = curr.right
                curr.right = curr.left
                curr.left = None
            curr = curr.right`,
      },
      {
        id: 'tree-22',
        title: 'Symmetric Tree',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/symmetric-tree/',
        description: 'Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).',
        language: 'python',
        solution: `class Solution:
    def isSymmetric(self, root: Optional[TreeNode]) -> bool:
        def isMirror(left, right) -> bool:
            if not left and not right:
                return True
            if not left or not right:
                return False
            return (left.val == right.val and
                    isMirror(left.left, right.right) and
                    isMirror(left.right, right.left))
        return isMirror(root.left, root.right)`,
      },
      {
        id: 'tree-23',
        title: 'Binary Search Tree Iterator',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/binary-search-tree-iterator/',
        description: 'Implement the BSTIterator class that represents an iterator over the in-order traversal of a BST. next() returns the next smallest number and hasNext() returns true if there is a next number.',
        language: 'python',
        solution: `class BSTIterator:
    def __init__(self, root: Optional[TreeNode]):
        self.stack = []
        self._push_left(root)

    def _push_left(self, node):
        while node:
            self.stack.append(node)
            node = node.left

    def next(self) -> int:
        node = self.stack.pop()
        self._push_left(node.right)
        return node.val

    def hasNext(self) -> bool:
        return len(self.stack) > 0`,
      },
      {
        id: 'tree-24',
        title: 'Populating Next Right Pointers in Each Node',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/populating-next-right-pointers-in-each-node/',
        description: 'Given a perfect binary tree where all leaves are on the same level, populate each next pointer to point to its next right node. If there is no next right node, the next pointer should be set to NULL.',
        language: 'python',
        solution: `class Solution:
    def connect(self, root: Optional[Node]) -> Optional[Node]:
        if not root:
            return root
        from collections import deque
        queue = deque([root])
        while queue:
            size = len(queue)
            for i in range(size):
                node = queue.popleft()
                if i < size - 1:
                    node.next = queue[0]
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
        return root`,
      },
      {
        id: 'tree-25',
        title: 'Sum Root to Leaf Numbers',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/sum-root-to-leaf-numbers/',
        description: 'Given a binary tree containing digits from 0-9, each root-to-leaf path represents a number. Return the total sum of all root-to-leaf numbers.',
        language: 'python',
        solution: `class Solution:
    def sumNumbers(self, root: Optional[TreeNode]) -> int:
        def dfs(node, curr) -> int:
            if not node:
                return 0
            curr = curr * 10 + node.val
            if not node.left and not node.right:
                return curr
            return dfs(node.left, curr) + dfs(node.right, curr)
        return dfs(root, 0)`,
      },
      {
        id: 'tree-26',
        title: 'House Robber III',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/house-robber-iii/',
        description: 'Given the root of a binary tree where each node contains money, return the maximum amount of money you can rob without alerting the police. You cannot rob directly-linked nodes.',
        language: 'python',
        solution: `class Solution:
    def rob(self, root: Optional[TreeNode]) -> int:
        def dfs(node):
            if not node:
                return (0, 0)
            left_rob, left_skip = dfs(node.left)
            right_rob, right_skip = dfs(node.right)
            rob = node.val + left_skip + right_skip
            skip = max(left_rob, left_skip) + max(right_rob, right_skip)
            return (rob, skip)
        return max(dfs(root))`,
      },
      {
        id: 'tree-27',
        title: 'Delete Node in a BST',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/delete-node-in-a-bst/',
        description: 'Given a root node reference of a BST and a key, delete the node with the given key in the BST. Return the root node reference of the BST.',
        language: 'python',
        solution: `class Solution:
    def deleteNode(self, root: Optional[TreeNode], key: int) -> Optional[TreeNode]:
        if not root:
            return None
        if key < root.val:
            root.left = self.deleteNode(root.left, key)
        elif key > root.val:
            root.right = self.deleteNode(root.right, key)
        else:
            if not root.left:
                return root.right
            if not root.right:
                return root.left
            curr = root.right
            while curr.left:
                curr = curr.left
            root.val = curr.val
            root.right = self.deleteNode(root.right, root.val)
        return root`,
      },
      {
        id: 'tree-28',
        title: 'Convert Sorted Array to Binary Search Tree',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/',
        description: 'Given an integer array nums where the elements are sorted in ascending order, convert it to a height-balanced binary search tree.',
        language: 'python',
        solution: `class Solution:
    def sortedArrayToBST(self, nums: List[int]) -> Optional[TreeNode]:
        if not nums:
            return None
        mid = len(nums) // 2
        root = TreeNode(nums[mid])
        root.left = self.sortedArrayToBST(nums[:mid])
        root.right = self.sortedArrayToBST(nums[mid+1:])
        return root`,
      },
      {
        id: 'tree-29',
        title: 'Recover Binary Search Tree',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/recover-binary-search-tree/',
        description: 'You are given the root of a binary search tree where exactly two nodes were swapped by mistake. Recover the tree without changing its structure.',
        language: 'python',
        solution: `class Solution:
    def recoverTree(self, root: Optional[TreeNode]) -> None:
        first = second = prev = None
        def inorder(node):
            nonlocal first, second, prev
            if not node:
                return
            inorder(node.left)
            if prev and prev.val > node.val:
                if not first:
                    first = prev
                second = node
            prev = node
            inorder(node.right)
        inorder(root)
        first.val, second.val = second.val, first.val`,
      },
      {
        id: 'tree-30',
        title: 'Maximum Width of Binary Tree',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-width-of-binary-tree/',
        description: 'Given the root of a binary tree, return the maximum width of the given tree. The maximum width is the maximum width among all levels. The width of one level is the length between the end-nodes.',
        language: 'python',
        solution: `class Solution:
    def widthOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        from collections import deque
        if not root:
            return 0
        result = 0
        queue = deque([(root, 0)])
        while queue:
            size = len(queue)
            _, first_idx = queue[0]
            for _ in range(size):
                node, idx = queue.popleft()
                if node.left:
                    queue.append((node.left, 2 * idx))
                if node.right:
                    queue.append((node.right, 2 * idx + 1))
            result = max(result, idx - first_idx + 1)
        return result`,
      },
      {
        id: 'tree-31',
        title: 'Vertical Order Traversal of a Binary Tree',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/',
        description: 'Given the root of a binary tree, calculate the vertical order traversal. For each node at position (row, col), its left child is at (row+1, col-1) and right child is at (row+1, col+1). Return the node values column by column.',
        language: 'python',
        solution: `class Solution:
    def verticalTraversal(self, root: Optional[TreeNode]) -> List[List[int]]:
        from collections import defaultdict
        nodes = []
        def dfs(node, row, col):
            if not node:
                return
            nodes.append((col, row, node.val))
            dfs(node.left, row + 1, col - 1)
            dfs(node.right, row + 1, col + 1)
        dfs(root, 0, 0)
        nodes.sort()
        result = []
        groups = defaultdict(list)
        for col, row, val in nodes:
            groups[col].append(val)
        for col in sorted(groups):
            result.append(groups[col])
        return result`,
      },
      {
        id: 'tree-32',
        title: 'Binary Tree Cameras',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/binary-tree-cameras/',
        description: 'Given a binary tree, place cameras on some nodes such that every node is monitored. A camera at a node monitors its parent, itself, and its children. Return the minimum number of cameras needed.',
        language: 'python',
        solution: `class Solution:
    def minCameraCover(self, root: Optional[TreeNode]) -> int:
        result = 0
        def dfs(node) -> int:
            nonlocal result
            if not node:
                return 2
            left = dfs(node.left)
            right = dfs(node.right)
            if left == 0 or right == 0:
                result += 1
                return 1
            if left == 1 or right == 1:
                return 2
            return 0
        if dfs(root) == 0:
            result += 1
        return result`,
      },
      {
        id: 'tree-33',
        title: 'All Nodes Distance K in Binary Tree',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/',
        description: 'Given the root of a binary tree, a target node, and an integer k, return an array of the values of all nodes that have a distance k from the target node.',
        language: 'python',
        solution: `class Solution:
    def distanceK(self, root: TreeNode, target: TreeNode, k: int) -> List[int]:
        from collections import defaultdict, deque
        graph = defaultdict(list)
        def dfs(node, parent):
            if not node:
                return
            if parent:
                graph[node.val].append(parent.val)
                graph[parent.val].append(node.val)
            dfs(node.left, node)
            dfs(node.right, node)
        dfs(root, None)
        visited = {target.val}
        queue = deque([(target.val, 0)])
        result = []
        while queue:
            node, dist = queue.popleft()
            if dist == k:
                result.append(node)
            for neighbor in graph[node]:
                if neighbor not in visited:
                    visited.add(neighbor)
                    queue.append((neighbor, dist + 1))
        return result`,
      },
      {
        id: 'tree-34',
        title: 'Find Duplicate Subtrees',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-duplicate-subtrees/',
        description: 'Given the root of a binary tree, return all duplicate subtrees. For each kind of duplicate subtrees, you only need to return the root node of any one of them.',
        language: 'python',
        solution: `class Solution:
    def findDuplicateSubtrees(self, root: Optional[TreeNode]) -> List[Optional[TreeNode]]:
        from collections import defaultdict
        count = defaultdict(int)
        result = []
        def serialize(node) -> str:
            if not node:
                return '#'
            serial = str(node.val) + ',' + serialize(node.left) + ',' + serialize(node.right)
            count[serial] += 1
            if count[serial] == 2:
                result.append(node)
            return serial
        serialize(root)
        return result`,
      },
      {
        id: 'tree-35',
        title: 'Cousins in Binary Tree',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/cousins-in-binary-tree/',
        description: 'Given the root of a binary tree with unique values and two nodes x and y, return true if the nodes are cousins. Two nodes are cousins if they are at the same depth with different parents.',
        language: 'python',
        solution: `class Solution:
    def isCousins(self, root: Optional[TreeNode], x: int, y: int) -> bool:
        from collections import deque
        queue = deque([(root, None, 0)])
        x_info = y_info = None
        while queue:
            node, parent, depth = queue.popleft()
            if node.val == x:
                x_info = (parent, depth)
            if node.val == y:
                y_info = (parent, depth)
            if x_info and y_info:
                break
            if node.left:
                queue.append((node.left, node.val, depth + 1))
            if node.right:
                queue.append((node.right, node.val, depth + 1))
        return x_info[1] == y_info[1] and x_info[0] != y_info[0]`,
      },
      {
        id: 'tree-36',
        title: 'Amount of Time for Binary Tree to Be Infected',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/',
        description: 'Given the root of a binary tree and an integer start, return the number of minutes needed for the entire tree to be infected starting from the node with value start.',
        language: 'python',
        solution: `class Solution:
    def amountOfTime(self, root: Optional[TreeNode], start: int) -> int:
        from collections import defaultdict, deque
        graph = defaultdict(list)
        def dfs(node, parent):
            if not node:
                return
            if parent:
                graph[node.val].append(parent)
                graph[parent].append(node.val)
            dfs(node.left, node.val)
            dfs(node.right, node.val)
        dfs(root, None)
        visited = {start}
        queue = deque([start])
        time = -1
        while queue:
            time += 1
            for _ in range(len(queue)):
                node = queue.popleft()
                for neighbor in graph[node]:
                    if neighbor not in visited:
                        visited.add(neighbor)
                        queue.append(neighbor)
        return time`,
      },
      {
        id: 'tree-37',
        title: 'Longest ZigZag Path in a Binary Tree',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/',
        description: 'Given the root of a binary tree, return the length of the longest ZigZag path contained in that tree. A ZigZag path alternates between left and right child nodes.',
        language: 'python',
        solution: `class Solution:
    def longestZigZag(self, root: Optional[TreeNode]) -> int:
        result = 0
        def dfs(node, direction, length):
            nonlocal result
            if not node:
                return
            result = max(result, length)
            if direction == 'left':
                dfs(node.left, 'right', 1)
                dfs(node.right, 'left', length + 1)
            else:
                dfs(node.right, 'left', 1)
                dfs(node.left, 'right', length + 1)
        dfs(root.left, 'right', 1)
        dfs(root.right, 'left', 1)
        return result`,
      },
      {
        id: 'tree-38',
        title: 'Maximum Difference Between Node and Ancestor',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-difference-between-node-and-ancestor/',
        description: 'Given the root of a binary tree, find the maximum value v for which there exist different nodes a and b where v = |a.val - b.val| and a is an ancestor of b.',
        language: 'python',
        solution: `class Solution:
    def maxAncestorDiff(self, root: Optional[TreeNode]) -> int:
        result = 0
        def dfs(node, curr_min, curr_max):
            nonlocal result
            if not node:
                result = max(result, curr_max - curr_min)
                return
            curr_min = min(curr_min, node.val)
            curr_max = max(curr_max, node.val)
            dfs(node.left, curr_min, curr_max)
            dfs(node.right, curr_min, curr_max)
        dfs(root, root.val, root.val)
        return result`,
      },
      {
        id: 'tree-39',
        title: 'Check Completeness of a Binary Tree',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/check-completeness-of-a-binary-tree/',
        description: 'Given the root of a binary tree, determine if it is a complete binary tree. A complete binary tree has all levels filled except possibly the last, which is filled from left to right.',
        language: 'python',
        solution: `class Solution:
    def isCompleteTree(self, root: Optional[TreeNode]) -> bool:
        from collections import deque
        queue = deque([root])
        found_none = False
        while queue:
            node = queue.popleft()
            if not node:
                found_none = True
            else:
                if found_none:
                    return False
                queue.append(node.left)
                queue.append(node.right)
        return True`,
      },
      {
        id: 'tree-40',
        title: 'Insert into a Binary Search Tree',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/insert-into-a-binary-search-tree/',
        description: 'Given the root node of a binary search tree and a value to insert, insert the value into the BST and return the root node. It is guaranteed the new value does not exist in the original BST.',
        language: 'python',
        solution: `class Solution:
    def insertIntoBST(self, root: Optional[TreeNode], val: int) -> Optional[TreeNode]:
        if not root:
            return TreeNode(val)
        if val < root.val:
            root.left = self.insertIntoBST(root.left, val)
        else:
            root.right = self.insertIntoBST(root.right, val)
        return root`,
      },
      {
        id: 'tree-41',
        title: 'Search in a Binary Search Tree',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/search-in-a-binary-search-tree/',
        description: 'Given the root of a BST and an integer val, find the node in the BST that has a value equal to val and return the subtree rooted at that node. If no such node exists, return null.',
        language: 'python',
        solution: `class Solution:
    def searchBST(self, root: Optional[TreeNode], val: int) -> Optional[TreeNode]:
        while root:
            if val == root.val:
                return root
            elif val < root.val:
                root = root.left
            else:
                root = root.right
        return None`,
      },
      {
        id: 'tree-42',
        title: 'Range Sum of BST',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/range-sum-of-bst/',
        description: 'Given the root node of a binary search tree and two integers low and high, return the sum of values of all nodes with a value in the inclusive range [low, high].',
        language: 'python',
        solution: `class Solution:
    def rangeSumBST(self, root: Optional[TreeNode], low: int, high: int) -> int:
        if not root:
            return 0
        total = 0
        if low <= root.val <= high:
            total += root.val
        if root.val > low:
            total += self.rangeSumBST(root.left, low, high)
        if root.val < high:
            total += self.rangeSumBST(root.right, low, high)
        return total`,
      },
      {
        id: 'tree-43',
        title: 'Trim a Binary Search Tree',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/trim-a-binary-search-tree/',
        description: 'Given the root of a binary search tree and the values low and high, trim the tree so that all its values are in the range [low, high]. Return the root of the trimmed binary search tree.',
        language: 'python',
        solution: `class Solution:
    def trimBST(self, root: Optional[TreeNode], low: int, high: int) -> Optional[TreeNode]:
        if not root:
            return None
        if root.val < low:
            return self.trimBST(root.right, low, high)
        if root.val > high:
            return self.trimBST(root.left, low, high)
        root.left = self.trimBST(root.left, low, high)
        root.right = self.trimBST(root.right, low, high)
        return root`,
      },
      {
        id: 'tree-44',
        title: 'N-ary Tree Level Order Traversal',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/n-ary-tree-level-order-traversal/',
        description: 'Given an n-ary tree, return the level order traversal of its nodes values.',
        language: 'python',
        solution: `class Solution:
    def levelOrder(self, root: Optional[Node]) -> List[List[int]]:
        from collections import deque
        if not root:
            return []
        result = []
        queue = deque([root])
        while queue:
            level = []
            for _ in range(len(queue)):
                node = queue.popleft()
                level.append(node.val)
                for child in node.children:
                    queue.append(child)
            result.append(level)
        return result`,
      },
      {
        id: 'tree-45',
        title: 'Maximum Level Sum of a Binary Tree',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/',
        description: 'Given the root of a binary tree, return the smallest level x such that the sum of all the values of nodes at level x is maximal.',
        language: 'python',
        solution: `class Solution:
    def maxLevelSum(self, root: Optional[TreeNode]) -> int:
        from collections import deque
        queue = deque([root])
        max_sum = float('-inf')
        result = 1
        level = 0
        while queue:
            level += 1
            level_sum = 0
            for _ in range(len(queue)):
                node = queue.popleft()
                level_sum += node.val
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
            if level_sum > max_sum:
                max_sum = level_sum
                result = level
        return result`,
      },
      {
        id: 'tree-46',
        title: 'Deepest Leaves Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/deepest-leaves-sum/',
        description: 'Given the root of a binary tree, return the sum of values of its deepest leaves.',
        language: 'python',
        solution: `class Solution:
    def deepestLeavesSum(self, root: Optional[TreeNode]) -> int:
        from collections import deque
        queue = deque([root])
        while queue:
            level_sum = 0
            for _ in range(len(queue)):
                node = queue.popleft()
                level_sum += node.val
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
        return level_sum`,
      },
      {
        id: 'tree-47',
        title: 'Even Odd Tree',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/even-odd-tree/',
        description: 'A binary tree is named Even-Odd if it follows certain rules about even/odd values at each level. Return true if the binary tree is Even-Odd, false otherwise.',
        language: 'python',
        solution: `class Solution:
    def isEvenOddTree(self, root: Optional[TreeNode]) -> bool:
        from collections import deque
        queue = deque([root])
        level = 0
        while queue:
            prev = None
            for _ in range(len(queue)):
                node = queue.popleft()
                if level % 2 == 0:
                    if node.val % 2 == 0:
                        return False
                    if prev is not None and node.val <= prev:
                        return False
                else:
                    if node.val % 2 == 1:
                        return False
                    if prev is not None and node.val >= prev:
                        return False
                prev = node.val
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
            level += 1
        return True`,
      },
    ]
};
