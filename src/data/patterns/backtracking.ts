import type { Pattern } from '../../types';

export const backtrackingPattern: Pattern = {
    id: 'backtracking',
    name: 'Backtracking',
    icon: '🔄',
    description: 'Explore all possible solutions by building candidates incrementally and abandoning those that fail.',
    color: '#C44DFF',
    problems: [
      {
        id: 'bt-1',
        title: 'Subsets',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/subsets/',
        description: 'Given an integer array nums of unique elements, return all possible subsets (the power set).',
        language: 'python',
        solution: `class Solution:
    def subsets(self, nums: List[int]) -> List[List[int]]:
        result = []
        def backtrack(start, current):
            result.append(current[:])
            for i in range(start, len(nums)):
                current.append(nums[i])
                backtrack(i + 1, current)
                current.pop()
        backtrack(0, [])
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Airbnb']
      },
      {
        id: 'bt-2',
        title: 'Permutations',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/permutations/',
        description: 'Given an array nums of distinct integers, return all the possible permutations.',
        language: 'python',
        solution: `class Solution:
    def permute(self, nums: List[int]) -> List[List[int]]:
        result = []
        def backtrack(current, remaining):
            if not remaining:
                result.append(current[:])
                return
            for i in range(len(remaining)):
                current.append(remaining[i])
                backtrack(current, remaining[:i] + remaining[i+1:])
                current.pop()
        backtrack([], nums)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'bt-3',
        title: 'Combination Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/combination-sum/',
        description: 'Given an array of distinct integers candidates and a target integer target, return a list of all unique combinations where the chosen numbers sum to target.',
        language: 'python',
        solution: `class Solution:
    def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:
        result = []
        def backtrack(start, current, total):
            if total == target:
                result.append(current[:])
                return
            if total > target:
                return
            for i in range(start, len(candidates)):
                current.append(candidates[i])
                backtrack(i, current, total + candidates[i])
                current.pop()
        backtrack(0, [], 0)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'bt-4',
        title: 'Word Search',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/word-search/',
        description: 'Given an m x n grid of characters board and a string word, return true if word exists in the grid.',
        language: 'python',
        solution: `class Solution:
    def exist(self, board: List[List[str]], word: str) -> bool:
        rows, cols = len(board), len(board[0])
        
        def dfs(r, c, idx):
            if idx == len(word):
                return True
            if r < 0 or c < 0 or r >= rows or c >= cols:
                return False
            if board[r][c] != word[idx]:
                return False
            temp = board[r][c]
            board[r][c] = '#'
            found = (dfs(r+1, c, idx+1) or dfs(r-1, c, idx+1) or
                     dfs(r, c+1, idx+1) or dfs(r, c-1, idx+1))
            board[r][c] = temp
            return found
        
        for r in range(rows):
            for c in range(cols):
                if dfs(r, c, 0):
                    return True
        return False`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'bt-5',
        title: 'Subsets II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/subsets-ii/',
        description: 'Given an integer array nums that may contain duplicates, return all possible subsets (the power set). The solution set must not contain duplicate subsets.',
        language: 'python',
        solution: `class Solution:
    def subsetsWithDup(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        result = []
        def backtrack(start, current):
            result.append(current[:])
            for i in range(start, len(nums)):
                if i > start and nums[i] == nums[i - 1]:
                    continue
                current.append(nums[i])
                backtrack(i + 1, current)
                current.pop()
        backtrack(0, [])
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Goldman Sachs']
      },
      {
        id: 'bt-6',
        title: 'Permutations II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/permutations-ii/',
        description: 'Given a collection of numbers, nums, that might contain duplicates, return all possible unique permutations in any order.',
        language: 'python',
        solution: `class Solution:
    def permuteUnique(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        result = []
        used = [False] * len(nums)
        def backtrack(current):
            if len(current) == len(nums):
                result.append(current[:])
                return
            for i in range(len(nums)):
                if used[i]:
                    continue
                if i > 0 and nums[i] == nums[i - 1] and not used[i - 1]:
                    continue
                used[i] = True
                current.append(nums[i])
                backtrack(current)
                current.pop()
                used[i] = False
        backtrack([])
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'bt-7',
        title: 'Combination Sum II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/combination-sum-ii/',
        description: 'Given a collection of candidate numbers (candidates) and a target number (target), find all unique combinations in candidates where the candidate numbers sum to target. Each number in candidates may only be used once.',
        language: 'python',
        solution: `class Solution:
    def combinationSum2(self, candidates: List[int], target: int) -> List[List[int]]:
        candidates.sort()
        result = []
        def backtrack(start, current, total):
            if total == target:
                result.append(current[:])
                return
            if total > target:
                return
            for i in range(start, len(candidates)):
                if i > start and candidates[i] == candidates[i - 1]:
                    continue
                current.append(candidates[i])
                backtrack(i + 1, current, total + candidates[i])
                current.pop()
        backtrack(0, [], 0)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'bt-8',
        title: 'N-Queens',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/n-queens/',
        description: 'The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other. Given an integer n, return all distinct solutions to the n-queens puzzle.',
        language: 'python',
        solution: `class Solution:
    def solveNQueens(self, n: int) -> List[List[str]]:
        result = []
        cols = set()
        diag1 = set()  # row - col
        diag2 = set()  # row + col
        board = [['.' ] * n for _ in range(n)]
        def backtrack(row):
            if row == n:
                result.append([''.join(r) for r in board])
                return
            for col in range(n):
                if col in cols or (row - col) in diag1 or (row + col) in diag2:
                    continue
                cols.add(col)
                diag1.add(row - col)
                diag2.add(row + col)
                board[row][col] = 'Q'
                backtrack(row + 1)
                cols.remove(col)
                diag1.remove(row - col)
                diag2.remove(row + col)
                board[row][col] = '.'
        backtrack(0)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'bt-9',
        title: 'Palindrome Partitioning',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/palindrome-partitioning/',
        description: 'Given a string s, partition s such that every substring of the partition is a palindrome. Return all possible palindrome partitioning of s.',
        language: 'python',
        solution: `class Solution:
    def partition(self, s: str) -> List[List[str]]:
        result = []
        def is_palindrome(sub):
            return sub == sub[::-1]
        def backtrack(start, current):
            if start == len(s):
                result.append(current[:])
                return
            for end in range(start + 1, len(s) + 1):
                substr = s[start:end]
                if is_palindrome(substr):
                    current.append(substr)
                    backtrack(end, current)
                    current.pop()
        backtrack(0, [])
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'bt-10',
        title: 'Letter Combinations of a Phone Number',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/',
        description: 'Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent. Return the answer in any order.',
        language: 'python',
        solution: `class Solution:
    def letterCombinations(self, digits: str) -> List[str]:
        if not digits:
            return []
        phone_map = {
            '2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',
            '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'
        }
        result = []
        def backtrack(index, current):
            if index == len(digits):
                result.append(''.join(current))
                return
            for letter in phone_map[digits[index]]:
                current.append(letter)
                backtrack(index + 1, current)
                current.pop()
        backtrack(0, [])
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'bt-11',
        title: 'Generate Parentheses',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/generate-parentheses/',
        description: 'Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.',
        language: 'python',
        solution: `class Solution:
    def generateParenthesis(self, n: int) -> List[str]:
        result = []
        def backtrack(current, open_count, close_count):
            if len(current) == 2 * n:
                result.append(''.join(current))
                return
            if open_count < n:
                current.append('(')
                backtrack(current, open_count + 1, close_count)
                current.pop()
            if close_count < open_count:
                current.append(')')
                backtrack(current, open_count, close_count + 1)
                current.pop()
        backtrack([], 0, 0)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'bt-12',
        title: 'Sudoku Solver',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/sudoku-solver/',
        description: 'Write a program to solve a Sudoku puzzle by filling the empty cells. A sudoku solution must satisfy all of the rules of sudoku.',
        language: 'python',
        solution: `class Solution:
    def solveSudoku(self, board: List[List[str]]) -> None:
        def is_valid(row, col, num):
            for i in range(9):
                if board[row][i] == num:
                    return False
                if board[i][col] == num:
                    return False
                r = 3 * (row // 3) + i // 3
                c = 3 * (col // 3) + i % 3
                if board[r][c] == num:
                    return False
            return True
        def backtrack():
            for r in range(9):
                for c in range(9):
                    if board[r][c] == '.':
                        for num in '123456789':
                            if is_valid(r, c, num):
                                board[r][c] = num
                                if backtrack():
                                    return True
                                board[r][c] = '.'
                        return False
            return True
        backtrack()`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'bt-13',
        title: 'Combination Sum III',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/combination-sum-iii/',
        description: 'Find all valid combinations of k numbers that sum up to n such that only numbers 1 through 9 are used and each number is used at most once.',
        language: 'python',
        solution: `class Solution:
    def combinationSum3(self, k: int, n: int) -> List[List[int]]:
        result = []
        def backtrack(start, current, total):
            if len(current) == k and total == n:
                result.append(current[:])
                return
            if len(current) == k or total >= n:
                return
            for i in range(start, 10):
                current.append(i)
                backtrack(i + 1, current, total + i)
                current.pop()
        backtrack(1, [], 0)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Airbnb', 'Uber']
      },
      {
        id: 'bt-14',
        title: 'Word Search II',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/word-search-ii/',
        description: 'Given an m x n board of characters and a list of strings words, return all words on the board. Each word must be constructed from letters of sequentially adjacent cells.',
        language: 'python',
        solution: `class Solution:
    def findWords(self, board: List[List[str]], words: List[str]) -> List[str]:
        # Build a Trie from the word list
        trie = {}
        for word in words:
            node = trie
            for ch in word:
                node = node.setdefault(ch, {})
            node['$'] = word  # mark end of word

        rows, cols = len(board), len(board[0])
        result = []

        def dfs(r, c, node):
            ch = board[r][c]
            if ch not in node:
                return
            next_node = node[ch]
            if '$' in next_node:
                result.append(next_node['$'])
                del next_node['$']  # avoid duplicates
            board[r][c] = '#'  # mark visited
            for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]:
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] != '#':
                    dfs(nr, nc, next_node)
            board[r][c] = ch  # restore

        for r in range(rows):
            for c in range(cols):
                dfs(r, c, trie)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
    id: 'bt-15',
    title: 'Serialize and Deserialize Binary Tree',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/',
    description: 'Design an algorithm to serialize and deserialize a binary tree. Serialization is the process of converting a data structure into a sequence of bits so that it can be stored or reconstructed later.',
    language: 'python',
    solution: `class Codec:
    def serialize(self, root):
        if not root:
            return 'N'
        return str(root.val) + ',' + self.serialize(root.left) + ',' + self.serialize(root.right)

    def deserialize(self, data):
        vals = iter(data.split(','))
        def build():
            val = next(vals)
            if val == 'N':
                return None
            node = TreeNode(int(val))
            node.left = build()
            node.right = build()
            return node
        return build()`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Bloomberg']
},

{
    id: 'bt-16',
    title: 'Binary Tree Maximum Path Sum',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/',
    description: 'A path in a binary tree is a sequence of nodes where each pair of adjacent nodes has an edge. The path does not need to pass through the root. Return the maximum path sum of any non-empty path.',
    language: 'python',
    solution: `class Solution:
    def maxPathSum(self, root: TreeNode) -> int:
        self.max_sum = float('-inf')

        def dfs(node):
            if not node:
                return 0
            left = max(dfs(node.left), 0)
            right = max(dfs(node.right), 0)
            self.max_sum = max(self.max_sum, node.val + left + right)
            return node.val + max(left, right)

        dfs(root)
        return self.max_sum`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'LinkedIn']
},

