import type { Topic } from '../../types';

export const hashMapTopic: Topic = {
    id: 'hash-map',
    name: 'Hash Map',
    icon: '🗺️',
    description: 'Problems utilizing hash maps for O(1) lookups, frequency counting, and caching.',
    color: '#A8E6CF',
    problems: [
      {
        id: 'hm-1',
        title: 'Two Sum',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/two-sum/',
        description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
        language: 'python',
        solution: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        hashmap = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in hashmap:
                return [hashmap[complement], i]
            hashmap[num] = i`,
    companies: ['Amazon', 'Google', 'Microsoft', 'Meta', 'Apple'],
      },
      {
        id: 'hm-2',
        title: 'LRU Cache',
        companies: ['Amazon', 'Microsoft', 'Meta', 'Google', 'Bloomberg'],
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/lru-cache/',
        description: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.',
        language: 'python',
        solution: `class LRUCache:
    def __init__(self, capacity: int):
        from collections import OrderedDict
        self.cache = OrderedDict()
        self.capacity = capacity
    
    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]
    
    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)`
      },
      {
        id: 'hm-3',
        title: 'Top K Frequent Elements',
        companies: ['Amazon', 'Meta', 'Google', 'Uber'],
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-elements/',
        description: 'Given an integer array nums and an integer k, return the k most frequent elements.',
        language: 'python',
        solution: `class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        from collections import Counter
        count = Counter(nums)
        return [x for x, _ in count.most_common(k)]`
      },
      {
  id: 'hm-4',
  title: 'Valid Parentheses',
  companies: ['Amazon', 'Microsoft', 'Meta', 'Google', 'Bloomberg'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/valid-parentheses/',
  description: 'Given a string s containing just the characters "(", ")", "{", "}", "[" and "]", determine if the input string is valid.',
  language: 'python',
  solution: `class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        mapping = {')': '(', '}': '{', ']': '['}
        for char in s:
            if char in mapping:
                top = stack.pop() if stack else '#'
                if mapping[char] != top:
                    return False
            else:
                stack.append(char)
        return not stack`
},
{
  id: 'hm-5',
  title: 'Best Time to Buy and Sell Stock',
  companies: ['Amazon', 'Microsoft', 'Meta', 'Google', 'Bloomberg'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
  description: 'Given an array prices where prices[i] is the price of a stock on the ith day, return the maximum profit you can achieve.',
  language: 'python',
  solution: `class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        min_price = float('inf')
        max_profit = 0
        for price in prices:
            if price < min_price:
                min_price = price
            elif price - min_price > max_profit:
                max_profit = price - min_price
        return max_profit`
},
{
  id: 'hm-6',
  title: 'Maximum Subarray',
  companies: ['Amazon', 'Microsoft', 'Google', 'Apple'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-subarray/',
  description: 'Given an integer array nums, find the subarray with the largest sum, and return its sum.',
  language: 'python',
  solution: `class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        max_sum = nums[0]
        curr_sum = nums[0]
        for num in nums[1:]:
            curr_sum = max(num, curr_sum + num)
            max_sum = max(max_sum, curr_sum)
        return max_sum`
},
{
  id: 'hm-7',
  title: 'Climbing Stairs',
  companies: ['Amazon', 'Google', 'Adobe', 'Apple'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/climbing-stairs/',
  description: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
  language: 'python',
  solution: `class Solution:
    def climbStairs(self, n: int) -> int:
        if n <= 2:
            return n
        a, b = 1, 2
        for _ in range(3, n + 1):
            a, b = b, a + b
        return b`
},
{
  id: 'hm-8',
  title: 'Product of Array Except Self',
  companies: ['Amazon', 'Meta', 'Microsoft', 'Apple'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/product-of-array-except-self/',
  description: 'Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].',
  language: 'python',
  solution: `class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        n = len(nums)
        result = [1] * n
        prefix = 1
        for i in range(n):
            result[i] = prefix
            prefix *= nums[i]
        suffix = 1
        for i in range(n - 1, -1, -1):
            result[i] *= suffix
            suffix *= nums[i]
        return result`
},
{
  id: 'hm-9',
  title: 'Merge Two Sorted Lists',
  companies: ['Amazon', 'Microsoft', 'Meta', 'Apple'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/merge-two-sorted-lists/',
  description: 'Merge two sorted linked lists and return it as a sorted list. The list should be made by splicing together the nodes of the first two lists.',
  language: 'python',
  solution: `class Solution:
    def mergeTwoLists(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        curr = dummy
        while l1 and l2:
            if l1.val <= l2.val:
                curr.next = l1
                l1 = l1.next
            else:
                curr.next = l2
                l2 = l2.next
            curr = curr.next
        curr.next = l1 if l1 else l2
        return dummy.next`
},
{
  id: 'hm-10',
  title: 'Number of Islands',
  companies: ['Amazon', 'Google', 'Microsoft', 'Meta', 'Bloomberg'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-islands/',
  description: 'Given an m x n 2D binary grid which represents a map of "1"s (land) and "0"s (water), return the number of islands.',
  language: 'python',
  solution: `class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        if not grid:
            return 0
        count = 0
        def dfs(i, j):
            if i < 0 or i >= len(grid) or j < 0 or j >= len(grid[0]) or grid[i][j] != '1':
                return
            grid[i][j] = '0'
            dfs(i+1, j); dfs(i-1, j)
            dfs(i, j+1); dfs(i, j-1)
        for i in range(len(grid)):
            for j in range(len(grid[0])):
                if grid[i][j] == '1':
                    dfs(i, j)
                    count += 1
        return count`
},
{
  id: 'hm-11',
  title: 'Binary Search',
  companies: ['Google', 'Microsoft', 'Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/binary-search/',
  description: 'Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. Return the index if found, else return -1.',
  language: 'python',
  solution: `class Solution:
    def search(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums) - 1
        while left <= right:
            mid = (left + right) // 2
            if nums[mid] == target:
                return mid
            elif nums[mid] < target:
                left = mid + 1
            else:
                right = mid - 1
        return -1`
},
{
  id: 'hm-12',
  title: 'Reverse Linked List',
  companies: ['Amazon', 'Microsoft', 'Apple', 'Meta'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list/',
  description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
  language: 'python',
  solution: `class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        prev = None
        curr = head
        while curr:
            next_node = curr.next
            curr.next = prev
            prev = curr
            curr = next_node
        return prev`
},
{
  id: 'hm-13',
  title: 'Longest Substring Without Repeating Characters',
  companies: ['Amazon', 'Google', 'Microsoft', 'Bloomberg', 'Adobe'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
  description: 'Given a string s, find the length of the longest substring without repeating characters.',
  language: 'python',
  solution: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        char_set = set()
        left = 0
        max_len = 0
        for right in range(len(s)):
            while s[right] in char_set:
                char_set.remove(s[left])
                left += 1
            char_set.add(s[right])
            max_len = max(max_len, right - left + 1)
        return max_len`
},
{
  id: 'hm-14',
  title: '3Sum',
  companies: ['Amazon', 'Meta', 'Microsoft', 'Google'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/3sum/',
  description: 'Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, j != k, and nums[i] + nums[j] + nums[k] == 0.',
  language: 'python',
  solution: `class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        result = []
        for i in range(len(nums) - 2):
            if i > 0 and nums[i] == nums[i - 1]:
                continue
            left, right = i + 1, len(nums) - 1
            while left < right:
                total = nums[i] + nums[left] + nums[right]
                if total == 0:
                    result.append([nums[i], nums[left], nums[right]])
                    while left < right and nums[left] == nums[left + 1]:
                        left += 1
                    while left < right and nums[right] == nums[right - 1]:
                        right -= 1
                    left += 1
                    right -= 1
                elif total < 0:
                    left += 1
                else:
                    right -= 1
        return result`
},
{
  id: 'hm-15',
  title: 'Word Search',
  companies: ['Amazon', 'Microsoft', 'Bloomberg'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/word-search/',
  description: 'Given an m x n grid of characters board and a string word, return true if word exists in the grid. The word can be constructed from letters of sequentially adjacent cells.',
  language: 'python',
  solution: `class Solution:
    def exist(self, board: List[List[str]], word: str) -> bool:
        rows, cols = len(board), len(board[0])
        def dfs(r, c, idx):
            if idx == len(word):
                return True
            if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[idx]:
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
        return False`
},
{
  id: 'hm-16',
  title: 'Coin Change',
  companies: ['Amazon', 'Google', 'Microsoft', 'Uber'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/coin-change/',
  description: 'Given an array of coins and a total amount, return the fewest number of coins needed to make up that amount. Return -1 if it cannot be achieved.',
  language: 'python',
  solution: `class Solution:
    def coinChange(self, coins: List[int], amount: int) -> int:
        dp = [float('inf')] * (amount + 1)
        dp[0] = 0
        for coin in coins:
            for i in range(coin, amount + 1):
                dp[i] = min(dp[i], dp[i - coin] + 1)
        return dp[amount] if dp[amount] != float('inf') else -1`
},
{
  id: 'hm-17',
  title: 'Rotate Image',
  companies: ['Amazon', 'Microsoft', 'Apple'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/rotate-image/',
  description: 'Given an n x n 2D matrix representing an image, rotate the image by 90 degrees clockwise in-place.',
  language: 'python',
  solution: `class Solution:
    def rotate(self, matrix: List[List[int]]) -> None:
        n = len(matrix)
        # Transpose the matrix
        for i in range(n):
            for j in range(i + 1, n):
                matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
        # Reverse each row
        for i in range(n):
            matrix[i].reverse()`
},
{
  id: 'hm-18',
  title: 'Lowest Common Ancestor of a Binary Search Tree',
  companies: ['Amazon', 'Meta', 'Microsoft'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/',
  description: 'Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes p and q in the BST.',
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
  id: 'hm-19',
  title: 'Find Minimum in Rotated Sorted Array',
  companies: ['Amazon', 'Microsoft'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/',
  description: 'Given the sorted rotated array nums of unique elements, return the minimum element of this array.',
  language: 'python',
  solution: `class Solution:
    def findMin(self, nums: List[int]) -> int:
        left, right = 0, len(nums) - 1
        while left < right:
            mid = (left + right) // 2
            if nums[mid] > nums[right]:
                left = mid + 1
            else:
                right = mid
        return nums[left]`
},
{
  id: 'hm-20',
  title: 'Container With Most Water',
  companies: ['Amazon', 'Google', 'Meta', 'Bloomberg'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/container-with-most-water/',
  description: 'Given n non-negative integers where each represents a point at coordinate (i, ai), find two lines that together with the x-axis forms a container that holds the most water.',
  language: 'python',
  solution: `class Solution:
    def maxArea(self, height: List[int]) -> int:
        left, right = 0, len(height) - 1
        max_water = 0
        while left < right:
            water = min(height[left], height[right]) * (right - left)
            max_water = max(max_water, water)
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return max_water`
},
{
  id: 'hm-21',
  title: 'Subsets',
  companies: ['Meta', 'Amazon', 'Bloomberg'],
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
        return result`
},
{
  id: 'hm-22',
  title: 'Linked List Cycle',
  companies: ['Amazon', 'Microsoft', 'Bloomberg'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle/',
  description: 'Given head of a linked list, determine if the linked list has a cycle in it using Floyd\'s cycle detection algorithm.',
  language: 'python',
  solution: `class Solution:
    def hasCycle(self, head: Optional[ListNode]) -> bool:
        slow, fast = head, head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if slow == fast:
                return True
        return False`
},
{
  id: 'hm-23',
  title: 'Jump Game',
  companies: ['Amazon', 'Google', 'Microsoft'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/jump-game/',
  description: 'Given an integer array nums where each element represents max jump length at that position, return true if you can reach the last index.',
  language: 'python',
  solution: `class Solution:
    def canJump(self, nums: List[int]) -> bool:
        max_reach = 0
        for i, jump in enumerate(nums):
            if i > max_reach:
                return False
            max_reach = max(max_reach, i + jump)
        return True`
},
{
  id: 'hm-24',
  title: 'Daily Temperatures',
  companies: ['Amazon', 'Google', 'Meta'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/daily-temperatures/',
  description: 'Given an array of integers temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature.',
  language: 'python',
  solution: `class Solution:
    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:
        result = [0] * len(temperatures)
        stack = []
        for i, temp in enumerate(temperatures):
            while stack and temp > temperatures[stack[-1]]:
                idx = stack.pop()
                result[idx] = i - idx
            stack.append(i)
        return result`
},
{
  id: 'hm-25',
  title: 'Longest Common Subsequence',
  companies: ['Amazon', 'Google'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-common-subsequence/',
  description: 'Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0.',
  language: 'python',
  solution: `class Solution:
    def longestCommonSubsequence(self, text1: str, text2: str) -> int:
        m, n = len(text1), len(text2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if text1[i - 1] == text2[j - 1]:
                    dp[i][j] = dp[i - 1][j - 1] + 1
                else:
                    dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
        return dp[m][n]`
},
{
  id: 'hm-26',
  title: 'Course Schedule',
  companies: ['Amazon', 'Microsoft', 'Google', 'Uber'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/course-schedule/',
  description: 'Given numCourses and prerequisites array, return true if you can finish all courses. This is essentially cycle detection in a directed graph.',
  language: 'python',
  solution: `class Solution:
    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:
        graph = [[] for _ in range(numCourses)]
        for a, b in prerequisites:
            graph[b].append(a)
        # 0=unvisited, 1=visiting, 2=visited
        state = [0] * numCourses
        def dfs(node):
            if state[node] == 1:
                return False
            if state[node] == 2:
                return True
            state[node] = 1
            for neighbor in graph[node]:
                if not dfs(neighbor):
                    return False
            state[node] = 2
            return True
        for i in range(numCourses):
            if not dfs(i):
                return False
        return True`
},
{
  id: 'hm-27',
  title: 'House Robber',
  companies: ['Amazon', 'Google', 'Microsoft'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/house-robber/',
  description: 'Given an integer array nums representing the amount of money of each house, return the maximum amount you can rob without alerting the police (no two adjacent houses).',
  language: 'python',
  solution: `class Solution:
    def rob(self, nums: List[int]) -> int:
        if len(nums) == 1:
            return nums[0]
        prev2, prev1 = 0, 0
        for num in nums:
            curr = max(prev1, prev2 + num)
            prev2 = prev1
            prev1 = curr
        return prev1`
},
{
  id: 'hm-28',
  title: 'Spiral Matrix',
  companies: ['Amazon', 'Microsoft', 'Apple', 'Google'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/spiral-matrix/',
  description: 'Given an m x n matrix, return all elements of the matrix in spiral order.',
  language: 'python',
  solution: `class Solution:
    def spiralOrder(self, matrix: List[List[int]]) -> List[int]:
        result = []
        top, bottom, left, right = 0, len(matrix)-1, 0, len(matrix[0])-1
        while top <= bottom and left <= right:
            for i in range(left, right + 1):
                result.append(matrix[top][i])
            top += 1
            for i in range(top, bottom + 1):
                result.append(matrix[i][right])
            right -= 1
            if top <= bottom:
                for i in range(right, left - 1, -1):
                    result.append(matrix[bottom][i])
                bottom -= 1
            if left <= right:
                for i in range(bottom, top - 1, -1):
                    result.append(matrix[i][left])
                left += 1
        return result`
},
{
  id: 'hm-29',
  title: 'Trapping Rain Water',
  companies: ['Amazon', 'Google', 'Microsoft', 'Meta', 'Bloomberg'],
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/trapping-rain-water/',
  description: 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
  language: 'python',
  solution: `class Solution:
    def trap(self, height: List[int]) -> int:
        left, right = 0, len(height) - 1
        left_max, right_max = 0, 0
        water = 0
        while left < right:
            if height[left] < height[right]:
                if height[left] >= left_max:
                    left_max = height[left]
                else:
                    water += left_max - height[left]
                left += 1
            else:
                if height[right] >= right_max:
                    right_max = height[right]
                else:
                    water += right_max - height[right]
                right -= 1
        return water`
},
{
  id: 'hm-30',
  title: 'Serialize and Deserialize Binary Tree',
  companies: ['Amazon', 'Meta', 'Google', 'Microsoft', 'Uber'],
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/',
  description: 'Design an algorithm to serialize and deserialize a binary tree. Serialization is converting a tree to a string, deserialization is the reverse.',
  language: 'python',
  solution: `class Codec:
    def serialize(self, root: Optional[TreeNode]) -> str:
        if not root:
            return 'null'
        from collections import deque
        queue = deque([root])
        result = []
        while queue:
            node = queue.popleft()
            if node:
                result.append(str(node.val))
                queue.append(node.left)
                queue.append(node.right)
            else:
                result.append('null')
        return ','.join(result)

    def deserialize(self, data: str) -> Optional[TreeNode]:
        if data == 'null':
            return None
        from collections import deque
        nodes = data.split(',')
        root = TreeNode(int(nodes[0]))
        queue = deque([root])
        i = 1
        while queue:
            node = queue.popleft()
            if nodes[i] != 'null':
                node.left = TreeNode(int(nodes[i]))
                queue.append(node.left)
            i += 1
            if nodes[i] != 'null':
                node.right = TreeNode(int(nodes[i]))
                queue.append(node.right)
            i += 1
        return root`
},
{
  id: 'hm-31',
  title: 'Median of Two Sorted Arrays',
  companies: ['Amazon', 'Google', 'Microsoft', 'Apple'],
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/median-of-two-sorted-arrays/',
  description: 'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).',
  language: 'python',
  solution: `class Solution:
    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:
        if len(nums1) > len(nums2):
            nums1, nums2 = nums2, nums1
        m, n = len(nums1), len(nums2)
        left, right = 0, m
        while left <= right:
            partition1 = (left + right) // 2
            partition2 = (m + n + 1) // 2 - partition1
            maxLeft1 = float('-inf') if partition1 == 0 else nums1[partition1 - 1]
            minRight1 = float('inf') if partition1 == m else nums1[partition1]
            maxLeft2 = float('-inf') if partition2 == 0 else nums2[partition2 - 1]
            minRight2 = float('inf') if partition2 == n else nums2[partition2]
            if maxLeft1 <= minRight2 and maxLeft2 <= minRight1:
                if (m + n) % 2 == 0:
                    return (max(maxLeft1, maxLeft2) + min(minRight1, minRight2)) / 2.0
                else:
                    return float(max(maxLeft1, maxLeft2))
            elif maxLeft1 > minRight2:
                right = partition1 - 1
            else:
                left = partition1 + 1`
},{
  id: 'hm-32',
  title: 'Palindrome Linked List',
  companies: ['Amazon', 'Meta', 'Microsoft'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/palindrome-linked-list/',
  description: 'Given the head of a singly linked list, return true if it is a palindrome or false otherwise. Must solve in O(n) time and O(1) space.',
  language: 'python',
  solution: `class Solution:
    def isPalindrome(self, head: Optional[ListNode]) -> bool:
        slow, fast = head, head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        prev = None
        while slow:
            next_node = slow.next
            slow.next = prev
            prev = slow
            slow = next_node
        left, right = head, prev
        while right:
            if left.val != right.val:
                return False
            left = left.next
            right = right.next
        return True`
},
{
  id: 'hm-33',
  title: 'Maximum Product Subarray',
  companies: ['Amazon', 'Google', 'Microsoft'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-product-subarray/',
  description: 'Given an integer array nums, find a subarray that has the largest product, and return the product.',
  language: 'python',
  solution: `class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        max_prod = nums[0]
        min_prod = nums[0]
        result = nums[0]
        for num in nums[1:]:
            candidates = (num, max_prod * num, min_prod * num)
            max_prod = max(candidates)
            min_prod = min(candidates)
            result = max(result, max_prod)
        return result`
},
{
  id: 'hm-34',
  title: 'Generate Parentheses',
  companies: ['Amazon', 'Google', 'Meta', 'Uber'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/generate-parentheses/',
  description: 'Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.',
  language: 'python',
  solution: `class Solution:
    def generateParenthesis(self, n: int) -> List[str]:
        result = []
        def backtrack(current, open_count, close_count):
            if len(current) == 2 * n:
                result.append(current)
                return
            if open_count < n:
                backtrack(current + '(', open_count + 1, close_count)
            if close_count < open_count:
                backtrack(current + ')', open_count, close_count + 1)
        backtrack('', 0, 0)
        return result`
},
{
  id: 'hm-35',
  title: 'Decode Ways',
  companies: ['Meta', 'Amazon', 'Microsoft'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/decode-ways/',
  description: 'Given a string s containing only digits, return the number of ways to decode it. A → 1, B → 2, ..., Z → 26.',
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
            one_digit = int(s[i - 1])
            two_digit = int(s[i - 2:i])
            if one_digit >= 1:
                dp[i] += dp[i - 1]
            if 10 <= two_digit <= 26:
                dp[i] += dp[i - 2]
        return dp[n]`
},
{
  id: 'hm-36',
  title: 'Pacific Atlantic Water Flow',
  companies: ['Google', 'Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/pacific-atlantic-water-flow/',
  description: 'Given an m x n matrix of heights, return a list of grid coordinates where water can flow to both the Pacific and Atlantic oceans.',
  language: 'python',
  solution: `class Solution:
    def pacificAtlantic(self, heights: List[List[int]]) -> List[List[int]]:
        rows, cols = len(heights), len(heights[0])
        pacific, atlantic = set(), set()
        def dfs(r, c, visited, prev_height):
            if (r, c) in visited or r < 0 or c < 0 or r >= rows or c >= cols:
                return
            if heights[r][c] < prev_height:
                return
            visited.add((r, c))
            for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]:
                dfs(r + dr, c + dc, visited, heights[r][c])
        for r in range(rows):
            dfs(r, 0, pacific, heights[r][0])
            dfs(r, cols - 1, atlantic, heights[r][cols - 1])
        for c in range(cols):
            dfs(0, c, pacific, heights[0][c])
            dfs(rows - 1, c, atlantic, heights[rows - 1][c])
        return [[r, c] for r, c in pacific & atlantic]`
},
{
  id: 'hm-37',
  title: 'Contains Duplicate',
  companies: ['Amazon', 'Apple', 'Adobe'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/contains-duplicate/',
  description: 'Given an integer array nums, return true if any value appears at least twice.',
  language: 'python',
  solution: `class Solution:
    def containsDuplicate(self, nums: List[int]) -> bool:
        seen = set()
        for num in nums:
            if num in seen:
                return True
            seen.add(num)
        return False`
},
{
  id: 'hm-38',
  title: 'Valid Anagram',
  companies: ['Amazon', 'Bloomberg', 'Uber'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/valid-anagram/',
  description: 'Given two strings s and t, return true if t is an anagram of s.',
  language: 'python',
  solution: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        from collections import Counter
        return Counter(s) == Counter(t)`
},
{
  id: 'hm-39',
  title: 'Group Anagrams',
  companies: ['Amazon', 'Meta', 'Google', 'Uber'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/group-anagrams/',
  description: 'Given an array of strings strs, group the anagrams together.',
  language: 'python',
  solution: `class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        groups = {}
        for word in strs:
            key = ''.join(sorted(word))
            groups.setdefault(key, []).append(word)
        return list(groups.values())`
},
{
  id: 'hm-40',
  title: 'Longest Consecutive Sequence',
  companies: ['Google', 'Amazon', 'Meta'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-consecutive-sequence/',
  description: 'Given an unsorted array of integers, return the length of the longest consecutive sequence in O(n) time.',
  language: 'python',
  solution: `class Solution:
    def longestConsecutive(self, nums: List[int]) -> int:
        num_set = set(nums)
        longest = 0
        for num in num_set:
            if num - 1 not in num_set:
                length = 1
                while num + length in num_set:
                    length += 1
                longest = max(longest, length)
        return longest`
},
{
  id: 'hm-41',
  title: 'Subarray Sum Equals K',
  companies: ['Meta', 'Google', 'Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/',
  description: 'Given an integer array nums and an integer k, return the number of subarrays whose sum equals k.',
  language: 'python',
  solution: `class Solution:
    def subarraySum(self, nums: List[int], k: int) -> int:
        prefix_count = {0: 1}
        total = result = 0
        for num in nums:
            total += num
            result += prefix_count.get(total - k, 0)
            prefix_count[total] = prefix_count.get(total, 0) + 1
        return result`
},
{
  id: 'hm-42',
  title: 'First Unique Character in a String',
  companies: ['Amazon', 'Bloomberg', 'Microsoft'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/first-unique-character-in-a-string/',
  description: 'Given a string s, return the index of the first non-repeating character, or -1.',
  language: 'python',
  solution: `class Solution:
    def firstUniqChar(self, s: str) -> int:
        from collections import Counter
        count = Counter(s)
        for i, char in enumerate(s):
            if count[char] == 1:
                return i
        return -1`
},
{
  id: 'hm-43',
  title: 'Isomorphic Strings',
  companies: ['Amazon', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/isomorphic-strings/',
  description: 'Given two strings s and t, determine if they are isomorphic.',
  language: 'python',
  solution: `class Solution:
    def isIsomorphic(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        s_to_t, t_to_s = {}, {}
        for a, b in zip(s, t):
            if s_to_t.setdefault(a, b) != b or t_to_s.setdefault(b, a) != a:
                return False
        return True`
},
{
  id: 'hm-44',
  title: 'Ransom Note',
  companies: ['Amazon', 'Microsoft'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/ransom-note/',
  description: 'Return true if ransomNote can be constructed using the letters of magazine.',
  language: 'python',
  solution: `class Solution:
    def canConstruct(self, ransomNote: str, magazine: str) -> bool:
        from collections import Counter
        return not (Counter(ransomNote) - Counter(magazine))`
},
{
  id: 'hm-45',
  title: 'Intersection of Two Arrays',
  companies: ['Meta', 'Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
  description: 'Given two integer arrays, return an array of their unique common elements.',
  language: 'python',
  solution: `class Solution:
    def intersection(self, nums1: List[int], nums2: List[int]) -> List[int]:
        return list(set(nums1) & set(nums2))`
},
{
  id: 'hm-46',
  title: 'Minimum Window Substring',
  companies: ['Meta', 'Amazon', 'Google', 'Uber'],
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-window-substring/',
  description: 'Given strings s and t, return the minimum window of s that contains every character of t, including duplicates.',
  language: 'python',
  solution: `class Solution:
    def minWindow(self, s: str, t: str) -> str:
        from collections import Counter
        need = Counter(t)
        missing = len(t)
        left = start = end = 0
        for right, char in enumerate(s, 1):
            if need[char] > 0:
                missing -= 1
            need[char] -= 1
            if missing == 0:
                while need[s[left]] < 0:
                    need[s[left]] += 1
                    left += 1
                if end == 0 or right - left < end - start:
                    start, end = left, right
                need[s[left]] += 1
                missing += 1
                left += 1
        return s[start:end]`
},
{
  id: 'hm-47',
  title: 'Happy Number',
  companies: ['Google', 'Amazon', 'Apple'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/happy-number/',
  description: 'Determine if a number is happy by repeatedly replacing it with the sum of the squares of its digits until it becomes 1 or loops.',
  language: 'python',
  solution: `class Solution:
    def isHappy(self, n: int) -> bool:
        seen = set()
        while n != 1 and n not in seen:
            seen.add(n)
            n = sum(int(d) ** 2 for d in str(n))
        return n == 1`
},
{
  id: 'hm-48',
  title: 'Majority Element',
  companies: ['Amazon', 'Google', 'Adobe'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/majority-element/',
  description: 'Given an array nums of size n, return the element that appears more than n / 2 times.',
  language: 'python',
  solution: `class Solution:
    def majorityElement(self, nums: List[int]) -> int:
        from collections import Counter
        return Counter(nums).most_common(1)[0][0]`
},
{
  id: 'hm-49',
  title: 'Single Number',
  companies: ['Amazon', 'Google', 'Apple'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/single-number/',
  description: 'Every element in the array appears twice except for one. Find that single one in O(n) time and O(1) space.',
  language: 'python',
  solution: `class Solution:
    def singleNumber(self, nums: List[int]) -> int:
        result = 0
        for num in nums:
            result ^= num
        return result`
},
{
  id: 'hm-50',
  title: 'Contains Duplicate II',
  companies: ['Amazon', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/contains-duplicate-ii/',
  description: 'Return true if there are two equal elements whose indices differ by at most k.',
  language: 'python',
  solution: `class Solution:
    def containsNearbyDuplicate(self, nums: List[int], k: int) -> bool:
        last_seen = {}
        for i, num in enumerate(nums):
            if num in last_seen and i - last_seen[num] <= k:
                return True
            last_seen[num] = i
        return False`
},
{
  id: 'hm-51',
  title: 'Word Pattern',
  companies: ['Google', 'Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/word-pattern/',
  description: 'Given a pattern and a string s, check if s follows the same pattern.',
  language: 'python',
  solution: `class Solution:
    def wordPattern(self, pattern: str, s: str) -> bool:
        words = s.split()
        if len(pattern) != len(words):
            return False
        return len(set(zip(pattern, words))) == len(set(pattern)) == len(set(words))`
},
{
  id: 'hm-52',
  title: '4Sum II',
  companies: ['Amazon', 'Google'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/4sum-ii/',
  description: 'Given four integer arrays, count the tuples (i, j, k, l) whose elements add up to zero.',
  language: 'python',
  solution: `class Solution:
    def fourSumCount(self, nums1: List[int], nums2: List[int], nums3: List[int], nums4: List[int]) -> int:
        from collections import Counter
        pair_sums = Counter(a + b for a in nums1 for b in nums2)
        return sum(pair_sums[-(c + d)] for c in nums3 for d in nums4)`
},
{
  id: 'hm-53',
  title: 'Find All Anagrams in a String',
  companies: ['Meta', 'Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/find-all-anagrams-in-a-string/',
  description: 'Given strings s and p, return all start indices of anagrams of p in s.',
  language: 'python',
  solution: `class Solution:
    def findAnagrams(self, s: str, p: str) -> List[int]:
        from collections import Counter
        need, window = Counter(p), Counter()
        result = []
        for i, char in enumerate(s):
            window[char] += 1
            if i >= len(p):
                left = s[i - len(p)]
                window[left] -= 1
                if window[left] == 0:
                    del window[left]
            if window == need:
                result.append(i - len(p) + 1)
        return result`
},
{
  id: 'hm-54',
  title: 'Contiguous Array',
  companies: ['Meta', 'Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/contiguous-array/',
  description: 'Given a binary array, return the length of the longest subarray with an equal number of 0s and 1s.',
  language: 'python',
  solution: `class Solution:
    def findMaxLength(self, nums: List[int]) -> int:
        first_index = {0: -1}
        balance = longest = 0
        for i, num in enumerate(nums):
            balance += 1 if num == 1 else -1
            if balance in first_index:
                longest = max(longest, i - first_index[balance])
            else:
                first_index[balance] = i
        return longest`
},
{
  id: 'hm-55',
  title: 'Jewels and Stones',
  companies: ['Amazon', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/jewels-and-stones/',
  description: 'Given the jewel types and the stones you have, count how many of your stones are jewels.',
  language: 'python',
  solution: `class Solution:
    def numJewelsInStones(self, jewels: str, stones: str) -> int:
        jewel_set = set(jewels)
        return sum(stone in jewel_set for stone in stones)`
},
{
  id: 'hm-56',
  title: 'Subarray Sums Divisible by K',
  companies: ['Amazon', 'Google'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/subarray-sums-divisible-by-k/',
  description: 'Given an integer array nums and an integer k, count the non-empty subarrays whose sum is divisible by k.',
  language: 'python',
  solution: `class Solution:
    def subarraysDivByK(self, nums: List[int], k: int) -> int:
        remainders = {0: 1}
        total = result = 0
        for num in nums:
            total = (total + num) % k
            result += remainders.get(total, 0)
            remainders[total] = remainders.get(total, 0) + 1
        return result`
},
{
  id: 'hm-57',
  title: 'Find the Difference',
  companies: ['Google', 'Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/find-the-difference/',
  description: 'String t is made by shuffling s and adding one more letter. Return the added letter.',
  language: 'python',
  solution: `class Solution:
    def findTheDifference(self, s: str, t: str) -> str:
        from collections import Counter
        return next(iter(Counter(t) - Counter(s)))`
},
{
  id: 'hm-58',
  title: 'Longest Palindrome',
  companies: ['Amazon', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/longest-palindrome/',
  description: 'Given a string s, return the length of the longest palindrome that can be built with its letters.',
  language: 'python',
  solution: `class Solution:
    def longestPalindrome(self, s: str) -> int:
        odd = set()
        for char in s:
            odd ^= {char}
        return len(s) - max(len(odd) - 1, 0)`
},
{
  id: 'hm-59',
  title: 'Sort Characters By Frequency',
  companies: ['Amazon', 'Google', 'Bloomberg'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/sort-characters-by-frequency/',
  description: 'Given a string s, sort it in decreasing order based on the frequency of characters.',
  language: 'python',
  solution: `class Solution:
    def frequencySort(self, s: str) -> str:
        from collections import Counter
        return ''.join(char * freq for char, freq in Counter(s).most_common())`
},
{
  id: 'hm-60',
  title: 'Unique Number of Occurrences',
  companies: ['Amazon', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/unique-number-of-occurrences/',
  description: 'Return true if the number of occurrences of each value in the array is unique.',
  language: 'python',
  solution: `class Solution:
    def uniqueOccurrences(self, arr: List[int]) -> bool:
        from collections import Counter
        counts = Counter(arr).values()
        return len(counts) == len(set(counts))`
},
{
  id: 'hm-61',
  title: 'Number of Good Pairs',
  companies: ['Amazon', 'Google', 'Adobe'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-good-pairs/',
  description: 'Count the pairs (i, j) where nums[i] == nums[j] and i < j.',
  language: 'python',
  solution: `class Solution:
    def numIdenticalPairs(self, nums: List[int]) -> int:
        seen = {}
        pairs = 0
        for num in nums:
            pairs += seen.get(num, 0)
            seen[num] = seen.get(num, 0) + 1
        return pairs`
},
{
  id: 'hm-62',
  title: 'Find Common Characters',
  companies: ['Amazon', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/find-common-characters/',
  description: 'Return all characters that appear in every string of the array, including duplicates.',
  language: 'python',
  solution: `class Solution:
    def commonChars(self, words: List[str]) -> List[str]:
        from collections import Counter
        common = Counter(words[0])
        for word in words[1:]:
            common &= Counter(word)
        return list(common.elements())`
},
{
  id: 'hm-63',
  title: 'Design HashMap',
  companies: ['Amazon', 'Microsoft', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/design-hashmap/',
  description: 'Design a HashMap without using any built-in hash table libraries.',
  language: 'python',
  solution: `class MyHashMap:
    def __init__(self):
        self.size = 1009
        self.buckets = [[] for _ in range(self.size)]

    def put(self, key: int, value: int) -> None:
        bucket = self.buckets[key % self.size]
        for pair in bucket:
            if pair[0] == key:
                pair[1] = value
                return
        bucket.append([key, value])

    def get(self, key: int) -> int:
        for k, v in self.buckets[key % self.size]:
            if k == key:
                return v
        return -1

    def remove(self, key: int) -> None:
        index = key % self.size
        self.buckets[index] = [p for p in self.buckets[index] if p[0] != key]`
},
{
  id: 'hm-64',
  title: 'Insert Delete GetRandom O(1)',
  companies: ['Amazon', 'Meta', 'Google', 'Uber'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/insert-delete-getrandom-o1/',
  description: 'Design a set that supports insert, remove and getRandom in average O(1) time.',
  language: 'python',
  solution: `class RandomizedSet:
    def __init__(self):
        self.values = []
        self.index = {}

    def insert(self, val: int) -> bool:
        if val in self.index:
            return False
        self.index[val] = len(self.values)
        self.values.append(val)
        return True

    def remove(self, val: int) -> bool:
        if val not in self.index:
            return False
        i, last = self.index[val], self.values[-1]
        self.values[i] = last
        self.index[last] = i
        self.values.pop()
        del self.index[val]
        return True

    def getRandom(self) -> int:
        import random
        return random.choice(self.values)`
},
{
  id: 'hm-65',
  title: 'Copy List with Random Pointer',
  companies: ['Amazon', 'Meta', 'Microsoft', 'Bloomberg'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/copy-list-with-random-pointer/',
  description: 'Make a deep copy of a linked list where each node also has a random pointer.',
  language: 'python',
  solution: `class Solution:
    def copyRandomList(self, head: 'Optional[Node]') -> 'Optional[Node]':
        copies = {None: None}
        node = head
        while node:
            copies[node] = Node(node.val)
            node = node.next
        node = head
        while node:
            copies[node].next = copies[node.next]
            copies[node].random = copies[node.random]
            node = node.next
        return copies[head]`
},
{
  id: 'hm-66',
  title: 'Max Number of K-Sum Pairs',
  companies: ['Amazon', 'Google'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/max-number-of-k-sum-pairs/',
  description: 'Return the maximum number of operations that remove two numbers whose sum equals k.',
  language: 'python',
  solution: `class Solution:
    def maxOperations(self, nums: List[int], k: int) -> int:
        waiting = {}
        operations = 0
        for num in nums:
            if waiting.get(k - num, 0) > 0:
                waiting[k - num] -= 1
                operations += 1
            else:
                waiting[num] = waiting.get(num, 0) + 1
        return operations`
},
{
  id: 'hm-67',
  title: 'Intersection of Two Arrays II',
  companies: ['Amazon', 'Google', 'Meta'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays-ii/',
  description: 'Return the common elements of two arrays, keeping duplicates as often as they appear in both.',
  language: 'python',
  solution: `class Solution:
    def intersect(self, nums1: List[int], nums2: List[int]) -> List[int]:
        from collections import Counter
        return list((Counter(nums1) & Counter(nums2)).elements())`
},
{
  id: 'hm-68',
  title: 'Find All Numbers Disappeared in an Array',
  companies: ['Google', 'Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/',
  description: 'Given n integers in the range 1 to n, return the numbers in that range that are missing.',
  language: 'python',
  solution: `class Solution:
    def findDisappearedNumbers(self, nums: List[int]) -> List[int]:
        present = set(nums)
        return [i for i in range(1, len(nums) + 1) if i not in present]`
},
{
  id: 'hm-69',
  title: 'Keyboard Row',
  companies: ['Google', 'Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/keyboard-row/',
  description: 'Return the words that can be typed using letters from only one row of an American keyboard.',
  language: 'python',
  solution: `class Solution:
    def findWords(self, words: List[str]) -> List[str]:
        rows = [set('qwertyuiop'), set('asdfghjkl'), set('zxcvbnm')]
        return [w for w in words if any(set(w.lower()) <= row for row in rows)]`
},
{
  id: 'hm-70',
  title: 'Minimum Index Sum of Two Lists',
  companies: ['Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-index-sum-of-two-lists/',
  description: 'Return the common strings of two lists that have the smallest sum of indices.',
  language: 'python',
  solution: `class Solution:
    def findRestaurant(self, list1: List[str], list2: List[str]) -> List[str]:
        index = {name: i for i, name in enumerate(list1)}
        sums = {name: index[name] + j for j, name in enumerate(list2) if name in index}
        best = min(sums.values())
        return [name for name, total in sums.items() if total == best]`
},
{
  id: 'hm-71',
  title: 'Degree of an Array',
  companies: ['Amazon', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/degree-of-an-array/',
  description: 'Find the length of the shortest subarray that has the same degree as the whole array.',
  language: 'python',
  solution: `class Solution:
    def findShortestSubArray(self, nums: List[int]) -> int:
        first, count = {}, {}
        degree = length = 0
        for i, num in enumerate(nums):
            first.setdefault(num, i)
            count[num] = count.get(num, 0) + 1
            span = i - first[num] + 1
            if count[num] > degree:
                degree, length = count[num], span
            elif count[num] == degree:
                length = min(length, span)
        return length`
},
{
  id: 'hm-72',
  title: 'Most Common Word',
  companies: ['Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/most-common-word/',
  description: 'Return the most frequent word in a paragraph that is not in the banned list.',
  language: 'python',
  solution: `class Solution:
    def mostCommonWord(self, paragraph: str, banned: List[str]) -> str:
        import re
        from collections import Counter
        words = re.findall('[a-z]+', paragraph.lower())
        blocked = set(banned)
        return Counter(w for w in words if w not in blocked).most_common(1)[0][0]`
},
{
  id: 'hm-73',
  title: 'Uncommon Words from Two Sentences',
  companies: ['Amazon', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/uncommon-words-from-two-sentences/',
  description: 'Return the words that appear exactly once across the two sentences.',
  language: 'python',
  solution: `class Solution:
    def uncommonFromSentences(self, s1: str, s2: str) -> List[str]:
        from collections import Counter
        count = Counter(s1.split() + s2.split())
        return [word for word, freq in count.items() if freq == 1]`
},
{
  id: 'hm-74',
  title: 'Find Players With Zero or One Losses',
  companies: ['Amazon', 'Google'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/find-players-with-zero-or-one-losses/',
  description: 'Given match results, return the players with no losses and those with exactly one loss, both sorted.',
  language: 'python',
  solution: `class Solution:
    def findWinners(self, matches: List[List[int]]) -> List[List[int]]:
        losses = {}
        for winner, loser in matches:
            losses.setdefault(winner, 0)
            losses[loser] = losses.get(loser, 0) + 1
        return [sorted(p for p, n in losses.items() if n == target) for target in (0, 1)]`
},
{
  id: 'hm-75',
  title: 'Determine if Two Strings Are Close',
  companies: ['Amazon', 'Google'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/determine-if-two-strings-are-close/',
  description: 'Check whether one string can be turned into the other by swapping characters or exchanging their frequencies.',
  language: 'python',
  solution: `class Solution:
    def closeStrings(self, word1: str, word2: str) -> bool:
        from collections import Counter
        a, b = Counter(word1), Counter(word2)
        return a.keys() == b.keys() and sorted(a.values()) == sorted(b.values())`
},
{
  id: 'hm-76',
  title: 'Equal Row and Column Pairs',
  companies: ['Amazon', 'Google'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/equal-row-and-column-pairs/',
  description: 'Count the pairs of a row and a column that contain the same elements in the same order.',
  language: 'python',
  solution: `class Solution:
    def equalPairs(self, grid: List[List[int]]) -> int:
        from collections import Counter
        rows = Counter(tuple(row) for row in grid)
        return sum(rows[column] for column in zip(*grid))`
},
{
  id: 'hm-77',
  title: 'Brick Wall',
  companies: ['Meta', 'Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/brick-wall/',
  description: 'Draw a vertical line through a brick wall so that it crosses the fewest bricks.',
  language: 'python',
  solution: `class Solution:
    def leastBricks(self, wall: List[List[int]]) -> int:
        edges = {}
        for row in wall:
            position = 0
            for brick in row[:-1]:
                position += brick
                edges[position] = edges.get(position, 0) + 1
        return len(wall) - max(edges.values(), default=0)`
},
{
  id: 'hm-78',
  title: 'Repeated DNA Sequences',
  companies: ['Amazon', 'Google'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/repeated-dna-sequences/',
  description: 'Return all 10-letter sequences that occur more than once in a DNA string.',
  language: 'python',
  solution: `class Solution:
    def findRepeatedDnaSequences(self, s: str) -> List[str]:
        seen, repeated = set(), set()
        for i in range(len(s) - 9):
            part = s[i:i + 10]
            if part in seen:
                repeated.add(part)
            seen.add(part)
        return list(repeated)`
},
{
  id: 'hm-79',
  title: 'Top K Frequent Words',
  companies: ['Amazon', 'Bloomberg', 'Uber'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-words/',
  description: 'Return the k most frequent words, ordering ties alphabetically.',
  language: 'python',
  solution: `class Solution:
    def topKFrequent(self, words: List[str], k: int) -> List[str]:
        from collections import Counter
        count = Counter(words)
        return sorted(count, key=lambda w: (-count[w], w))[:k]`
},
{
  id: 'hm-80',
  title: 'Longest Harmonious Subsequence',
  companies: ['Amazon', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/longest-harmonious-subsequence/',
  description: 'Find the longest subsequence whose maximum and minimum values differ by exactly 1.',
  language: 'python',
  solution: `class Solution:
    def findLHS(self, nums: List[int]) -> int:
        from collections import Counter
        count = Counter(nums)
        return max((count[x] + count[x + 1] for x in count if x + 1 in count), default=0)`
},
{
  id: 'hm-81',
  title: 'Valid Sudoku',
  companies: ['Amazon', 'Microsoft', 'Apple', 'Uber'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/valid-sudoku/',
  description: 'Check whether the filled cells of a 9 x 9 Sudoku board follow the row, column and box rules.',
  language: 'python',
  solution: `class Solution:
    def isValidSudoku(self, board: List[List[str]]) -> bool:
        seen = set()
        for r in range(9):
            for c in range(9):
                value = board[r][c]
                if value == '.':
                    continue
                keys = {('row', r, value), ('col', c, value), ('box', r // 3, c // 3, value)}
                if keys & seen:
                    return False
                seen |= keys
        return True`
},
{
  id: 'hm-82',
  title: 'Roman to Integer',
  companies: ['Amazon', 'Microsoft', 'Apple', 'Bloomberg'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/roman-to-integer/',
  description: 'Given a roman numeral string, convert it to an integer.',
  language: 'python',
  solution: `class Solution:
    def romanToInt(self, s: str) -> int:
        values = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}
        total = 0
        for i, char in enumerate(s):
            if i + 1 < len(s) and values[char] < values[s[i + 1]]:
                total -= values[char]
            else:
                total += values[char]
        return total`
},
{
  id: 'hm-83',
  title: 'Maximum Number of Balloons',
  companies: ['Amazon', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-balloons/',
  description: 'Return how many times the word "balloon" can be formed from the letters of a string.',
  language: 'python',
  solution: `class Solution:
    def maxNumberOfBalloons(self, text: str) -> int:
        from collections import Counter
        count = Counter(text)
        return min(count[c] // need for c, need in Counter('balloon').items())`
},
{
  id: 'hm-84',
  title: 'Find Lucky Integer in an Array',
  companies: ['Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/find-lucky-integer-in-an-array/',
  description: 'Return the largest integer whose frequency equals its value, or -1 if there is none.',
  language: 'python',
  solution: `class Solution:
    def findLucky(self, arr: List[int]) -> int:
        from collections import Counter
        return max((x for x, n in Counter(arr).items() if x == n), default=-1)`
},
{
  id: 'hm-85',
  title: 'Distribute Candies',
  companies: ['Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/distribute-candies/',
  description: 'Return the maximum number of candy types you can eat if you may eat only half of the candies.',
  language: 'python',
  solution: `class Solution:
    def distributeCandies(self, candyType: List[int]) -> int:
        return min(len(set(candyType)), len(candyType) // 2)`
},
{
  id: 'hm-86',
  title: 'Check if the Sentence Is Pangram',
  companies: ['Amazon', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/check-if-the-sentence-is-pangram/',
  description: 'Return true if the sentence contains every letter of the English alphabet.',
  language: 'python',
  solution: `class Solution:
    def checkIfPangram(self, sentence: str) -> bool:
        return len(set(sentence)) == 26`
},
{
  id: 'hm-87',
  title: 'Destination City',
  companies: ['Amazon', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/destination-city/',
  description: 'Given a list of travel paths, return the city that has no outgoing path.',
  language: 'python',
  solution: `class Solution:
    def destCity(self, paths: List[List[str]]) -> str:
        starts = {a for a, _ in paths}
        return next(b for _, b in paths if b not in starts)`
},
{
  id: 'hm-88',
  title: 'Path Crossing',
  companies: ['Amazon', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/path-crossing/',
  description: 'Given a path of N, S, E and W moves, return true if it visits any point more than once.',
  language: 'python',
  solution: `class Solution:
    def isPathCrossing(self, path: str) -> bool:
        moves = {'N': (0, 1), 'S': (0, -1), 'E': (1, 0), 'W': (-1, 0)}
        x = y = 0
        visited = {(0, 0)}
        for step in path:
            dx, dy = moves[step]
            x, y = x + dx, y + dy
            if (x, y) in visited:
                return True
            visited.add((x, y))
        return False`
},
{
  id: 'hm-89',
  title: 'Continuous Subarray Sum',
  companies: ['Meta', 'Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/continuous-subarray-sum/',
  description: 'Return true if there is a subarray of length at least 2 whose sum is a multiple of k.',
  language: 'python',
  solution: `class Solution:
    def checkSubarraySum(self, nums: List[int], k: int) -> bool:
        first_index = {0: -1}
        total = 0
        for i, num in enumerate(nums):
            total = (total + num) % k
            if i - first_index.setdefault(total, i) >= 2:
                return True
        return False`
},
{
  id: 'hm-90',
  title: 'Longest Repeating Character Replacement',
  companies: ['Google', 'Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-repeating-character-replacement/',
  description: 'Find the longest substring of one repeated letter you can get by replacing at most k characters.',
  language: 'python',
  solution: `class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        count = {}
        left = top = 0
        for right, char in enumerate(s):
            count[char] = count.get(char, 0) + 1
            top = max(top, count[char])
            if right - left + 1 - top > k:
                count[s[left]] -= 1
                left += 1
        return len(s) - left`
},
{
  id: 'hm-91',
  title: 'Permutation in String',
  companies: ['Amazon', 'Microsoft', 'Meta'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/permutation-in-string/',
  description: 'Return true if s2 contains a permutation of s1 as a substring.',
  language: 'python',
  solution: `class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        from collections import Counter
        need, size = Counter(s1), len(s1)
        window = Counter(s2[:size])
        for i in range(size, len(s2)):
            if window == need:
                return True
            window[s2[i]] += 1
            window[s2[i - size]] -= 1
        return window == need`
},
{
  id: 'hm-92',
  title: 'Missing Number',
  companies: ['Amazon', 'Microsoft', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/missing-number/',
  description: 'Given n distinct numbers in the range 0 to n, return the missing one.',
  language: 'python',
  solution: `class Solution:
    def missingNumber(self, nums: List[int]) -> int:
        n = len(nums)
        return n * (n + 1) // 2 - sum(nums)`
},
{
  id: 'hm-93',
  title: 'Find the Duplicate Number',
  companies: ['Amazon', 'Google', 'Microsoft'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/find-the-duplicate-number/',
  description: 'Find the repeated number without modifying the array and using constant extra space.',
  language: 'python',
  solution: `class Solution:
    def findDuplicate(self, nums: List[int]) -> int:
        slow = fast = 0
        while True:
            slow = nums[slow]
            fast = nums[nums[fast]]
            if slow == fast:
                break
        slow = 0
        while slow != fast:
            slow = nums[slow]
            fast = nums[fast]
        return slow`
},
{
  id: 'hm-94',
  title: 'Number of Arithmetic Triplets',
  companies: ['Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-arithmetic-triplets/',
  description: 'Count triplets in a strictly increasing array where consecutive differences equal diff.',
  language: 'python',
  solution: `class Solution:
    def arithmeticTriplets(self, nums: List[int], diff: int) -> int:
        values = set(nums)
        return sum(x + diff in values and x + 2 * diff in values for x in nums)`
},
{
  id: 'hm-95',
  title: 'Count Number of Pairs With Absolute Difference K',
  companies: ['Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/',
  description: 'Count the pairs whose absolute difference equals k.',
  language: 'python',
  solution: `class Solution:
    def countKDifference(self, nums: List[int], k: int) -> int:
        seen = {}
        pairs = 0
        for num in nums:
            pairs += seen.get(num - k, 0) + seen.get(num + k, 0)
            seen[num] = seen.get(num, 0) + 1
        return pairs`
},
{
  id: 'hm-96',
  title: 'Sum of Unique Elements',
  companies: ['Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/sum-of-unique-elements/',
  description: 'Return the sum of the elements that appear exactly once.',
  language: 'python',
  solution: `class Solution:
    def sumOfUnique(self, nums: List[int]) -> int:
        from collections import Counter
        return sum(x for x, n in Counter(nums).items() if n == 1)`
},
{
  id: 'hm-97',
  title: 'Kth Distinct String in an Array',
  companies: ['Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/kth-distinct-string-in-an-array/',
  description: 'Return the kth string that appears only once, or an empty string.',
  language: 'python',
  solution: `class Solution:
    def kthDistinct(self, arr: List[str], k: int) -> str:
        from collections import Counter
        count = Counter(arr)
        distinct = [s for s in arr if count[s] == 1]
        return distinct[k - 1] if k <= len(distinct) else ''`
},
{
  id: 'hm-98',
  title: 'Count Common Words With One Occurrence',
  companies: ['Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/count-common-words-with-one-occurrence/',
  description: 'Count the strings that appear exactly once in each of two arrays.',
  language: 'python',
  solution: `class Solution:
    def countWords(self, words1: List[str], words2: List[str]) -> int:
        from collections import Counter
        a, b = Counter(words1), Counter(words2)
        return sum(a[w] == 1 and b[w] == 1 for w in a)`
},
{
  id: 'hm-99',
  title: 'Find the Difference of Two Arrays',
  companies: ['Amazon', 'Google'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/find-the-difference-of-two-arrays/',
  description: 'Return the distinct values found in only one of the two arrays, as two lists.',
  language: 'python',
  solution: `class Solution:
    def findDifference(self, nums1: List[int], nums2: List[int]) -> List[List[int]]:
        a, b = set(nums1), set(nums2)
        return [list(a - b), list(b - a)]`
},
{
  id: 'hm-100',
  title: 'Rings and Rods',
  companies: ['Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/rings-and-rods/',
  description: 'Count the rods that hold rings of all three colors.',
  language: 'python',
  solution: `class Solution:
    def countPoints(self, rings: str) -> int:
        rods = {}
        for i in range(0, len(rings), 2):
            rods.setdefault(rings[i + 1], set()).add(rings[i])
        return sum(len(colors) == 3 for colors in rods.values())`
},
{
  id: 'hm-101',
  title: 'Decode the Message',
  companies: ['Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/decode-the-message/',
  description: 'Decode a message using a substitution table built from the key string.',
  language: 'python',
  solution: `class Solution:
    def decodeMessage(self, key: str, message: str) -> str:
        table = {' ': ' '}
        for char in key:
            if char not in table:
                table[char] = chr(ord('a') + len(table) - 1)
        return ''.join(table[c] for c in message)`
},
{
  id: 'hm-102',
  title: 'Unique Morse Code Words',
  companies: ['Google', 'Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/unique-morse-code-words/',
  description: 'Count the different Morse code transformations among the words.',
  language: 'python',
  solution: `class Solution:
    def uniqueMorseRepresentations(self, words: List[str]) -> int:
        codes = ('.- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- '
                 '-. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --..').split()
        return len({''.join(codes[ord(c) - 97] for c in w) for w in words})`
},
{
  id: 'hm-103',
  title: 'Subdomain Visit Count',
  companies: ['Google', 'Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/subdomain-visit-count/',
  description: 'Given visit counts for domains, return the total count for every subdomain.',
  language: 'python',
  solution: `class Solution:
    def subdomainVisits(self, cpdomains: List[str]) -> List[str]:
        total = {}
        for item in cpdomains:
            count, domain = item.split()
            parts = domain.split('.')
            for i in range(len(parts)):
                name = '.'.join(parts[i:])
                total[name] = total.get(name, 0) + int(count)
        return [f'{n} {d}' for d, n in total.items()]`
},
{
  id: 'hm-104',
  title: 'Encode and Decode TinyURL',
  companies: ['Amazon', 'Google', 'Uber'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/encode-and-decode-tinyurl/',
  description: 'Design a URL shortener that can encode a long URL and decode it back.',
  language: 'python',
  solution: `class Codec:
    def __init__(self):
        self.urls = []

    def encode(self, longUrl: str) -> str:
        self.urls.append(longUrl)
        return 'http://tinyurl.com/' + str(len(self.urls) - 1)

    def decode(self, shortUrl: str) -> str:
        return self.urls[int(shortUrl.split('/')[-1])]`
},
{
  id: 'hm-105',
  title: 'Find and Replace Pattern',
  companies: ['Google', 'Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/find-and-replace-pattern/',
  description: 'Return the words that match the pattern under a one to one letter mapping.',
  language: 'python',
  solution: `class Solution:
    def findAndReplacePattern(self, words: List[str], pattern: str) -> List[str]:
        def shape(word):
            seen = {}
            return [seen.setdefault(c, len(seen)) for c in word]
        target = shape(pattern)
        return [w for w in words if shape(w) == target]`
},
{
  id: 'hm-106',
  title: 'Custom Sort String',
  companies: ['Meta', 'Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/custom-sort-string/',
  description: 'Rearrange the characters of s to follow the order given by another string.',
  language: 'python',
  solution: `class Solution:
    def customSortString(self, order: str, s: str) -> str:
        rank = {c: i for i, c in enumerate(order)}
        return ''.join(sorted(s, key=lambda c: rank.get(c, len(order))))`
},
{
  id: 'hm-107',
  title: 'Rabbits in Forest',
  companies: ['Google', 'Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/rabbits-in-forest/',
  description: 'Find the minimum number of rabbits consistent with the answers given.',
  language: 'python',
  solution: `class Solution:
    def numRabbits(self, answers: List[int]) -> int:
        from collections import Counter
        total = 0
        for x, n in Counter(answers).items():
            total += (n + x) // (x + 1) * (x + 1)
        return total`
},
{
  id: 'hm-108',
  title: 'Fruit Into Baskets',
  companies: ['Google', 'Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/fruit-into-baskets/',
  description: 'Find the longest subarray that contains at most two distinct values.',
  language: 'python',
  solution: `class Solution:
    def totalFruit(self, fruits: List[int]) -> int:
        count = {}
        left = 0
        for fruit in fruits:
            count[fruit] = count.get(fruit, 0) + 1
            if len(count) > 2:
                first = fruits[left]
                count[first] -= 1
                if count[first] == 0:
                    del count[first]
                left += 1
        return len(fruits) - left`
},
{
  id: 'hm-109',
  title: 'Maximum Erasure Value',
  companies: ['Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-erasure-value/',
  description: 'Return the largest sum of a subarray with all unique elements.',
  language: 'python',
  solution: `class Solution:
    def maximumUniqueSubarray(self, nums: List[int]) -> int:
        seen = set()
        left = total = best = 0
        for num in nums:
            while num in seen:
                seen.remove(nums[left])
                total -= nums[left]
                left += 1
            seen.add(num)
            total += num
            best = max(best, total)
        return best`
},
{
  id: 'hm-110',
  title: 'Number of Matching Subsequences',
  companies: ['Google', 'Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-matching-subsequences/',
  description: 'Count the words that are subsequences of the string s.',
  language: 'python',
  solution: `class Solution:
    def numMatchingSubseq(self, s: str, words: List[str]) -> int:
        waiting = {}
        for word in words:
            waiting.setdefault(word[0], []).append(iter(word[1:]))
        matched = 0
        for char in s:
            for rest in waiting.pop(char, []):
                nxt = next(rest, None)
                if nxt is None:
                    matched += 1
                else:
                    waiting.setdefault(nxt, []).append(rest)
        return matched`
},
{
  id: 'hm-111',
  title: 'Time Based Key-Value Store',
  companies: ['Google', 'Amazon', 'Uber'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/time-based-key-value-store/',
  description: 'Store values with timestamps and return the latest value at or before a given time.',
  language: 'python',
  solution: `class TimeMap:
    def __init__(self):
        self.store = {}

    def set(self, key: str, value: str, timestamp: int) -> None:
        self.store.setdefault(key, []).append((timestamp, value))

    def get(self, key: str, timestamp: int) -> str:
        items = self.store.get(key, [])
        left, right = 0, len(items)
        while left < right:
            mid = (left + right) // 2
            if items[mid][0] <= timestamp:
                left = mid + 1
            else:
                right = mid
        return items[left - 1][1] if left else ''`
},
{
  id: 'hm-112',
  title: 'Tuple with Same Product',
  companies: ['Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/tuple-with-same-product/',
  description: 'Count tuples (a, b, c, d) of distinct elements where a * b equals c * d.',
  language: 'python',
  solution: `class Solution:
    def tupleSameProduct(self, nums: List[int]) -> int:
        seen = {}
        result = 0
        for i in range(len(nums)):
            for j in range(i + 1, len(nums)):
                product = nums[i] * nums[j]
                result += 8 * seen.get(product, 0)
                seen[product] = seen.get(product, 0) + 1
        return result`
},
{
  id: 'hm-113',
  title: 'Count Nice Pairs in an Array',
  companies: ['Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/count-nice-pairs-in-an-array/',
  description: 'Count pairs where nums[i] + rev(nums[j]) equals nums[j] + rev(nums[i]).',
  language: 'python',
  solution: `class Solution:
    def countNicePairs(self, nums: List[int]) -> int:
        seen = {}
        pairs = 0
        for num in nums:
            key = num - int(str(num)[::-1])
            pairs += seen.get(key, 0)
            seen[key] = seen.get(key, 0) + 1
        return pairs % (10 ** 9 + 7)`
},
{
  id: 'hm-114',
  title: 'Binary Subarrays With Sum',
  companies: ['Amazon', 'Google'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/binary-subarrays-with-sum/',
  description: 'Count the non-empty subarrays of a binary array whose sum equals goal.',
  language: 'python',
  solution: `class Solution:
    def numSubarraysWithSum(self, nums: List[int], goal: int) -> int:
        seen = {0: 1}
        total = result = 0
        for num in nums:
            total += num
            result += seen.get(total - goal, 0)
            seen[total] = seen.get(total, 0) + 1
        return result`
},
{
  id: 'hm-115',
  title: 'Subarrays with K Different Integers',
  companies: ['Amazon', 'Google'],
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/subarrays-with-k-different-integers/',
  description: 'Count the subarrays that contain exactly k distinct integers.',
  language: 'python',
  solution: `class Solution:
    def subarraysWithKDistinct(self, nums: List[int], k: int) -> int:
        def at_most(limit):
            count = {}
            left = total = 0
            for right, num in enumerate(nums):
                count[num] = count.get(num, 0) + 1
                while len(count) > limit:
                    count[nums[left]] -= 1
                    if count[nums[left]] == 0:
                        del count[nums[left]]
                    left += 1
                total += right - left + 1
            return total
        return at_most(k) - at_most(k - 1)`
},
{
  id: 'hm-116',
  title: 'LFU Cache',
  companies: ['Amazon', 'Google', 'Microsoft'],
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/lfu-cache/',
  description: 'Design a Least Frequently Used cache with O(1) get and put.',
  language: 'python',
  solution: `class LFUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.values = {}
        self.freq = {}
        self.groups = {}
        self.min_freq = 0

    def _touch(self, key):
        f = self.freq[key]
        del self.groups[f][key]
        if not self.groups[f]:
            del self.groups[f]
            if self.min_freq == f:
                self.min_freq += 1
        self.freq[key] = f + 1
        self.groups.setdefault(f + 1, {})[key] = None

    def get(self, key: int) -> int:
        if key not in self.values:
            return -1
        self._touch(key)
        return self.values[key]

    def put(self, key: int, value: int) -> None:
        if self.capacity == 0:
            return
        if key in self.values:
            self.values[key] = value
            self._touch(key)
            return
        if len(self.values) == self.capacity:
            old = next(iter(self.groups[self.min_freq]))
            del self.groups[self.min_freq][old]
            del self.values[old]
            del self.freq[old]
        self.values[key] = value
        self.freq[key] = 1
        self.groups.setdefault(1, {})[key] = None
        self.min_freq = 1`
},
{
  id: 'hm-117',
  title: 'Set Mismatch',
  companies: ['Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/set-mismatch/',
  description: 'One number from 1 to n is duplicated and another is missing. Return both.',
  language: 'python',
  solution: `class Solution:
    def findErrorNums(self, nums: List[int]) -> List[int]:
        n = len(nums)
        unique = sum(set(nums))
        return [sum(nums) - unique, n * (n + 1) // 2 - unique]`
},
{
  id: 'hm-118',
  title: 'Check If N and Its Double Exist',
  companies: ['Google', 'Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/check-if-n-and-its-double-exist/',
  description: 'Return true if the array has two different indices where one value is double the other.',
  language: 'python',
  solution: `class Solution:
    def checkIfExist(self, arr: List[int]) -> bool:
        seen = set()
        for x in arr:
            if 2 * x in seen or (x % 2 == 0 and x // 2 in seen):
                return True
            seen.add(x)
        return False`
},
{
  id: 'hm-119',
  title: 'Find the Town Judge',
  companies: ['Amazon'],
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/find-the-town-judge/',
  description: 'Find the person who is trusted by everyone else and trusts nobody.',
  language: 'python',
  solution: `class Solution:
    def findJudge(self, n: int, trust: List[List[int]]) -> int:
        score = [0] * (n + 1)
        for a, b in trust:
            score[a] -= 1
            score[b] += 1
        for person in range(1, n + 1):
            if score[person] == n - 1:
                return person
        return -1`
},
{
  id: 'hm-120',
  title: 'Minimum Number of Steps to Make Two Strings Anagram',
  companies: ['Amazon'],
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/',
  description: 'Return the fewest character replacements needed to make t an anagram of s.',
  language: 'python',
  solution: `class Solution:
    def minSteps(self, s: str, t: str) -> int:
        from collections import Counter
        return sum((Counter(s) - Counter(t)).values())`
},
    ]
};
