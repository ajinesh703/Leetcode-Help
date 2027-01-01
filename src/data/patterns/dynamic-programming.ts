import type { Pattern } from '../../types';

export const dynamicProgrammingPattern: Pattern = {
    id: 'dynamic-programming',
    name: 'Dynamic Programming',
    icon: '📊',
    description: 'Break down problems into overlapping sub-problems and store their solutions to avoid redundant computation.',
    color: '#FF8C42',
    problems: [
      {
        id: 'dp-1',
        title: 'Climbing Stairs',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/climbing-stairs/',
        description: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps.',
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
        id: 'dp-2',
        title: 'House Robber',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/house-robber/',
        description: 'Given an integer array nums representing money at each house, return the maximum amount you can rob without robbing two adjacent houses.',
        language: 'python',
        solution: `class Solution:
    def rob(self, nums: List[int]) -> int:
        if not nums:
            return 0
        if len(nums) == 1:
            return nums[0]
        prev2, prev1 = 0, 0
        for num in nums:
            current = max(prev1, prev2 + num)
            prev2 = prev1
            prev1 = current
        return prev1`
      },
      {
        id: 'dp-3',
        title: 'Longest Increasing Subsequence',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-increasing-subsequence/',
        description: 'Given an integer array nums, return the length of the longest strictly increasing subsequence.',
        language: 'python',
        solution: `class Solution:
    def lengthOfLIS(self, nums: List[int]) -> int:
        from bisect import bisect_left
        tails = []
        for num in nums:
            pos = bisect_left(tails, num)
            if pos == len(tails):
                tails.append(num)
            else:
                tails[pos] = num
        return len(tails)`
      },
      {
        id: 'dp-4',
        title: 'Coin Change',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/coin-change/',
        description: 'Given an array of coins and an amount, return the fewest number of coins needed to make up that amount. Return -1 if not possible.',
        language: 'python',
        solution: `class Solution:
    def coinChange(self, coins: List[int], amount: int) -> int:
        dp = [float('inf')] * (amount + 1)
        dp[0] = 0
        for coin in coins:
            for x in range(coin, amount + 1):
                dp[x] = min(dp[x], dp[x - coin] + 1)
        return dp[amount] if dp[amount] != float('inf') else -1`
      },
      {
        id: 'dp-5',
        title: 'Unique Paths',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/unique-paths/',
        description: 'A robot is on an m x n grid at the top-left corner. It can only move right or down. Count the number of unique paths to reach the bottom-right corner.',
        language: 'python',
        solution: `class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        dp = [1] * n
        for i in range(1, m):
            for j in range(1, n):
                dp[j] += dp[j - 1]
        return dp[n - 1]`
      },
      {
        id: 'dp-6',
        title: 'Jump Game',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/jump-game/',
        description: 'Given an integer array nums where each element represents your max jump length at that position, return true if you can reach the last index.',
        language: 'python',
        solution: `class Solution:
    def canJump(self, nums: List[int]) -> bool:
        max_reach = 0
        for i, num in enumerate(nums):
            if i > max_reach:
                return False
            max_reach = max(max_reach, i + num)
        return True`
      },
      {
        id: 'dp-7',
        title: 'Longest Common Subsequence',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-common-subsequence/',
        description: 'Given two strings text1 and text2, return the length of their longest common subsequence. Return 0 if there is none.',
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
        id: 'dp-8',
        title: 'Word Break',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/word-break/',
        description: 'Given a string s and a dictionary wordDict, return true if s can be segmented into a space-separated sequence of dictionary words.',
        language: 'python',
        solution: `class Solution:
    def wordBreak(self, s: str, wordDict: List[str]) -> bool:
        word_set = set(wordDict)
        dp = [False] * (len(s) + 1)
        dp[0] = True
        for i in range(1, len(s) + 1):
            for j in range(i):
                if dp[j] and s[j:i] in word_set:
                    dp[i] = True
                    break
        return dp[len(s)]`
      },
      {
        id: 'dp-9',
        title: '0/1 Knapsack (Partition Equal Subset Sum)',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/partition-equal-subset-sum/',
        description: 'Given an integer array nums, return true if you can partition it into two subsets such that the sum of elements in both subsets is equal.',
        language: 'python',
        solution: `class Solution:
    def canPartition(self, nums: List[int]) -> bool:
        total = sum(nums)
        if total % 2 != 0:
            return False
        target = total // 2
        dp = {0}
        for num in nums:
            dp = {s + num for s in dp} | dp
        return target in dp`
      },
      {
        id: 'dp-10',
        title: 'Edit Distance',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/edit-distance/',
        description: 'Given two strings word1 and word2, return the minimum number of operations (insert, delete, replace) required to convert word1 to word2.',
        language: 'python',
        solution: `class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        m, n = len(word1), len(word2)
        dp = list(range(n + 1))
        for i in range(1, m + 1):
            prev = dp[0]
            dp[0] = i
            for j in range(1, n + 1):
                temp = dp[j]
                if word1[i - 1] == word2[j - 1]:
                    dp[j] = prev
                else:
                    dp[j] = 1 + min(prev, dp[j], dp[j - 1])
                prev = temp
        return dp[n]`
      },
      {
        id: 'dp-11',
        title: 'Maximum Product Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-product-subarray/',
        description: 'Given an integer array nums, find a subarray that has the largest product and return the product.',
        language: 'python',
        solution: `class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        res = max(nums)
        curMin, curMax = 1, 1
        for n in nums:
            if n == 0:
                curMin, curMax = 1, 1
                continue
            tmp = curMax * n
            curMax = max(n * curMax, n * curMin, n)
            curMin = min(tmp, n * curMin, n)
            res = max(res, curMax)
        return res`
      },
      {
        id: 'dp-12',
        title: 'Decode Ways',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/decode-ways/',
        description: 'Given a string s containing only digits, return the number of ways to decode it where A=1, B=2, ..., Z=26.',
        language: 'python',
        solution: `class Solution:
    def numDecodings(self, s: str) -> int:
        if not s or s[0] == '0':
            return 0
        n = len(s)
        dp = [0] * (n + 1)
        dp[0], dp[1] = 1, 1
        for i in range(2, n + 1):
            if s[i - 1] != '0':
                dp[i] += dp[i - 1]
            two_digit = int(s[i - 2:i])
            if 10 <= two_digit <= 26:
                dp[i] += dp[i - 2]
        return dp[n]`
      },
      {
        id: 'dp-13',
        title: 'Palindromic Substrings',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/palindromic-substrings/',
        description: 'Given a string s, return the number of palindromic substrings in it. A string is a palindrome when it reads the same backward as forward.',
        language: 'python',
        solution: `class Solution:
    def countSubstrings(self, s: str) -> int:
        count = 0
        for i in range(len(s)):
            for odd in [True, False]:
                l, r = i, i if odd else i + 1
                while l >= 0 and r < len(s) and s[l] == s[r]:
                    count += 1
                    l -= 1
                    r += 1
        return count`
      },
      {
        id: 'dp-14',
        title: 'Longest Palindromic Substring',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-palindromic-substring/',
        description: 'Given a string s, return the longest palindromic substring in s.',
        language: 'python',
        solution: `class Solution:
    def longestPalindrome(self, s: str) -> str:
        res, resLen = "", 0
        for i in range(len(s)):
            for l, r in [(i, i), (i, i + 1)]:
                while l >= 0 and r < len(s) and s[l] == s[r]:
                    if (r - l + 1) > resLen:
                        res = s[l:r + 1]
                        resLen = r - l + 1
                    l -= 1
                    r += 1
        return res`
      },
      {
        id: 'dp-15',
        title: 'Triangle Minimum Path Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/triangle/',
        description: 'Given a triangle array, return the minimum path sum from top to bottom. At each step you may move to an adjacent number in the row below.',
        language: 'python',
        solution: `class Solution:
    def minimumTotal(self, triangle: List[List[int]]) -> int:
        dp = triangle[-1][:]
        for row in range(len(triangle) - 2, -1, -1):
            for col in range(len(triangle[row])):
                dp[col] = triangle[row][col] + min(dp[col], dp[col + 1])
        return dp[0]`
      },
      {
        id: 'dp-16',
        title: 'Best Time to Buy and Sell Stock with Cooldown',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/',
        description: 'Given stock prices, find the maximum profit with a cooldown of 1 day after selling before you can buy again.',
        language: 'python',
        solution: `class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        hold, sold, rest = -prices[0], 0, 0
        for price in prices[1:]:
            prev_sold = sold
            sold = hold + price
            hold = max(hold, rest - price)
            rest = max(rest, prev_sold)
        return max(sold, rest)`
      },
      {
        id: 'dp-17',
        title: 'Minimum Cost Climbing Stairs',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/min-cost-climbing-stairs/',
        description: 'Given an array cost where cost[i] is the cost of the ith step, return the minimum cost to reach the top of the floor.',
        language: 'python',
        solution: `class Solution:
    def minCostClimbingStairs(self, cost: List[int]) -> int:
        for i in range(2, len(cost)):
            cost[i] += min(cost[i - 1], cost[i - 2])
        return min(cost[-1], cost[-2])`
      },
      {
        id: 'dp-18',
        title: 'Integer Break',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/integer-break/',
        description: 'Given an integer n, break it into the sum of k positive integers (k >= 2) and maximize the product of those integers.',
        language: 'python',
        solution: `class Solution:
    def integerBreak(self, n: int) -> int:
        dp = [0] * (n + 1)
        dp[1] = 1
        for i in range(2, n + 1):
            for j in range(1, i):
                dp[i] = max(dp[i], j * (i - j), j * dp[i - j])
        return dp[n]`
      },
      {
        id: 'dp-19',
        title: 'Burst Balloons',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/burst-balloons/',
        description: 'Given n balloons with values, burst them to maximize coins collected. Bursting balloon i gives nums[i-1]*nums[i]*nums[i+1] coins.',
        language: 'python',
        solution: `class Solution:
    def maxCoins(self, nums: List[int]) -> int:
        nums = [1] + nums + [1]
        n = len(nums)
        dp = [[0] * n for _ in range(n)]
        for length in range(2, n):
            for left in range(0, n - length):
                right = left + length
                for k in range(left + 1, right):
                    dp[left][right] = max(
                        dp[left][right],
                        nums[left] * nums[k] * nums[right] + dp[left][k] + dp[k][right]
                    )
        return dp[0][n - 1]`
      },
      {
        id: 'dp-20',
        title: 'Regular Expression Matching',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/regular-expression-matching/',
        description: 'Given an input string s and a pattern p, implement regular expression matching with support for . (any char) and * (zero or more of preceding).',
        language: 'python',
        solution: `class Solution:
    def isMatch(self, s: str, p: str) -> bool:
        m, n = len(s), len(p)
        dp = [[False] * (n + 1) for _ in range(m + 1)]
        dp[0][0] = True
        for j in range(1, n + 1):
            if p[j - 1] == '*':
                dp[0][j] = dp[0][j - 2]
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if p[j - 1] == '*':
                    dp[i][j] = dp[i][j - 2]
                    if p[j - 2] == '.' or p[j - 2] == s[i - 1]:
                        dp[i][j] |= dp[i - 1][j]
                elif p[j - 1] == '.' or p[j - 1] == s[i - 1]:
                    dp[i][j] = dp[i - 1][j - 1]
        return dp[m][n]`
      },
            {
        id: 'dp-21',
        title: 'House Robber II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/house-robber-ii/',
        description: 'Houses are arranged in a circle. Return the maximum money you can rob without robbing two adjacent houses.',
        language: 'python',
        solution: `# Asked by: Amazon, Microsoft, Google
class Solution:
    def rob(self, nums: List[int]) -> int:
        def line(arr):
            a = b = 0
            for x in arr:
                a, b = b, max(b, a + x)
            return b
        if len(nums) == 1:
            return nums[0]
        return max(line(nums[1:]), line(nums[:-1]))`
      },
            {
        id: 'dp-22',
        title: 'Maximum Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-subarray/',
        description: 'Given an integer array nums, return the largest sum of any non-empty subarray.',
        language: 'python',
        solution: `# Asked by: Amazon, Microsoft, Apple
class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        best = cur = nums[0]
        for x in nums[1:]:
            cur = max(x, cur + x)
            best = max(best, cur)
        return best`
      },
            {
        id: 'dp-23',
        title: 'Coin Change II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/coin-change-ii/',
        description: 'Return the number of combinations of coins that make up the amount.',
        language: 'python',
        solution: `# Asked by: Amazon, Google, Bloomberg
class Solution:
    def change(self, amount: int, coins: List[int]) -> int:
        dp = [1] + [0] * amount
        for coin in coins:
            for x in range(coin, amount + 1):
                dp[x] += dp[x - coin]
        return dp[amount]`
      },
            {
        id: 'dp-24',
        title: 'Target Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/target-sum/',
        description: 'Put + or - before each number and count the ways to reach target.',
        language: 'python',
        solution: `# Asked by: Meta, Amazon, Google
class Solution:
    def findTargetSumWays(self, nums: List[int], target: int) -> int:
        dp = {0: 1}
        for x in nums:
            nxt = {}
            for s, ways in dp.items():
                for t in (s + x, s - x):
                    nxt[t] = nxt.get(t, 0) + ways
            dp = nxt
        return dp.get(target, 0)`
      },
            {
        id: 'dp-25',
        title: 'Maximal Square',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximal-square/',
        description: 'In a binary matrix, return the area of the largest square containing only 1s.',
        language: 'python',
        solution: `# Asked by: Amazon, Google, Apple
class Solution:
    def maximalSquare(self, matrix: List[List[str]]) -> int:
        dp = [0] * (len(matrix[0]) + 1)
        side = 0
        for row in matrix:
            diag = 0
            for j, ch in enumerate(row, 1):
                up = dp[j]
                dp[j] = 1 + min(up, dp[j - 1], diag) if ch == '1' else 0
                diag = up
                side = max(side, dp[j])
        return side * side`
      },
            {
        id: 'dp-26',
        title: 'Minimum Path Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-path-sum/',
        description: 'Find the minimum sum path from top-left to bottom-right, moving only right or down.',
        language: 'python',
        solution: `# Asked by: Amazon, Google, Goldman Sachs
class Solution:
    def minPathSum(self, grid: List[List[int]]) -> int:
        dp = [float('inf')] * len(grid[0])
        dp[0] = 0
        for row in grid:
            for j, x in enumerate(row):
                dp[j] = x + (min(dp[j], dp[j - 1]) if j else dp[j])
        return dp[-1]`
      },
            {
        id: 'dp-27',
        title: 'Longest Palindromic Subsequence',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-palindromic-subsequence/',
        description: 'Return the length of the longest palindromic subsequence in s.',
        language: 'python',
        solution: `# Asked by: Amazon, Microsoft, LinkedIn
class Solution:
    def longestPalindromeSubseq(self, s: str) -> int:
        n = len(s)
        dp = [0] * n
        for i in range(n - 1, -1, -1):
            dp[i] = 1
            diag = 0
            for j in range(i + 1, n):
                old = dp[j]
                dp[j] = diag + 2 if s[i] == s[j] else max(old, dp[j - 1])
                diag = old
        return dp[-1]`
      },
            {
        id: 'dp-28',
        title: 'Perfect Squares',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/perfect-squares/',
        description: 'Return the fewest perfect squares that sum to n.',
        language: 'python',
        solution: `# Asked by: Google, Amazon, Microsoft
class Solution:
    def numSquares(self, n: int) -> int:
        dp = [0] + [n] * n
        for i in range(1, n + 1):
            j = 1
            while j * j <= i:
                dp[i] = min(dp[i], dp[i - j * j] + 1)
                j += 1
        return dp[n]`
      },
            {
        id: 'dp-29',
        title: 'Interleaving String',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/interleaving-string/',
        description: 'Return true if s3 is formed by interleaving s1 and s2.',
        language: 'python',
        solution: `# Asked by: Amazon, Google, Microsoft
class Solution:
    def isInterleave(self, s1: str, s2: str, s3: str) -> bool:
        m, n = len(s1), len(s2)
        if m + n != len(s3):
            return False
        dp = [False] * (n + 1)
        for i in range(m + 1):
            for j in range(n + 1):
                if i == 0 and j == 0:
                    dp[j] = True
                    continue
                top = i > 0 and dp[j] and s1[i - 1] == s3[i + j - 1]
                left = j > 0 and dp[j - 1] and s2[j - 1] == s3[i + j - 1]
                dp[j] = top or left
        return dp[n]`
      },
            {
        id: 'dp-30',
        title: 'Distinct Subsequences',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/distinct-subsequences/',
        description: 'Return the number of distinct subsequences of s that equal t.',
        language: 'python',
        solution: `# Asked by: Google, Amazon, Uber
class Solution:
    def numDistinct(self, s: str, t: str) -> int:
        dp = [1] + [0] * len(t)
        for ch in s:
            for j in range(len(t), 0, -1):
                if ch == t[j - 1]:
                    dp[j] += dp[j - 1]
        return dp[-1]`
      },
            {
        id: 'dp-31',
        title: 'N-th Tribonacci Number',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/n-th-tribonacci-number/',
        description: 'Return the nth Tribonacci number.',
        language: 'python',
        solution: `# Asked by: Amazon, Google
class Solution:
    def tribonacci(self, n: int) -> int:
        a, b, c = 0, 1, 1
        for _ in range(n):
            a, b, c = b, c, a + b + c
        return a`
      },
            {
        id: 'dp-32',
        title: "Pascal's Triangle",
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/pascals-triangle/',
        description: 'Return the first numRows rows of the Pascal triangle.',
        language: 'python',
        solution: `# Asked by: Amazon, Apple, Google
class Solution:
    def generate(self, numRows: int) -> List[List[int]]:
        res = [[1]]
        for _ in range(numRows - 1):
            row = res[-1]
            res.append([1] + [a + b for a, b in zip(row, row[1:])] + [1])
        return res`
      },
            {
        id: 'dp-33',
        title: 'Counting Bits',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/counting-bits/',
        description: 'For every number from 0 to n, count the 1 bits in its binary form.',
        language: 'python',
        solution: `# Asked by: Amazon, Microsoft
class Solution:
    def countBits(self, n: int) -> List[int]:
        dp = [0] * (n + 1)
        for i in range(1, n + 1):
            dp[i] = dp[i >> 1] + (i & 1)
        return dp`
      },
            {
        id: 'dp-34',
        title: 'Is Subsequence',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/is-subsequence/',
        description: 'Return true if s is a subsequence of t.',
        language: 'python',
        solution: `# Asked by: Amazon, Google, Meta
class Solution:
    def isSubsequence(self, s: str, t: str) -> bool:
        i = 0
        for ch in t:
            if i < len(s) and s[i] == ch:
                i += 1
        return i == len(s)`
      },
            {
        id: 'dp-35',
        title: 'Unique Paths II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/unique-paths-ii/',
        description: 'Count paths from top-left to bottom-right in a grid with obstacles, moving only right or down.',
        language: 'python',
        solution: `# Asked by: Amazon, Google, Bloomberg
class Solution:
    def uniquePathsWithObstacles(self, grid: List[List[int]]) -> int:
        dp = [0] * len(grid[0])
        dp[0] = 1
        for row in grid:
            for j, cell in enumerate(row):
                if cell == 1:
                    dp[j] = 0
                elif j > 0:
                    dp[j] += dp[j - 1]
        return dp[-1]`
      },
            {
        id: 'dp-36',
        title: 'Combination Sum IV',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/combination-sum-iv/',
        description: 'Count the ordered combinations of nums that add up to target.',
        language: 'python',
        solution: `# Asked by: Google, Amazon, Meta
class Solution:
    def combinationSum4(self, nums: List[int], target: int) -> int:
        dp = [1] + [0] * target
        for t in range(1, target + 1):
            for x in nums:
                if x <= t:
                    dp[t] += dp[t - x]
        return dp[target]`
      },
            {
        id: 'dp-37',
        title: 'Ones and Zeroes',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/ones-and-zeroes/',
        description: 'Find the largest subset of binary strings using at most m zeros and n ones.',
        language: 'python',
        solution: `# Asked by: Google, Amazon
class Solution:
    def findMaxForm(self, strs: List[str], m: int, n: int) -> int:
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        for s in strs:
            z, o = s.count('0'), s.count('1')
            for i in range(m, z - 1, -1):
                for j in range(n, o - 1, -1):
                    dp[i][j] = max(dp[i][j], dp[i - z][j - o] + 1)
        return dp[m][n]`
      },
            {
        id: 'dp-38',
        title: 'Longest String Chain',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-string-chain/',
        description: 'Find the longest chain of words where each word adds one letter to the previous word.',
        language: 'python',
        solution: `# Asked by: Google, Amazon, Microsoft
class Solution:
    def longestStrChain(self, words: List[str]) -> int:
        dp = {}
        for w in sorted(words, key=len):
            dp[w] = max(dp.get(w[:i] + w[i + 1:], 0) + 1 for i in range(len(w)))
        return max(dp.values())`
      },
            {
        id: 'dp-39',
        title: 'Delete and Earn',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/delete-and-earn/',
        description: 'Earn points by taking a number, which deletes all values one less and one more.',
        language: 'python',
        solution: `# Asked by: Amazon, Google
class Solution:
    def deleteAndEarn(self, nums: List[int]) -> int:
        points = [0] * (max(nums) + 1)
        for x in nums:
            points[x] += x
        a = b = 0
        for p in points:
            a, b = b, max(b, a + p)
        return b`
      },
            {
        id: 'dp-40',
        title: 'Minimum Falling Path Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-falling-path-sum/',
        description: 'Find the minimum sum of a falling path through a square matrix.',
        language: 'python',
        solution: `# Asked by: Google, Amazon
class Solution:
    def minFallingPathSum(self, matrix: List[List[int]]) -> int:
        dp = matrix[0][:]
        for row in matrix[1:]:
            dp = [x + min(dp[max(0, j - 1):j + 2]) for j, x in enumerate(row)]
        return min(dp)`
      },
            {
        id: 'dp-41',
        title: 'Number of Longest Increasing Subsequence',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-longest-increasing-subsequence/',
        description: 'Return how many longest strictly increasing subsequences exist.',
        language: 'python',
        solution: `# Asked by: Meta, Amazon
class Solution:
    def findNumberOfLIS(self, nums: List[int]) -> int:
        n = len(nums)
        length, count = [1] * n, [1] * n
        for i in range(n):
            for j in range(i):
                if nums[j] < nums[i]:
                    if length[j] + 1 > length[i]:
                        length[i], count[i] = length[j] + 1, count[j]
                    elif length[j] + 1 == length[i]:
                        count[i] += count[j]
        best = max(length)
        return sum(c for l, c in zip(length, count) if l == best)`
      },
            {
        id: 'dp-42',
        title: 'Wiggle Subsequence',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/wiggle-subsequence/',
        description: 'Return the length of the longest subsequence whose differences alternate in sign.',
        language: 'python',
        solution: `# Asked by: Amazon, Google
class Solution:
    def wiggleMaxLength(self, nums: List[int]) -> int:
        up = down = 1
        for a, b in zip(nums, nums[1:]):
            if b > a:
                up = down + 1
            elif b < a:
                down = up + 1
        return max(up, down)`
      },
            {
        id: 'dp-43',
        title: 'Best Time to Buy and Sell Stock with Transaction Fee',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/',
        description: 'Find the maximum profit from unlimited trades when each trade has a fee.',
        language: 'python',
        solution: `# Asked by: Amazon, Bloomberg
class Solution:
    def maxProfit(self, prices: List[int], fee: int) -> int:
        cash, hold = 0, -prices[0]
        for p in prices[1:]:
            cash = max(cash, hold + p - fee)
            hold = max(hold, cash - p)
        return cash`
      },
            {
        id: 'dp-44',
        title: 'Longest Valid Parentheses',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/longest-valid-parentheses/',
        description: 'Return the length of the longest valid parentheses substring.',
        language: 'python',
        solution: `# Asked by: Amazon, Google, Microsoft
class Solution:
    def longestValidParentheses(self, s: str) -> int:
        stack = [-1]
        best = 0
        for i, ch in enumerate(s):
            if ch == '(':
                stack.append(i)
            else:
                stack.pop()
                if not stack:
                    stack.append(i)
                else:
                    best = max(best, i - stack[-1])
        return best`
      },
            {
        id: 'dp-45',
        title: 'Russian Doll Envelopes',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/russian-doll-envelopes/',
        description: 'Find the maximum number of envelopes that can be nested inside one another.',
        language: 'python',
        solution: `# Asked by: Google, Amazon, Microsoft
class Solution:
    def maxEnvelopes(self, envelopes: List[List[int]]) -> int:
        from bisect import bisect_left
        tails = []
        for _, h in sorted(envelopes, key=lambda e: (e[0], -e[1])):
            i = bisect_left(tails, h)
            if i == len(tails):
                tails.append(h)
            else:
                tails[i] = h
        return len(tails)`
      },
            {
        id: 'dp-46',
        title: 'Longest Arithmetic Subsequence',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-arithmetic-subsequence/',
        description: 'Return the length of the longest arithmetic subsequence in nums.',
        language: 'python',
        solution: `# Asked by: Google, Amazon
class Solution:
    def longestArithSeqLength(self, nums: List[int]) -> int:
        dp = [{} for _ in nums]
        for i in range(len(nums)):
            for j in range(i):
                d = nums[i] - nums[j]
                dp[i][d] = dp[j].get(d, 1) + 1
        return max(max(x.values()) for x in dp[1:])`
      },
            {
        id: 'dp-47',
        title: 'Maximum Length of Repeated Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-length-of-repeated-subarray/',
        description: 'Return the length of the longest subarray that appears in both arrays.',
        language: 'python',
        solution: `# Asked by: Amazon, Google
class Solution:
    def findLength(self, nums1: List[int], nums2: List[int]) -> int:
        dp = [0] * (len(nums2) + 1)
        best = 0
        for x in nums1:
            for j in range(len(nums2), 0, -1):
                dp[j] = dp[j - 1] + 1 if x == nums2[j - 1] else 0
                best = max(best, dp[j])
        return best`
      },
            {
        id: 'dp-48',
        title: 'Uncrossed Lines',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/uncrossed-lines/',
        description: 'Return the maximum number of non-crossing lines connecting equal numbers in two arrays.',
        language: 'python',
        solution: `# Asked by: Amazon, Uber
class Solution:
    def maxUncrossedLines(self, nums1: List[int], nums2: List[int]) -> int:
        dp = [0] * (len(nums2) + 1)
        for x in nums1:
            diag = 0
            for j, y in enumerate(nums2, 1):
                up = dp[j]
                dp[j] = diag + 1 if x == y else max(up, dp[j - 1])
                diag = up
        return dp[-1]`
      },
            {
        id: 'dp-49',
        title: 'Delete Operation for Two Strings',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/delete-operation-for-two-strings/',
        description: 'Return the minimum deletions needed to make two strings equal.',
        language: 'python',
        solution: `# Asked by: Google, Amazon
class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        dp = [0] * (len(word2) + 1)
        for a in word1:
            diag = 0
            for j, b in enumerate(word2, 1):
                up = dp[j]
                dp[j] = diag + 1 if a == b else max(up, dp[j - 1])
                diag = up
        return len(word1) + len(word2) - 2 * dp[-1]`
      },
            {
        id: 'dp-50',
        title: 'Minimum ASCII Delete Sum for Two Strings',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/',
        description: 'Return the lowest ASCII sum of deleted characters needed to make two strings equal.',
        language: 'python',
        solution: `# Asked by: Google, Microsoft
class Solution:
    def minimumDeleteSum(self, s1: str, s2: str) -> int:
        dp = [0] * (len(s2) + 1)
        for a in s1:
            diag = 0
            for j, b in enumerate(s2, 1):
                up = dp[j]
                dp[j] = diag + ord(a) if a == b else max(up, dp[j - 1])
                diag = up
        return sum(map(ord, s1 + s2)) - 2 * dp[-1]`
      },
    ]
};