{
    id: 'bt-17',
    title: 'Longest Consecutive Sequence',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/longest-consecutive-sequence/',
    description: 'Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence. You must write an algorithm that runs in O(n) time.',
    language: 'python',
    solution: `class Solution:
    def longestConsecutive(self, nums: List[int]) -> int:
        num_set = set(nums)
        best = 0

        for num in num_set:
            if num - 1 not in num_set:
                current = num
                streak = 1
                while current + 1 in num_set:
                    current += 1
                    streak += 1
                best = max(best, streak)

        return best`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
},

{
    id: 'bt-18',
    title: 'Course Schedule II',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/course-schedule-ii/',
    description: 'There are numCourses courses labeled from 0 to numCourses - 1. Given prerequisites pairs, return the ordering of courses you should take to finish all courses. If impossible, return an empty array.',
    language: 'python',
    solution: `class Solution:
    def findOrder(self, numCourses: int, prerequisites: List[List[int]]) -> List[int]:
        graph = defaultdict(list)
        for a, b in prerequisites:
            graph[b].append(a)

        UNVISITED, VISITING, VISITED = 0, 1, 2
        state = [UNVISITED] * numCourses
        order = []

        def dfs(node):
            if state[node] == VISITING:
                return False
            if state[node] == VISITED:
                return True
            state[node] = VISITING
            for nei in graph[node]:
                if not dfs(nei):
                    return False
            state[node] = VISITED
            order.append(node)
            return True

        for i in range(numCourses):
            if not dfs(i):
                return []
        return order`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
},

{
    id: 'bt-19',
    title: 'Median of Two Sorted Arrays',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/median-of-two-sorted-arrays/',
    description: 'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log(m+n)).',
    language: 'python',
    solution: `class Solution:
    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:
        A, B = nums1, nums2
        if len(A) > len(B):
            A, B = B, A
        total = len(A) + len(B)
        half = total // 2
        lo, hi = 0, len(A)

        while lo <= hi:
            i = (lo + hi) // 2
            j = half - i
            Aleft = A[i-1] if i > 0 else float('-inf')
            Aright = A[i] if i < len(A) else float('inf')
            Bleft = B[j-1] if j > 0 else float('-inf')
            Bright = B[j] if j < len(B) else float('inf')

            if Aleft <= Bright and Bleft <= Aright:
                if total % 2:
                    return min(Aright, Bright)
                return (max(Aleft, Bleft) + min(Aright, Bright)) / 2
            elif Aleft > Bright:
                hi = i - 1
            else:
                lo = i + 1`,
                companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Apple']
},

{
    id: 'bt-20',
    title: 'Trapping Rain Water',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/trapping-rain-water/',
    description: 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
    language: 'python',
    solution: `class Solution:
    def trap(self, height: List[int]) -> int:
        if not height:
            return 0
        l, r = 0, len(height) - 1
        left_max, right_max = height[l], height[r]
        water = 0

        while l < r:
            if left_max <= right_max:
                l += 1
                left_max = max(left_max, height[l])
                water += left_max - height[l]
            else:
                r -= 1
                right_max = max(right_max, height[r])
                water += right_max - height[r]

        return water`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Goldman Sachs']
},

{
    id: 'bt-21',
    title: 'LRU Cache',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/lru-cache/',
    description: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement the LRUCache class with get and put operations, each running in O(1) time.',
    language: 'python',
    solution: `class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.cache = {}
        self.left = Node(0, 0)   # LRU end
        self.right = Node(0, 0)  # MRU end
        self.left.next = self.right
        self.right.prev = self.left

    def remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def insert(self, node):
        node.prev = self.right.prev
        node.next = self.right
        self.right.prev.next = node
        self.right.prev = node

    def get(self, key: int) -> int:
        if key in self.cache:
            self.remove(self.cache[key])
            self.insert(self.cache[key])
            return self.cache[key].val
        return -1

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.remove(self.cache[key])
        self.cache[key] = Node(key, value)
        self.insert(self.cache[key])
        if len(self.cache) > self.cap:
            lru = self.left.next
            self.remove(lru)
            del self.cache[lru.key]`,
            companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Palantir']
},

{
    id: 'bt-22',
    title: 'Minimum Window Substring',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/minimum-window-substring/',
    description: 'Given two strings s and t, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. Return empty string if no such window exists.',
    language: 'python',
    solution: `class Solution:
    def minWindow(self, s: str, t: str) -> str:
        if not t or not s:
            return ''
        need = Counter(t)
        have, total = 0, len(need)
        window = {}
        res, res_len = [-1, -1], float('inf')
        l = 0

        for r, ch in enumerate(s):
            window[ch] = window.get(ch, 0) + 1
            if ch in need and window[ch] == need[ch]:
                have += 1
            while have == total:
                if (r - l + 1) < res_len:
                    res = [l, r]
                    res_len = r - l + 1
                window[s[l]] -= 1
                if s[l] in need and window[s[l]] < need[s[l]]:
                    have -= 1
                l += 1

        l, r = res
        return s[l:r+1] if res_len != float('inf') else ''`,
        companies: ['Facebook', 'Google', 'Amazon', 'Microsoft', 'Uber']
},

{
    id: 'bt-23',
    title: 'Number of Islands',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/number-of-islands/',
    description: 'Given an m x n 2D binary grid which represents a map of land and water, return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.',
    language: 'python',
    solution: `class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        if not grid:
            return 0
        rows, cols = len(grid), len(grid[0])
        count = 0

        def dfs(r, c):
            if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != '1':
                return
            grid[r][c] = '0'
            dfs(r+1, c)
            dfs(r-1, c)
            dfs(r, c+1)
            dfs(r, c-1)

        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == '1':
                    dfs(r, c)
                    count += 1

        return count`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
},

{
    id: 'bt-24',
    title: 'Jump Game II',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/jump-game-ii/',
    description: 'Given a 0-indexed array of integers nums where nums[i] represents the maximum jump length from index i, return the minimum number of jumps to reach nums[n-1]. You can always reach the last index.',
    language: 'python',
    solution: `class Solution:
    def jump(self, nums: List[int]) -> int:
        jumps = 0
        current_end = 0
        farthest = 0

        for i in range(len(nums) - 1):
            farthest = max(farthest, i + nums[i])
            if i == current_end:
                jumps += 1
                current_end = farthest
                if current_end >= len(nums) - 1:
                    break

        return jumps`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
},
{
    id: 'bt-25',
    title: 'Rotate Image',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/rotate-image/',
    description: 'You are given an n x n 2D matrix representing an image, rotate the image by 90 degrees (clockwise). You have to rotate the image in-place.',
    language: 'python',
    solution: `class Solution:
    def rotate(self, matrix: List[List[int]]) -> None:
        n = len(matrix)
        # Transpose
        for i in range(n):
            for j in range(i+1, n):
                matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
        # Reverse each row
        for i in range(n):
            matrix[i].reverse()`,
            companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Adobe']
},

{
    id: 'bt-26',
    title: 'Spiral Matrix',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/spiral-matrix/',
    description: 'Given an m x n matrix, return all elements of the matrix in spiral order.',
    language: 'python',
    solution: `class Solution:
    def spiralOrder(self, matrix: List[List[int]]) -> List[int]:
        res = []
        top, bottom = 0, len(matrix) - 1
        left, right = 0, len(matrix[0]) - 1

        while top <= bottom and left <= right:
            for c in range(left, right + 1):
                res.append(matrix[top][c])
            top += 1
            for r in range(top, bottom + 1):
                res.append(matrix[r][right])
            right -= 1
            if top <= bottom:
                for c in range(right, left - 1, -1):
                    res.append(matrix[bottom][c])
                bottom -= 1
            if left <= right:
                for r in range(bottom, top - 1, -1):
                    res.append(matrix[r][left])
                left += 1

        return res`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Facebook', 'Uber']
},

{
    id: 'bt-27',
    title: 'Container With Most Water',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/container-with-most-water/',
    description: 'You are given an integer array height of length n. Find two lines that together with the x-axis form a container that holds the most water. Return the maximum amount of water a container can store.',
    language: 'python',
    solution: `class Solution:
    def maxArea(self, height: List[int]) -> int:
        l, r = 0, len(height) - 1
        max_water = 0

        while l < r:
            water = (r - l) * min(height[l], height[r])
            max_water = max(max_water, water)
            if height[l] < height[r]:
                l += 1
            else:
                r -= 1

        return max_water`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Adobe']
},

{
    id: 'bt-28',
    title: 'Find Median from Data Stream',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/find-median-from-data-stream/',
    description: 'The MedianFinder class should support adding integers from a data stream and finding the median of all elements so far. Implement addNum and findMedian in O(log n) and O(1) respectively.',
    language: 'python',
    solution: `class MedianFinder:
    def __init__(self):
        self.small = []  # max-heap (negated)
        self.large = []  # min-heap

    def addNum(self, num: int) -> None:
        heapq.heappush(self.small, -num)
        if self.small and self.large and (-self.small[0] > self.large[0]):
            heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.small) > len(self.large) + 1:
            heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def findMedian(self) -> float:
        if len(self.small) > len(self.large):
            return -self.small[0]
        return (-self.small[0] + self.large[0]) / 2`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
},

{
    id: 'bt-29',
    title: 'Subsets II',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/subsets-ii/',
    description: 'Given an integer array nums that may contain duplicates, return all possible subsets (the power set). The solution set must not contain duplicate subsets.',
    language: 'python',
    solution: `class Solution:
    def subsetsWithDup(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        res = []

        def backtrack(start, current):
            res.append(current[:])
            for i in range(start, len(nums)):
                if i > start and nums[i] == nums[i-1]:
                    continue
                current.append(nums[i])
                backtrack(i + 1, current)
                current.pop()

        backtrack(0, [])
        return res`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Bloomberg']
},

{
    id: 'bt-30',
    title: 'Decode Ways',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/decode-ways/',
    description: 'A message containing letters A-Z can be encoded into numbers using a mapping. Given a string s containing only digits, return the number of ways to decode it.',
    language: 'python',
    solution: `class Solution:
    def numDecodings(self, s: str) -> int:
        if not s or s[0] == '0':
            return 0
        n = len(s)
        dp = [0] * (n + 1)
        dp[0] = 1
        dp[1] = 1

        for i in range(2, n + 1):
            one = int(s[i-1])
            two = int(s[i-2:i])
            if one != 0:
                dp[i] += dp[i-1]
            if 10 <= two <= 26:
                dp[i] += dp[i-2]

        return dp[n]`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
},

{
    id: 'bt-31',
    title: 'Pacific Atlantic Water Flow',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/pacific-atlantic-water-flow/',
    description: 'Given an m x n matrix of heights, return a list of grid coordinates where rain water can flow to both the Pacific and Atlantic oceans.',
    language: 'python',
    solution: `class Solution:
    def pacificAtlantic(self, heights: List[List[int]]) -> List[List[int]]:
        rows, cols = len(heights), len(heights[0])
        pac, atl = set(), set()

        def bfs(starts, visited):
            queue = deque(starts)
            visited.update(starts)
            while queue:
                r, c = queue.popleft()
                for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]:
                    nr, nc = r+dr, c+dc
                    if (0 <= nr < rows and 0 <= nc < cols
                            and (nr, nc) not in visited
                            and heights[nr][nc] >= heights[r][c]):
                        visited.add((nr, nc))
                        queue.append((nr, nc))

        pac_starts = [(r, 0) for r in range(rows)] + [(0, c) for c in range(cols)]
        atl_starts = [(r, cols-1) for r in range(rows)] + [(rows-1, c) for c in range(cols)]
        bfs(pac_starts, pac)
        bfs(atl_starts, atl)

        return [[r, c] for r, c in pac & atl]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
},

{
    id: 'bt-32',
    title: 'Coin Change',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/coin-change/',
    description: 'Given an array of coin denominations and a total amount, return the fewest number of coins needed to make up that amount. Return -1 if the amount cannot be made up.',
    language: 'python',
    solution: `class Solution:
    def coinChange(self, coins: List[int], amount: int) -> int:
        dp = [float('inf')] * (amount + 1)
        dp[0] = 0

        for coin in coins:
            for amt in range(coin, amount + 1):
                dp[amt] = min(dp[amt], dp[amt - coin] + 1)

        return dp[amount] if dp[amount] != float('inf') else -1`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
},

{
    id: 'bt-33',
    title: 'Longest Palindromic Substring',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/longest-palindromic-substring/',
    description: 'Given a string s, return the longest palindromic substring in s.',
    language: 'python',
    solution: `class Solution:
    def longestPalindrome(self, s: str) -> str:
        res = ''
        res_len = 0

        for i in range(len(s)):
            # Odd length
            l, r = i, i
            while l >= 0 and r < len(s) and s[l] == s[r]:
                if (r - l + 1) > res_len:
                    res = s[l:r+1]
                    res_len = r - l + 1
                l -= 1
                r += 1
            # Even length
            l, r = i, i + 1
            while l >= 0 and r < len(s) and s[l] == s[r]:
                if (r - l + 1) > res_len:
                    res = s[l:r+1]
                    res_len = r - l + 1
                l -= 1
                r += 1

        return res`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Adobe', 'Bloomberg']
},

{
    id: 'bt-34',
    title: 'Graph Valid Tree',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/graph-valid-tree/',
    description: 'Given n nodes labeled from 0 to n-1 and a list of undirected edges, write a function to check whether these edges make up a valid tree.',
    language: 'python',
    solution: `class Solution:
    def validTree(self, n: int, edges: List[List[int]]) -> bool:
        if len(edges) != n - 1:
            return False
        adj = defaultdict(list)
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)

        visited = set()

        def dfs(node, parent):
            visited.add(node)
            for nei in adj[node]:
                if nei == parent:
                    continue
                if nei in visited:
                    return False
                if not dfs(nei, node):
                    return False
            return True

        return dfs(0, -1) and len(visited) == n`,
        companies: ['Google', 'Amazon', 'Facebook', 'LinkedIn', 'Airbnb']
},
{
    id: 'bt-35',
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/climbing-stairs/',
    description: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
    language: 'python',
    solution: `class Solution:
    def climbStairs(self, n: int) -> int:
        if n <= 2:
            return n
        a, b = 1, 2
        for _ in range(3, n + 1):
            a, b = b, a + b
        return b`,
        companies: ['Amazon', 'Google', 'Apple', 'Microsoft', 'Adobe']
},

{
    id: 'bt-36',
    title: 'Maximum Subarray',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-subarray/',
    description: 'Given an integer array nums, find the subarray which has the largest sum and return its sum. (Kadane\'s Algorithm)',
    language: 'python',
    solution: `class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        max_sum = nums[0]
        current = nums[0]

        for num in nums[1:]:
            current = max(num, current + num)
            max_sum = max(max_sum, current)

        return max_sum`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Bloomberg']
},

{
    id: 'bt-37',
    title: 'House Robber',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/house-robber/',
    description: 'You are a robber planning to rob houses along a street. Adjacent houses have security systems. Given an integer array nums representing money in each house, return the maximum amount you can rob without alerting the police.',
    language: 'python',
    solution: `class Solution:
    def rob(self, nums: List[int]) -> int:
        if not nums:
            return 0
        prev2, prev1 = 0, 0

        for num in nums:
            curr = max(prev1, prev2 + num)
            prev2 = prev1
            prev1 = curr

        return prev1`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Cisco']
},

{
    id: 'bt-38',
    title: 'Combination Sum',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/combination-sum/',
    description: 'Given an array of distinct integers candidates and a target integer, return all unique combinations of candidates where the chosen numbers sum to target. The same number may be chosen from candidates an unlimited number of times.',
    language: 'python',
    solution: `class Solution:
    def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:
        res = []

        def backtrack(start, current, total):
            if total == target:
                res.append(current[:])
                return
            if total > target:
                return
            for i in range(start, len(candidates)):
                current.append(candidates[i])
                backtrack(i, current, total + candidates[i])
                current.pop()

        backtrack(0, [], 0)
        return res`,
        companies: ['Amazon', 'Google', 'Facebook', 'Airbnb', 'Uber']
},

{
    id: 'bt-39',
    title: 'Validate Binary Search Tree',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/validate-binary-search-tree/',
    description: 'Given the root of a binary tree, determine if it is a valid binary search tree (BST). A valid BST has left subtree nodes less than the node, right subtree nodes greater, and both subtrees are also valid BSTs.',
    language: 'python',
    solution: `class Solution:
    def isValidBST(self, root: TreeNode) -> bool:
        def validate(node, min_val, max_val):
            if not node:
                return True
            if node.val <= min_val or node.val >= max_val:
                return False
            return (validate(node.left, min_val, node.val) and
                    validate(node.right, node.val, max_val))

        return validate(root, float('-inf'), float('inf'))`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
},

{
    id: 'bt-40',
    title: 'Kth Smallest Element in a BST',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/',
    description: 'Given the root of a binary search tree and an integer k, return the kth smallest value (1-indexed) of all the values of the nodes in the tree.',
    language: 'python',
    solution: `class Solution:
    def kthSmallest(self, root: TreeNode, k: int) -> int:
        stack = []
        curr = root

        while curr or stack:
            while curr:
                stack.append(curr)
                curr = curr.left
            curr = stack.pop()
            k -= 1
            if k == 0:
                return curr.val
            curr = curr.right`,
            companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
},

{
    id: 'bt-41',
    title: 'Top K Frequent Elements',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-elements/',
    description: 'Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order. Your algorithm must run in better than O(n log n) time complexity.',
    language: 'python',
    solution: `class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        count = Counter(nums)
        buckets = [[] for _ in range(len(nums) + 1)]

        for num, freq in count.items():
            buckets[freq].append(num)

        res = []
        for i in range(len(buckets) - 1, 0, -1):
            for num in buckets[i]:
                res.append(num)
                if len(res) == k:
                    return res`,
               companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']     
},

{
    id: 'bt-42',
    title: 'Unique Paths',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/unique-paths/',
    description: 'There is a robot on an m x n grid. The robot can only move either down or right. Given two integers m and n, return the number of possible unique paths the robot can take to reach the bottom-right corner.',
    language: 'python',
    solution: `class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        dp = [1] * n

        for _ in range(1, m):
            for j in range(1, n):
                dp[j] += dp[j - 1]

        return dp[n - 1]`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
},

{
    id: 'bt-43',
    title: 'Meeting Rooms II',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/meeting-rooms-ii/',
    description: 'Given an array of meeting time intervals where intervals[i] = [start, end], return the minimum number of conference rooms required to hold all meetings.',
    language: 'python',
    solution: `class Solution:
    def minMeetingRooms(self, intervals: List[List[int]]) -> int:
        if not intervals:
            return 0
        start_times = sorted(i[0] for i in intervals)
        end_times = sorted(i[1] for i in intervals)

        rooms = 0
        e_ptr = 0
        for s in start_times:
            if s < end_times[e_ptr]:
                rooms += 1
            else:
                e_ptr += 1

        return rooms`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
},

{
    id: 'bt-44',
    title: 'Longest Common Subsequence',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/longest-common-subsequence/',
    description: 'Given two strings text1 and text2, return the length of their longest common subsequence. A subsequence is a sequence derived from another string by deleting some characters without changing the relative order of the remaining characters.',
    language: 'python',
    solution: `class Solution:
    def longestCommonSubsequence(self, text1: str, text2: str) -> int:
        m, n = len(text1), len(text2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]

        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if text1[i-1] == text2[j-1]:
                    dp[i][j] = dp[i-1][j-1] + 1
                else:
                    dp[i][j] = max(dp[i-1][j], dp[i][j-1])

        return dp[m][n]`,
        companies: ['Google', 'Amazon', 'Microsoft', 'Adobe', 'Dropbox']
},
{
    id: 'bt-45',
    title: 'Palindrome Partitioning',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/palindrome-partitioning/',
    description: 'Given a string s, partition s such that every substring of the partition is a palindrome. Return all possible palindrome partitioning of s.',
    language: 'python',
    solution: `class Solution:
    def partition(self, s: str) -> List[List[str]]:
        res = []

        def isPalin(sub):
            return sub == sub[::-1]

        def backtrack(start, current):
            if start == len(s):
                res.append(current[:])
                return
            for end in range(start + 1, len(s) + 1):
                if isPalin(s[start:end]):
                    current.append(s[start:end])
                    backtrack(end, current)
                    current.pop()

        backtrack(0, [])
        return res`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
},

{
    id: 'bt-46',
    title: 'Largest Rectangle in Histogram',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
    description: 'Given an array of integers heights representing the histogram bar heights where the width of each bar is 1, return the area of the largest rectangle in the histogram.',
    language: 'python',
    solution: `class Solution:
    def largestRectangleArea(self, heights: List[int]) -> int:
        stack = []  # (index, height)
        max_area = 0

        for i, h in enumerate(heights):
            start = i
            while stack and stack[-1][1] > h:
                idx, height = stack.pop()
                max_area = max(max_area, height * (i - idx))
                start = idx
            stack.append((start, h))

        for idx, height in stack:
            max_area = max(max_area, height * (len(heights) - idx))

        return max_area`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
},

{
    id: 'bt-47',
    title: 'Binary Tree Level Order Traversal',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-level-order-traversal/',
    description: 'Given the root of a binary tree, return the level order traversal of its nodes values (i.e., from left to right, level by level).',
    language: 'python',
    solution: `class Solution:
    def levelOrder(self, root: TreeNode) -> List[List[int]]:
        if not root:
            return []
        res = []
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
            res.append(level)

        return res`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
},

{
    id: 'bt-48',
    title: 'Maximum Product Subarray',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-product-subarray/',
    description: 'Given an integer array nums, find a subarray that has the largest product, and return the product. The test cases are generated so that the answer will fit in a 32-bit integer.',
    language: 'python',
    solution: `class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        res = max(nums)
        cur_min, cur_max = 1, 1

        for n in nums:
            if n == 0:
                cur_min, cur_max = 1, 1
                continue
            tmp = cur_max * n
            cur_max = max(n * cur_max, n * cur_min, n)
            cur_min = min(tmp, n * cur_min, n)
            res = max(res, cur_max)

        return res`,
        companies: ['Amazon', 'Google', 'Facebook', 'LinkedIn', 'Uber']
},

{
    id: 'bt-49',
    title: 'Word Break',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/word-break/',
    description: 'Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words.',
    language: 'python',
    solution: `class Solution:
    def wordBreak(self, s: str, wordDict: List[str]) -> bool:
        word_set = set(wordDict)
        n = len(s)
        dp = [False] * (n + 1)
        dp[0] = True

        for i in range(1, n + 1):
            for j in range(i):
                if dp[j] and s[j:i] in word_set:
                    dp[i] = True
                    break

        return dp[n]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Bloomberg']
},
{
    id: 'bt-50',
    title: 'Restore IP Addresses',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/restore-ip-addresses/',
    description: 'Given a string s containing only digits, return all possible valid IP addresses that can be formed by inserting dots into s. You cannot reorder or remove any digits.',
    language: 'python',
    solution: `class Solution:
    def restoreIpAddresses(self, s: str) -> List[str]:
        result = []

        def backtrack(start, parts):
            if len(parts) == 4:
                if start == len(s):
                    result.append('.'.join(parts))
                return
            for length in range(1, 4):
                if start + length > len(s):
                    break
                segment = s[start:start + length]
                if (len(segment) > 1 and segment[0] == '0') or int(segment) > 255:
                    continue
                parts.append(segment)
                backtrack(start + length, parts)
                parts.pop()

        backtrack(0, [])
        return result`,
    companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
},
{
    id: 'bt-51',
    title: 'Beautiful Arrangement',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/beautiful-arrangement/',
    description: 'Given an integer n, return the number of beautiful arrangements of the integers 1 to n. In a beautiful arrangement, for every position i, either perm[i] is divisible by i or i is divisible by perm[i].',
    language: 'python',
    solution: `class Solution:
    def countArrangement(self, n: int) -> int:
        used = [False] * (n + 1)

        def backtrack(pos):
            if pos > n:
                return 1
            count = 0
            for num in range(1, n + 1):
                if not used[num] and (num % pos == 0 or pos % num == 0):
                    used[num] = True
                    count += backtrack(pos + 1)
                    used[num] = False
            return count

        return backtrack(1)`,
    companies: ['Google', 'Amazon', 'Microsoft', 'Apple', 'Adobe']
},
{
    id: 'bt-53',
    title: 'Partition to K Equal Sum Subsets',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/partition-to-k-equal-sum-subsets/',
    description: 'Given an integer array nums and an integer k, return true if it is possible to divide this array into k non-empty subsets whose sums are all equal.',
    language: 'python',
    solution: `class Solution:
    def canPartitionKSubsets(self, nums: List[int], k: int) -> bool:
        total = sum(nums)
        if total % k != 0:
            return False
        target = total // k
        nums.sort(reverse=True)
        if nums[0] > target:
            return False
        buckets = [0] * k

        def backtrack(idx):
            if idx == len(nums):
                return True
            seen = set()
            for i in range(k):
                if buckets[i] + nums[idx] > target or buckets[i] in seen:
                    continue
                seen.add(buckets[i])
                buckets[i] += nums[idx]
                if backtrack(idx + 1):
                    return True
                buckets[i] -= nums[idx]
            return False

        return backtrack(0)`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Airbnb']
},
{
    id: 'bt-55',
    title: 'Letter Case Permutation',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/letter-case-permutation/',
    description: 'Given a string s, you can transform every letter individually to be lowercase or uppercase to create another string. Return a list of all possible strings we could create.',
    language: 'python',
    solution: `class Solution:
    def letterCasePermutation(self, s: str) -> List[str]:
        result = []
        chars = list(s)

        def backtrack(i):
            if i == len(chars):
                result.append(''.join(chars))
                return
            backtrack(i + 1)
            if chars[i].isalpha():
                chars[i] = chars[i].swapcase()
                backtrack(i + 1)
                chars[i] = chars[i].swapcase()

        backtrack(0)
        return result`,
    companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
},
{
    id: 'bt-56',
    title: 'Expression Add Operators',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/expression-add-operators/',
    description: 'Given a string num that contains only digits and an integer target, return all possibilities to insert the binary operators +, - or * between the digits of num so that the resultant expression evaluates to the target value.',
    language: 'python',
    solution: `class Solution:
    def addOperators(self, num: str, target: int) -> List[str]:
        result = []

        def backtrack(index, path, value, last):
            if index == len(num):
                if value == target:
                    result.append(path)
                return
            for i in range(index, len(num)):
                if i > index and num[index] == '0':
                    break
                piece = num[index:i + 1]
                cur = int(piece)
                if index == 0:
                    backtrack(i + 1, piece, cur, cur)
                else:
                    backtrack(i + 1, path + '+' + piece, value + cur, cur)
                    backtrack(i + 1, path + '-' + piece, value - cur, -cur)
                    backtrack(i + 1, path + '*' + piece, value - last + last * cur, last * cur)

        backtrack(0, '', 0, 0)
        return result`,
    companies: ['Google', 'Facebook', 'Amazon', 'Microsoft', 'Uber']
},
{
    id: 'bt-57',
    title: 'Remove Invalid Parentheses',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/remove-invalid-parentheses/',
    description: 'Given a string s that contains parentheses and letters, remove the minimum number of invalid parentheses to make the input string valid. Return all the possible results in any order.',
    language: 'python',
    solution: `class Solution:
    def removeInvalidParentheses(self, s: str) -> List[str]:
        left_rem = right_rem = 0
        for ch in s:
            if ch == '(':
                left_rem += 1
            elif ch == ')':
                if left_rem > 0:
                    left_rem -= 1
                else:
                    right_rem += 1

        result = set()

        def backtrack(index, open_count, close_count, l_rem, r_rem, path):
            if index == len(s):
                if l_rem == 0 and r_rem == 0:
                    result.add(''.join(path))
                return
            ch = s[index]
            if ch == '(' and l_rem > 0:
                backtrack(index + 1, open_count, close_count, l_rem - 1, r_rem, path)
            if ch == ')' and r_rem > 0:
                backtrack(index + 1, open_count, close_count, l_rem, r_rem - 1, path)
            path.append(ch)
            if ch != '(' and ch != ')':
                backtrack(index + 1, open_count, close_count, l_rem, r_rem, path)
            elif ch == '(':
                backtrack(index + 1, open_count + 1, close_count, l_rem, r_rem, path)
            elif close_count < open_count:
                backtrack(index + 1, open_count, close_count + 1, l_rem, r_rem, path)
            path.pop()

        backtrack(0, 0, 0, left_rem, right_rem, [])
        return list(result)`,
    companies: ['Facebook', 'Google', 'Amazon', 'Microsoft', 'Bloomberg']
},
{
    id: 'bt-58',
    title: 'Increasing Subsequences',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/non-decreasing-subsequences/',
    description: 'Given an integer array nums, return all the different possible non-decreasing subsequences of the given array with at least two elements. You may return the answer in any order.',
    language: 'python',
    solution: `class Solution:
    def findSubsequences(self, nums: List[int]) -> List[List[int]]:
        result = []

        def backtrack(start, current):
            if len(current) >= 2:
                result.append(current[:])
            used = set()
            for i in range(start, len(nums)):
                if nums[i] in used:
                    continue
                if current and nums[i] < current[-1]:
                    continue
                used.add(nums[i])
                current.append(nums[i])
                backtrack(i + 1, current)
                current.pop()

        backtrack(0, [])
        return result`,
    companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Bloomberg']
},
{
    id: 'bt-59',
    title: 'Path with Maximum Gold',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/path-with-maximum-gold/',
    description: 'Given an m x n grid where each cell holds some amount of gold, return the maximum amount of gold you can collect. You can start and stop at any cell with gold, move in four directions, and never visit a cell twice or a cell with 0 gold.',
    language: 'python',
    solution: `class Solution:
    def getMaximumGold(self, grid: List[List[int]]) -> int:
        rows, cols = len(grid), len(grid[0])

        def dfs(r, c):
            if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] == 0:
                return 0
            gold = grid[r][c]
            grid[r][c] = 0
            best = max(dfs(r + 1, c), dfs(r - 1, c), dfs(r, c + 1), dfs(r, c - 1))
            grid[r][c] = gold
            return gold + best

        return max(dfs(r, c) for r in range(rows) for c in range(cols))`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Adobe']
},
{
    id: 'bt-60',
    title: 'N-Queens II',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/n-queens-ii/',
    description: 'The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other. Given an integer n, return the number of distinct solutions to the n-queens puzzle.',
    language: 'python',
    solution: `class Solution:
    def totalNQueens(self, n: int) -> int:
        cols = set()
        diag1 = set()  # row - col
        diag2 = set()  # row + col

        def backtrack(row):
            if row == n:
                return 1
            count = 0
            for col in range(n):
                if col in cols or (row - col) in diag1 or (row + col) in diag2:
                    continue
                cols.add(col)
                diag1.add(row - col)
                diag2.add(row + col)
                count += backtrack(row + 1)
                cols.remove(col)
                diag1.remove(row - col)
                diag2.remove(row + col)
            return count

        return backtrack(0)`,
    companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
},
{
    id: 'bt-61',
    title: 'Number of Squareful Arrays',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/number-of-squareful-arrays/',
    description: 'An array is squareful if the sum of every pair of adjacent elements is a perfect square. Given an integer array nums, return the number of permutations of nums that are squareful.',
    language: 'python',
    solution: `class Solution:
    def numSquarefulPerms(self, nums: List[int]) -> int:
        from collections import Counter
        import math

        count = Counter(nums)

        def is_square(x):
            r = math.isqrt(x)
            return r * r == x

        def backtrack(last, remaining):
            if remaining == 0:
                return 1
            total = 0
            for num in list(count.keys()):
                if count[num] == 0:
                    continue
                if last is not None and not is_square(last + num):
                    continue
                count[num] -= 1
                total += backtrack(num, remaining - 1)
                count[num] += 1
            return total

        return backtrack(None, len(nums))`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Airbnb']
},
{
    id: 'bt-62',
    title: 'Unique Paths III',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/unique-paths-iii/',
    description: 'Given a grid where 1 is the start, 2 is the end, 0 is an empty square and -1 is an obstacle, return the number of 4-directional walks from the start to the end that walk over every non-obstacle square exactly once.',
    language: 'python',
    solution: `class Solution:
    def uniquePathsIII(self, grid: List[List[int]]) -> int:
        rows, cols = len(grid), len(grid[0])
        walkable = 0
        start = (0, 0)

        for r in range(rows):
            for c in range(cols):
                if grid[r][c] != -1:
                    walkable += 1
                if grid[r][c] == 1:
                    start = (r, c)

        def dfs(r, c, remaining):
            if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] == -1:
                return 0
            if grid[r][c] == 2:
                return 1 if remaining == 1 else 0
            temp = grid[r][c]
            grid[r][c] = -1
            paths = (dfs(r + 1, c, remaining - 1) + dfs(r - 1, c, remaining - 1) +
                     dfs(r, c + 1, remaining - 1) + dfs(r, c - 1, remaining - 1))
            grid[r][c] = temp
            return paths

        return dfs(start[0], start[1], walkable)`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
},
{
    id: 'bt-63',
    title: 'Maximum Length of a Concatenated String with Unique Characters',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters/',
    description: 'Given an array of strings arr, return the maximum possible length of a string formed by concatenating a subsequence of arr that has unique characters.',
    language: 'python',
    solution: `class Solution:
    def maxLength(self, arr: List[str]) -> int:
        candidates = [w for w in arr if len(set(w)) == len(w)]
        best = 0

        def backtrack(index, used):
            nonlocal best
            best = max(best, len(used))
            for i in range(index, len(candidates)):
                word_set = set(candidates[i])
                if used & word_set:
                    continue
                backtrack(i + 1, used | word_set)

        backtrack(0, set())
        return best`,
    companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
},
{
    id: 'bt-64',
    title: 'The k-th Lexicographical String of All Happy Strings of Length n',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/the-k-th-lexicographical-string-of-all-happy-strings-of-length-n/',
    description: 'A happy string consists only of letters a, b and c, and no two adjacent letters are the same. Given n and k, return the kth string of all happy strings of length n in lexicographical order, or an empty string if there are fewer than k.',
    language: 'python',
    solution: `class Solution:
    def getHappyString(self, n: int, k: int) -> str:
        result = []

        def backtrack(current):
            if len(current) == n:
                result.append(''.join(current))
                return len(result) == k
            for ch in 'abc':
                if current and current[-1] == ch:
                    continue
                current.append(ch)
                if backtrack(current):
                    return True
                current.pop()
            return False

        backtrack([])
        return result[k - 1] if len(result) >= k else ''`,
    companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
},
{
    id: 'bt-65',
    title: 'Permutation Sequence',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/permutation-sequence/',
    description: 'The set [1, 2, 3, ..., n] contains n! unique permutations. Given n and k, return the kth permutation sequence when all permutations are listed in order.',
    language: 'python',
    solution: `class Solution:
    def getPermutation(self, n: int, k: int) -> str:
        from math import factorial

        digits = [str(i) for i in range(1, n + 1)]
        k -= 1
        result = []

        for i in range(n, 0, -1):
            block = factorial(i - 1)
            idx = k // block
            result.append(digits.pop(idx))
            k %= block

        return ''.join(result)`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
},
{
    id: 'bt-66',
    title: 'Construct the Lexicographically Largest Valid Sequence',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/',
    description: 'Given an integer n, find a sequence of length 2n - 1 where 1 occurs once and every integer from 2 to n occurs twice, with the distance between the two occurrences of each integer i equal to i. Return the lexicographically largest such sequence.',
    language: 'python',
    solution: `class Solution:
    def constructDistancedSequence(self, n: int) -> List[int]:
        size = 2 * n - 1
        result = [0] * size
        used = [False] * (n + 1)

        def backtrack(index):
            while index < size and result[index] != 0:
                index += 1
            if index == size:
                return True
            for num in range(n, 0, -1):
                if used[num]:
                    continue
                if num == 1:
                    result[index] = 1
                    used[1] = True
                    if backtrack(index + 1):
                        return True
                    result[index] = 0
                    used[1] = False
                else:
                    j = index + num
                    if j < size and result[j] == 0:
                        result[index] = result[j] = num
                        used[num] = True
                        if backtrack(index + 1):
                            return True
                        result[index] = result[j] = 0
                        used[num] = False
            return False

        backtrack(0)
        return result`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
},
{
    id: 'bt-67',
    title: 'Fair Distribution of Cookies',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/fair-distribution-of-cookies/',
    description: 'Given an array cookies where cookies[i] is the number of cookies in the ith bag and an integer k children, distribute all bags so the maximum total cookies any one child receives (the unfairness) is minimized. Return that minimum unfairness.',
    language: 'python',
    solution: `class Solution:
    def distributeCookies(self, cookies: List[int], k: int) -> int:
        children = [0] * k
        best = float('inf')

        def backtrack(i):
            nonlocal best
            if i == len(cookies):
                best = min(best, max(children))
                return
            seen = set()
            for c in range(k):
                if children[c] in seen:
                    continue
                if children[c] + cookies[i] >= best:
                    continue
                seen.add(children[c])
                children[c] += cookies[i]
                backtrack(i + 1)
                children[c] -= cookies[i]

        backtrack(0)
        return best`,
    companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Uber']
},
{
    id: 'bt-68',
    title: 'Binary Watch',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/binary-watch/',
    description: 'A binary watch has 4 LEDs for hours (0-11) and 6 LEDs for minutes (0-59). Given an integer turnedOn which is the number of LEDs that are currently on, return all possible times the watch could represent.',
    language: 'python',
    solution: `class Solution:
    def readBinaryWatch(self, turnedOn: int) -> List[str]:
        result = []

        def backtrack(start, count, hours, minutes):
            if hours > 11 or minutes > 59:
                return
            if count == turnedOn:
                result.append(f"{hours}:{minutes:02d}")
                return
            for i in range(start, 10):
                if i < 4:
                    backtrack(i + 1, count + 1, hours + (1 << i), minutes)
                else:
                    backtrack(i + 1, count + 1, hours, minutes + (1 << (i - 4)))

        backtrack(0, 0, 0, 0)
        return result`,
    companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Samsung']
},
{
    id: 'bt-69',
    title: 'Maximum Score Words Formed by Letters',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-score-words-formed-by-letters/',
    description: 'Given a list of words, a list of single letters (might be repeating) and the score of every character, return the maximum score of any valid set of words formed by using the given letters. Each letter can be used at most once and each word can be used at most once.',
    language: 'python',
    solution: `class Solution:
    def maxScoreWords(self, words: List[str], letters: List[str], score: List[int]) -> int:
        from collections import Counter

        available = Counter(letters)

        def word_score(w):
            return sum(score[ord(c) - ord('a')] for c in w)

        def backtrack(i):
            if i == len(words):
                return 0
            best = backtrack(i + 1)
            need = Counter(words[i])
            if all(available[c] >= cnt for c, cnt in need.items()):
                for c, cnt in need.items():
                    available[c] -= cnt
                best = max(best, word_score(words[i]) + backtrack(i + 1))
                for c, cnt in need.items():
                    available[c] += cnt
            return best

        return backtrack(0)`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Adobe']
},
{
    id: 'bt-70',
    title: 'Letter Tile Possibilities',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/letter-tile-possibilities/',
    description: 'You have n tiles, where each tile has one letter tiles[i] printed on it. Return the number of possible non-empty sequences of letters you can make using the letters printed on those tiles.',
    language: 'python',
    solution: `class Solution:
    def numTilePossibilities(self, tiles: str) -> int:
        from collections import Counter

        count = Counter(tiles)

        def backtrack():
            total = 0
            for ch in count:
                if count[ch] == 0:
                    continue
                count[ch] -= 1
                total += 1 + backtrack()
                count[ch] += 1
            return total

        return backtrack()`,
    companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
},
{
    id: 'bt-71',
    title: 'Combinations',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/combinations/',
    description: 'Given two integers n and k, return all possible combinations of k numbers chosen from the range [1, n]. You may return the answer in any order.',
    language: 'python',
    solution: `class Solution:
    def combine(self, n: int, k: int) -> List[List[int]]:
        result = []

        def backtrack(start, current):
            if len(current) == k:
                result.append(current[:])
                return
            for i in range(start, n + 1):
                current.append(i)
                backtrack(i + 1, current)
                current.pop()

        backtrack(1, [])
        return result`,
    companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
},
{
    id: 'bt-72',
    title: 'Matchsticks to Square',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/matchsticks-to-square/',
    description: 'Given an integer array matchsticks where matchsticks[i] is the length of the ith matchstick, return true if you can make a square using all the matchsticks without breaking any. Each matchstick must be used exactly once.',
    language: 'python',
    solution: `class Solution:
    def makesquare(self, matchsticks: List[int]) -> bool:
        total = sum(matchsticks)
        if total % 4 != 0:
            return False
        side = total // 4
        matchsticks.sort(reverse=True)
        if matchsticks[0] > side:
            return False
        sides = [0] * 4

        def backtrack(idx):
            if idx == len(matchsticks):
                return True
            seen = set()
            for i in range(4):
                if sides[i] + matchsticks[idx] > side or sides[i] in seen:
                    continue
                seen.add(sides[i])
                sides[i] += matchsticks[idx]
                if backtrack(idx + 1):
                    return True
                sides[i] -= matchsticks[idx]
            return False

        return backtrack(0)`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
},
{
    id: 'bt-73',
    title: 'All Paths From Source to Target',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/all-paths-from-source-to-target/',
    description: 'Given a directed acyclic graph of n nodes labeled from 0 to n - 1, find all possible paths from node 0 to node n - 1 and return them in any order. graph[i] is a list of all nodes you can visit from node i.',
    language: 'python',
    solution: `class Solution:
    def allPathsSourceTarget(self, graph: List[List[int]]) -> List[List[int]]:
        result = []
        target = len(graph) - 1

        def backtrack(node, path):
            if node == target:
                result.append(path[:])
                return
            for nxt in graph[node]:
                path.append(nxt)
                backtrack(nxt, path)
                path.pop()

        backtrack(0, [0])
        return result`,
    companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Bloomberg']
},
{
    id: 'bt-74',
    title: 'Numbers With Same Consecutive Differences',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/numbers-with-same-consecutive-differences/',
    description: 'Given two integers n and k, return an array of all the integers of length n where the difference between every two consecutive digits is k. The integers should not have leading zeros.',
    language: 'python',
    solution: `class Solution:
    def numsSameConsecDiff(self, n: int, k: int) -> List[int]:
        result = []

        def backtrack(num, length):
            if length == n:
                result.append(num)
                return
            last = num % 10
            for d in {last + k, last - k}:
                if 0 <= d <= 9:
                    backtrack(num * 10 + d, length + 1)

        for first in range(1, 10):
            backtrack(first, 1)
        return result`,
    companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
},
{
    id: 'bt-75',
    title: 'Split a String Into the Max Number of Unique Substrings',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/',
    description: 'Given a string s, return the maximum number of unique substrings that the given string can be split into. You can split string s into any list of non-empty substrings, where the concatenation of the substrings forms the original string, and all substrings must be unique.',
    language: 'python',
    solution: `class Solution:
    def maxUniqueSplit(self, s: str) -> int:
        seen = set()
        best = 0

        def backtrack(start):
            nonlocal best
            if start == len(s):
                best = max(best, len(seen))
                return
            for end in range(start + 1, len(s) + 1):
                piece = s[start:end]
                if piece in seen:
                    continue
                seen.add(piece)
                backtrack(end)
                seen.remove(piece)

        backtrack(0)
        return best`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
},
{
    id: 'bt-76',
    title: 'Maximum Number of Achievable Transfer Requests',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-achievable-transfer-requests/',
    description: 'There are n buildings numbered from 0 to n - 1. Each request is [from, to], an employee moving from one building to another. Return the maximum number of achievable requests such that the net change in employees is zero for every building.',
    language: 'python',
    solution: `class Solution:
    def maximumRequests(self, n: int, requests: List[List[int]]) -> int:
        balance = [0] * n
        best = 0

        def backtrack(i, taken):
            nonlocal best
            if i == len(requests):
                if all(b == 0 for b in balance):
                    best = max(best, taken)
                return
            src, dst = requests[i]
            balance[src] -= 1
            balance[dst] += 1
            backtrack(i + 1, taken + 1)
            balance[src] += 1
            balance[dst] -= 1
            backtrack(i + 1, taken)

        backtrack(0, 0)
        return best`,
    companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
},
{
    id: 'bt-77',
    title: 'Count Sorted Vowel Strings',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/count-sorted-vowel-strings/',
    description: 'Given an integer n, return the number of strings of length n that consist only of vowels (a, e, i, o, u) and are lexicographically sorted. A string s is lexicographically sorted if s[i] is the same as or comes before s[i+1] in the alphabet.',
    language: 'python',
    solution: `class Solution:
    def countVowelStrings(self, n: int) -> int:
        def backtrack(remaining, start):
            if remaining == 0:
                return 1
            total = 0
            for v in range(start, 5):
                total += backtrack(remaining - 1, v)
            return total

        return backtrack(n, 0)`,
    companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
},
{
    id: 'bt-78',
    title: 'The Number of Beautiful Subsets',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/the-number-of-beautiful-subsets/',
    description: 'Given an array nums of positive integers and a positive integer k, return the number of non-empty beautiful subsets of nums. A subset is beautiful if it does not contain two integers with an absolute difference equal to k.',
    language: 'python',
    solution: `class Solution:
    def beautifulSubsets(self, nums: List[int], k: int) -> int:
        from collections import defaultdict
        count = defaultdict(int)

        def backtrack(i):
            if i == len(nums):
                return 1
            total = backtrack(i + 1)
            if count[nums[i] - k] == 0 and count[nums[i] + k] == 0:
                count[nums[i]] += 1
                total += backtrack(i + 1)
                count[nums[i]] -= 1
            return total

        return backtrack(0) - 1`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Adobe']
},
{
    id: 'bt-79',
    title: '24 Game',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/24-game/',
    description: 'You are given an integer array cards of length 4. You have four cards, each containing a number in the range [1, 9]. You should arrange the numbers on these cards in a mathematical expression using the operators +, -, *, / and the parentheses to get the value 24. Return true if you can get such an expression.',
    language: 'python',
    solution: `class Solution:
    def judgePoint24(self, cards: List[int]) -> bool:
        EPS = 1e-6

        def solve(nums):
            if len(nums) == 1:
                return abs(nums[0] - 24) < EPS
            for i in range(len(nums)):
                for j in range(i + 1, len(nums)):
                    rest = [nums[k] for k in range(len(nums)) if k != i and k != j]
                    a, b = nums[i], nums[j]
                    candidates = [a + b, a - b, b - a, a * b]
                    if abs(b) > EPS:
                        candidates.append(a / b)
                    if abs(a) > EPS:
                        candidates.append(b / a)
                    for c in candidates:
                        if solve(rest + [c]):
                            return True
            return False

        return solve([float(c) for c in cards])`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Airbnb']
},
{
    id: 'bt-80',
    title: 'Find the Punishment Number of an Integer',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/find-the-punishment-number-of-an-integer/',
    description: 'Given a positive integer n, return the punishment number of n. The punishment number is the sum of the squares of all integers i such that 1 <= i <= n and the decimal representation of i * i can be partitioned into contiguous substrings whose integer values sum to i.',
    language: 'python',
    solution: `class Solution:
    def punishmentNumber(self, n: int) -> int:
        def can_partition(s, start, target):
            if start == len(s):
                return target == 0
            if target < 0:
                return False
            value = 0
            for end in range(start, len(s)):
                value = value * 10 + int(s[end])
                if value > target:
                    break
                if can_partition(s, end + 1, target - value):
                    return True
            return False

        total = 0
        for i in range(1, n + 1):
            square = i * i
            if can_partition(str(square), 0, i):
                total += square
        return total`,
    companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Bloomberg']
},
{
    id: 'bt-81',
    title: 'Sum of All Subset XOR Totals',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/sum-of-all-subset-xor-totals/',
    description: 'The XOR total of an array is defined as the bitwise XOR of all its elements, or 0 if the array is empty. Given an array nums, return the sum of all XOR totals for every subset of nums.',
    language: 'python',
    solution: `class Solution:
    def subsetXORTotal(self, nums: List[int]) -> int:
        def backtrack(i, current_xor):
            if i == len(nums):
                return current_xor
            return backtrack(i + 1, current_xor ^ nums[i]) + backtrack(i + 1, current_xor)

        return backtrack(0, 0)`,
    companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
},
{
    id: 'bt-82',
    title: 'Target Sum',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/target-sum/',
    description: 'Given an integer array nums and an integer target, build an expression by adding either + or - before each integer and concatenating them. Return the number of different expressions that evaluate to target.',
    language: 'python',
    solution: `class Solution:
    def findTargetSumWays(self, nums: List[int], target: int) -> int:
        from functools import lru_cache

        @lru_cache(None)
        def backtrack(i, total):
            if i == len(nums):
                return 1 if total == target else 0
            return backtrack(i + 1, total + nums[i]) + backtrack(i + 1, total - nums[i])

        return backtrack(0, 0)`,
    companies: ['Facebook', 'Google', 'Amazon', 'Microsoft', 'Bloomberg']
},
{
    id: 'bt-83',
    title: 'Find Unique Binary String',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/find-unique-binary-string/',
    description: 'Given an array of strings nums containing n unique binary strings each of length n, return a binary string of length n that does not appear in nums. If there are multiple answers, you may return any of them.',
    language: 'python',
    solution: `class Solution:
    def findDifferentBinaryString(self, nums: List[str]) -> str:
        n = len(nums)
        seen = set(nums)

        def backtrack(current):
            if len(current) == n:
                candidate = ''.join(current)
                return candidate if candidate not in seen else None
            for ch in '01':
                current.append(ch)
                found = backtrack(current)
                if found:
                    return found
                current.pop()
            return None

        return backtrack([])`,
    companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
},
{
    id: 'bt-84',
    title: 'Construct Smallest Number From DI String',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/construct-smallest-number-from-di-string/',
    description: 'Given a 0-indexed string pattern of length n consisting of the characters I (increasing) and D (decreasing), return the lexicographically smallest string num of length n + 1 that uses the digits 1 to 9 at most once and matches the pattern.',
    language: 'python',
    solution: `class Solution:
    def smallestNumber(self, pattern: str) -> str:
        n = len(pattern)
        used = [False] * 10
        result = []

        def backtrack(i):
            if i == n + 1:
                return True
            for d in range(1, 10):
                if used[d]:
                    continue
                if i > 0:
                    prev = result[-1]
                    if (pattern[i - 1] == 'I') != (prev < d):
                        continue
                used[d] = True
                result.append(d)
                if backtrack(i + 1):
                    return True
                result.pop()
                used[d] = False
            return False

        backtrack(0)
        return ''.join(map(str, result))`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
},
{
    id: 'bt-85',
    title: 'Count Number of Maximum Bitwise-OR Subsets',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/count-number-of-maximum-bitwise-or-subsets/',
    description: 'Given an integer array nums, find the maximum possible bitwise OR of a subset of nums and return the number of different non-empty subsets with the maximum bitwise OR.',
    language: 'python',
    solution: `class Solution:
    def countMaxOrSubsets(self, nums: List[int]) -> int:
        max_or = 0
        for n in nums:
            max_or |= n

        def backtrack(i, current):
            if i == len(nums):
                return 1 if current == max_or else 0
            return backtrack(i + 1, current | nums[i]) + backtrack(i + 1, current)

        return backtrack(0, 0)`,
    companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Bloomberg']
},
{
    id: 'bt-86',
    title: 'Reconstruct Itinerary',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/reconstruct-itinerary/',
    description: 'Given a list of airline tickets where tickets[i] = [from, to], reconstruct the itinerary in order and return it. The itinerary must begin with JFK and use all tickets exactly once. If multiple valid itineraries exist, return the one with the smallest lexical order.',
    language: 'python',
    solution: `class Solution:
    def findItinerary(self, tickets: List[List[str]]) -> List[str]:
        from collections import defaultdict
        graph = defaultdict(list)
        for src, dst in sorted(tickets):
            graph[src].append(dst)
        total = len(tickets)
        route = ['JFK']

        def backtrack():
            if len(route) == total + 1:
                return True
            src = route[-1]
            for i in range(len(graph[src])):
                if i > 0 and graph[src][i] == graph[src][i - 1]:
                    continue
                dst = graph[src].pop(i)
                route.append(dst)
                if backtrack():
                    return True
                route.pop()
                graph[src].insert(i, dst)
            return False

        backtrack()
        return route`,
    companies: ['Google', 'Amazon', 'Facebook', 'Airbnb', 'Uber']
},
{
    id: 'bt-87',
    title: 'Largest Time for Given Digits',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/largest-time-for-given-digits/',
    description: 'Given an array arr of 4 digits, find the latest 24-hour time that can be made using each digit exactly once. Return the latest time in HH:MM format, or an empty string if no valid time can be made.',
    language: 'python',
    solution: `class Solution:
    def largestTimeFromDigits(self, arr: List[int]) -> str:
        best = -1
        used = [False] * 4

        def backtrack(current):
            nonlocal best
            if len(current) == 4:
                hours = current[0] * 10 + current[1]
                minutes = current[2] * 10 + current[3]
                if hours < 24 and minutes < 60:
                    best = max(best, hours * 60 + minutes)
                return
            for i in range(4):
                if used[i]:
                    continue
                used[i] = True
                current.append(arr[i])
                backtrack(current)
                current.pop()
                used[i] = False

        backtrack([])
        return '' if best < 0 else f"{best // 60:02d}:{best % 60:02d}"`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Apple']
},
{
    id: 'bt-88',
    title: 'Additive Number',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/additive-number/',
    description: 'An additive number is a string whose digits can form an additive sequence of at least three numbers, where each number after the first two is the sum of the preceding two. Given a string num containing only digits, return true if it is an additive number. Numbers in the sequence cannot have leading zeros.',
    language: 'python',
    solution: `class Solution:
    def isAdditiveNumber(self, num: str) -> bool:
        n = len(num)

        def backtrack(start, a, b, count):
            if start == n:
                return count >= 3
            for end in range(start + 1, n + 1):
                if end - start > 1 and num[start] == '0':
                    break
                value = int(num[start:end])
                if count >= 2 and value != a + b:
                    if value > a + b:
                        break
                    continue
                if backtrack(end, b, value, count + 1):
                    return True
            return False

        return backtrack(0, 0, 0, 0)`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Airbnb']
},
{
    id: 'bt-89',
    title: 'Closest Dessert Cost',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/closest-dessert-cost/',
    description: 'You must make a dessert with exactly one base flavor and zero or more toppings, using at most two of each topping. Given baseCosts, toppingCosts and a target price, return the closest possible cost of the dessert to target. If there are multiple, return the lower one.',
    language: 'python',
    solution: `class Solution:
    def closestCost(self, baseCosts: List[int], toppingCosts: List[int], target: int) -> int:
        best = float('inf')

        def backtrack(i, total):
            nonlocal best
            diff, best_diff = abs(total - target), abs(best - target)
            if diff < best_diff or (diff == best_diff and total < best):
                best = total
            if i == len(toppingCosts) or total >= target:
                return
            for count in range(3):
                backtrack(i + 1, total + count * toppingCosts[i])

        for base in baseCosts:
            backtrack(0, base)
        return best`,
    companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Adobe']
},
{
    id: 'bt-90',
    title: 'Maximum Compatibility Score Sum',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-compatibility-score-sum/',
    description: 'Given m students and m mentors, each with n yes/no survey answers, pair every student with exactly one mentor. The compatibility score of a pair is the number of answers that are the same. Return the maximum compatibility score sum that can be achieved.',
    language: 'python',
    solution: `class Solution:
    def maxCompatibilitySum(self, students: List[List[int]], mentors: List[List[int]]) -> int:
        m = len(students)
        used = [False] * m
        best = 0

        def score(s, t):
            return sum(a == b for a, b in zip(s, t))

        def backtrack(i, total):
            nonlocal best
            if i == m:
                best = max(best, total)
                return
            for j in range(m):
                if used[j]:
                    continue
                used[j] = True
                backtrack(i + 1, total + score(students[i], mentors[j]))
                used[j] = False

        backtrack(0, 0)
        return best`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
},
{
    id: 'bt-91',
    title: 'Binary Tree Paths',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-paths/',
    description: 'Given the root of a binary tree, return all root-to-leaf paths in any order. A leaf is a node with no children.',
    language: 'python',
    solution: `class Solution:
    def binaryTreePaths(self, root: Optional[TreeNode]) -> List[str]:
        result = []

        def backtrack(node, path):
            if not node:
                return
            path.append(str(node.val))
            if not node.left and not node.right:
                result.append('->'.join(path))
            else:
                backtrack(node.left, path)
                backtrack(node.right, path)
            path.pop()

        backtrack(root, [])
        return result`,
    companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Bloomberg']
},
{
    id: 'bt-92',
    title: 'Path Sum II',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/path-sum-ii/',
    description: 'Given the root of a binary tree and an integer targetSum, return all root-to-leaf paths where the sum of the node values in the path equals targetSum. Each path should be returned as a list of the node values.',
    language: 'python',
    solution: `class Solution:
    def pathSum(self, root: Optional[TreeNode], targetSum: int) -> List[List[int]]:
        result = []

        def backtrack(node, remaining, path):
            if not node:
                return
            path.append(node.val)
            remaining -= node.val
            if not node.left and not node.right and remaining == 0:
                result.append(path[:])
            backtrack(node.left, remaining, path)
            backtrack(node.right, remaining, path)
            path.pop()

        backtrack(root, targetSum, [])
        return result`,
    companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
},
{
    id: 'bt-93',
    title: 'Word Break II',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/word-break-ii/',
    description: 'Given a string s and a dictionary of strings wordDict, add spaces in s to construct a sentence where each word is a valid dictionary word. Return all such possible sentences in any order.',
    language: 'python',
    solution: `class Solution:
    def wordBreak(self, s: str, wordDict: List[str]) -> List[str]:
        from functools import lru_cache
        words = set(wordDict)

        @lru_cache(None)
        def backtrack(start):
            if start == len(s):
                return ['']
            sentences = []
            for end in range(start + 1, len(s) + 1):
                word = s[start:end]
                if word in words:
                    for rest in backtrack(end):
                        sentences.append(word + (' ' + rest if rest else ''))
            return sentences

        return backtrack(0)`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
},
{
    id: 'bt-94',
    title: 'Generate Binary Strings Without Adjacent Zeros',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/',
    description: 'Given a positive integer n, return all binary strings of length n such that every substring of length 2 contains at least one 1. You may return the answer in any order.',
    language: 'python',
    solution: `class Solution:
    def validStrings(self, n: int) -> List[str]:
        result = []

        def backtrack(current):
            if len(current) == n:
                result.append(''.join(current))
                return
            if not current or current[-1] == '1':
                current.append('0')
                backtrack(current)
                current.pop()
            current.append('1')
            backtrack(current)
            current.pop()

        backtrack([])
        return result`,
    companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
},
{
    id: 'bt-95',
    title: 'Maximum Rows Covered by Columns',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-rows-covered-by-columns/',
    description: 'Given an m x n binary matrix and an integer numSelect, choose exactly numSelect distinct columns. A row is covered if every 1 in that row lies in a chosen column. Return the maximum number of rows that can be covered.',
    language: 'python',
    solution: `class Solution:
    def maximumRows(self, matrix: List[List[int]], numSelect: int) -> int:
        n = len(matrix[0])
        row_masks = []
        for row in matrix:
            mask = 0
            for j, v in enumerate(row):
                if v:
                    mask |= 1 << j
            row_masks.append(mask)
        best = 0

        def backtrack(col, chosen, selected):
            nonlocal best
            if chosen == numSelect:
                covered = sum(1 for mask in row_masks if (mask & ~selected) == 0)
                best = max(best, covered)
                return
            if col == n or n - col < numSelect - chosen:
                return
            backtrack(col + 1, chosen + 1, selected | (1 << col))
            backtrack(col + 1, chosen, selected)

        backtrack(0, 0, 0)
        return best`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Airbnb']
},
{
    id: 'bt-96',
    title: 'Count Numbers with Unique Digits',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/count-numbers-with-unique-digits/',
    description: 'Given an integer n, return the count of all numbers with unique digits, x, where 0 <= x < 10^n.',
    language: 'python',
    solution: `class Solution:
    def countNumbersWithUniqueDigits(self, n: int) -> int:
        used = [False] * 10

        def backtrack(length):
            if length == n:
                return 0
            total = 0
            for d in range(10):
                if used[d] or (length == 0 and d == 0):
                    continue
                used[d] = True
                total += 1 + backtrack(length + 1)
                used[d] = False
            return total

        return backtrack(0) + 1`,
    companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
},
{
    id: 'bt-97',
    title: 'Lexicographical Numbers',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/lexicographical-numbers/',
    description: 'Given an integer n, return all the numbers in the range [1, n] sorted in lexicographical order.',
    language: 'python',
    solution: `class Solution:
    def lexicalOrder(self, n: int) -> List[int]:
        result = []

        def backtrack(current):
            if current > n:
                return
            result.append(current)
            for d in range(10):
                nxt = current * 10 + d
                if nxt > n:
                    break
                backtrack(nxt)

        for start in range(1, 10):
            backtrack(start)
        return result`,
    companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Uber']
},
{
    id: 'bt-98',
    title: 'Can I Win',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/can-i-win/',
    description: 'Two players take turns choosing an integer from 1 to maxChoosableInteger without reusing numbers, adding it to a running total. The player who first makes the total reach or exceed desiredTotal wins. Return true if the first player can force a win assuming both play optimally.',
    language: 'python',
    solution: `class Solution:
    def canIWin(self, maxChoosableInteger: int, desiredTotal: int) -> bool:
        from functools import lru_cache
        if desiredTotal <= 0:
            return True
        if maxChoosableInteger * (maxChoosableInteger + 1) // 2 < desiredTotal:
            return False

        @lru_cache(None)
        def backtrack(used, remaining):
            for i in range(1, maxChoosableInteger + 1):
                bit = 1 << (i - 1)
                if used & bit:
                    continue
                if i >= remaining or not backtrack(used | bit, remaining - i):
                    return True
            return False

        return backtrack(0, desiredTotal)`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Airbnb']
},
{
    id: 'bt-99',
    title: 'Stickers to Spell Word',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/stickers-to-spell-word/',
    description: 'Given n different stickers (each with a lowercase word) and a target string, return the minimum number of stickers needed to spell out the target by cutting individual letters from stickers. You can use each sticker unlimited times. Return -1 if the task is impossible.',
    language: 'python',
    solution: `class Solution:
    def minStickers(self, stickers: List[str], target: str) -> int:
        from collections import Counter
        from functools import lru_cache
        sticker_counts = [Counter(s) for s in stickers]

        @lru_cache(None)
        def backtrack(remaining):
            if not remaining:
                return 0
            need = Counter(remaining)
            first = remaining[0]
            best = float('inf')
            for sc in sticker_counts:
                if first not in sc:
                    continue
                nxt = ''.join(ch * (cnt - sc.get(ch, 0))
                              for ch, cnt in sorted(need.items())
                              if cnt > sc.get(ch, 0))
                best = min(best, 1 + backtrack(nxt))
            return best

        answer = backtrack(''.join(sorted(target)))
        return -1 if answer == float('inf') else answer`,
    companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
},
{
    id: 'bt-100',
    title: 'Split Array into Fibonacci Sequence',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/split-array-into-fibonacci-sequence/',
    description: 'Given a string num of digits, split it into a Fibonacci-like sequence of at least three non-negative integers, each fitting in a 32-bit signed integer and without leading zeros (except the number 0 itself). Return any valid sequence, or an empty list if impossible.',
    language: 'python',
    solution: `class Solution:
    def splitIntoFibonacci(self, num: str) -> List[int]:
        LIMIT = 2 ** 31 - 1
        result = []

        def backtrack(start):
            if start == len(num):
                return len(result) >= 3
            value = 0
            for end in range(start, len(num)):
                if end > start and num[start] == '0':
                    break
                value = value * 10 + int(num[end])
                if value > LIMIT:
                    break
                if len(result) >= 2:
                    expected = result[-1] + result[-2]
                    if value < expected:
                        continue
                    if value > expected:
                        break
                result.append(value)
                if backtrack(end + 1):
                    return True
                result.pop()
            return False

        backtrack(0)
        return result`,
    companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Adobe']
},
    
    ]
};
