import type { Pattern } from '../../types';

export const monotonicStackPattern: Pattern = {
    id: 'monotonic-stack',
    name: 'Monotonic Stack',
    icon: '📚',
    description: 'Use a stack that maintains elements in increasing or decreasing order to solve next greater/smaller element problems.',
    color: '#45B7D1',
    problems: [
      {
        id: 'ms-1',
        title: 'Daily Temperatures',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/daily-temperatures/',
        description: 'Given an array of integers temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature.',
        language: 'python',
        solution: `class Solution:
    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:
        n = len(temperatures)
        answer = [0] * n
        stack = []
        for i in range(n):
            while stack and temperatures[i] > temperatures[stack[-1]]:
                prev = stack.pop()
                answer[prev] = i - prev
            stack.append(i)
        return answer`
      },
      {
        id: 'ms-2',
        title: 'Next Greater Element I',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/next-greater-element-i/',
        description: 'Find the next greater element for each element of nums1 in nums2.',
        language: 'python',
        solution: `class Solution:
    def nextGreaterElement(self, nums1: List[int], nums2: List[int]) -> List[int]:
        stack = []
        next_greater = {}
        for num in nums2:
            while stack and stack[-1] < num:
                next_greater[stack.pop()] = num
            stack.append(num)
        return [next_greater.get(num, -1) for num in nums1]`
      },
      {
        id: 'ms-3',
        title: 'Largest Rectangle in Histogram',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
        description: 'Given an array of integers heights representing the histogram bar heights, find the area of the largest rectangle in the histogram.',
        language: 'python',
        solution: `class Solution:
    def largestRectangleArea(self, heights: List[int]) -> int:
        stack = [-1]
        max_area = 0
        for i in range(len(heights)):
            while stack[-1] != -1 and heights[stack[-1]] >= heights[i]:
                h = heights[stack.pop()]
                w = i - stack[-1] - 1
                max_area = max(max_area, h * w)
            stack.append(i)
        while stack[-1] != -1:
            h = heights[stack.pop()]
            w = len(heights) - stack[-1] - 1
            max_area = max(max_area, h * w)
        return max_area`
      },
      {
        id: 'ms-4',
        title: 'Next Greater Element II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/next-greater-element-ii/',
        description: 'Given a circular integer array nums, return the next greater number for every element in nums.',
        language: 'python',
        solution: `class Solution:
    def nextGreaterElements(self, nums: List[int]) -> List[int]:
        n = len(nums)
        result = [-1] * n
        stack = []
        for i in range(2 * n):
            while stack and nums[stack[-1]] < nums[i % n]:
                result[stack.pop()] = nums[i % n]
            if i < n:
                stack.append(i)
        return result`
      },
      {
        id: 'ms-5',
        title: 'Trapping Rain Water',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/trapping-rain-water/',
        description: 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
        language: 'python',
        solution: `class Solution:
    def trap(self, height: List[int]) -> int:
        stack = []
        water = 0
        for i in range(len(height)):
            while stack and height[i] > height[stack[-1]]:
                top = stack.pop()
                if not stack:
                    break
                distance = i - stack[-1] - 1
                bounded_height = min(height[i], height[stack[-1]]) - height[top]
                water += distance * bounded_height
            stack.append(i)
        return water`
      },
      {
        id: 'ms-6',
        title: 'Sum of Subarray Minimums',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/sum-of-subarray-minimums/',
        description: 'Given an array of integers arr, find the sum of min(b) for every subarray b of arr.',
        language: 'python',
        solution: `class Solution:
    def sumSubarrayMins(self, arr: List[int]) -> int:
        MOD = 10**9 + 7
        stack = []
        result = 0
        for i in range(len(arr) + 1):
            while stack and (i == len(arr) or arr[stack[-1]] >= arr[i]):
                mid = stack.pop()
                left = stack[-1] if stack else -1
                right = i
                count = (mid - left) * (right - mid)
                result += arr[mid] * count
            stack.append(i)
        return result % MOD`
      },
      {
        id: 'ms-7',
        title: 'Remove K Digits',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/remove-k-digits/',
        description: 'Given string num representing a non-negative integer and an integer k, return the smallest possible integer after removing k digits from num.',
        language: 'python',
        solution: `class Solution:
    def removeKdigits(self, num: str, k: int) -> str:
        stack = []
        for digit in num:
            while k and stack and stack[-1] > digit:
                stack.pop()
                k -= 1
            stack.append(digit)
        if k:
            stack = stack[:-k]
        return ''.join(stack).lstrip('0') or '0'`
      },
      {
        id: 'ms-8',
        title: 'Validate Stack Sequences',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/validate-stack-sequences/',
        description: 'Given two integer arrays pushed and popped, return true if this could have been the result of a sequence of push and pop operations on an initially empty stack.',
        language: 'python',
        solution: `class Solution:
    def validateStackSequences(self, pushed: List[int], popped: List[int]) -> bool:
        stack = []
        j = 0
        for val in pushed:
            stack.append(val)
            while stack and stack[-1] == popped[j]:
                stack.pop()
                j += 1
        return not stack`
      },
      {
        id: 'ms-9',
        title: '132 Pattern',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/132-pattern/',
        description: 'Given an array of n integers nums, return true if there is a 132 pattern in nums — indices i < j < k such that nums[i] < nums[k] < nums[j].',
        language: 'python',
        solution: `class Solution:
    def find132pattern(self, nums: List[int]) -> bool:
        stack = []
        third = float('-inf')
        for i in range(len(nums) - 1, -1, -1):
            if nums[i] < third:
                return True
            while stack and stack[-1] < nums[i]:
                third = stack.pop()
            stack.append(nums[i])
        return False`
      },
      {
        id: 'ms-10',
        title: 'Online Stock Span',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/online-stock-span/',
        description: "Design a class that collects daily price quotes for a stock and returns the span of that stock's price for the current day.",
        language: 'python',
        solution: `class StockSpanner:
    def __init__(self):
        self.stack = []

    def next(self, price: int) -> int:
        span = 1
        while self.stack and self.stack[-1][0] <= price:
            span += self.stack.pop()[1]
        self.stack.append((price, span))
        return span`
      },
      {
        id: 'ms-11',
        title: 'Car Fleet',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/car-fleet/',
        description: 'N cars are going to the same destination. Given arrays position and speed, return the number of car fleets that will arrive at the destination.',
        language: 'python',
        solution: `class Solution:
    def carFleet(self, target: int, position: List[int], speed: List[int]) -> int:
        pairs = sorted(zip(position, speed), reverse=True)
        stack = []
        for pos, spd in pairs:
            time = (target - pos) / spd
            if not stack or time > stack[-1]:
                stack.append(time)
        return len(stack)`
      },
      {
        id: 'ms-12',
        title: 'Asteroid Collision',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/asteroid-collision/',
        description: 'Given an array asteroids of integers representing asteroids in a row, find out the state after all collisions. Positive = moving right, Negative = moving left. Same direction never collide.',
        language: 'python',
        solution: `class Solution:
    def asteroidCollision(self, asteroids: List[int]) -> List[int]:
        stack = []
        for a in asteroids:
            alive = True
            while alive and a < 0 and stack and stack[-1] > 0:
                if stack[-1] < -a:
                    stack.pop()
                elif stack[-1] == -a:
                    stack.pop()
                    alive = False
                else:
                    alive = False
            if alive:
                stack.append(a)
        return stack`
      },
      {
        id: 'ms-13',
        title: 'Maximum Width Ramp',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-width-ramp/',
        description: 'Given an integer array nums, a ramp is a pair (i, j) where i < j and nums[i] <= nums[j]. Return the maximum width j - i of such a ramp.',
        language: 'python',
        solution: `class Solution:
    def maxWidthRamp(self, nums: List[int]) -> int:
        n = len(nums)
        stack = []
        for i in range(n):
            if not stack or nums[stack[-1]] > nums[i]:
                stack.append(i)
        result = 0
        for j in range(n - 1, -1, -1):
            while stack and nums[stack[-1]] <= nums[j]:
                result = max(result, j - stack.pop())
        return result`
      },
      {
        id: 'ms-14',
        title: 'Minimum Number of Visible People to Stand in Queue',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-visible-people-in-a-queue/',
        description: 'There are n people standing in a queue. Return an array answer where answer[i] is the number of people the ith person can see to their right in the queue.',
        language: 'python',
        solution: `class Solution:
    def canSeePersonsCount(self, heights: List[int]) -> List[int]:
        n = len(heights)
        result = [0] * n
        stack = []
        for i in range(n - 1, -1, -1):
            count = 0
            while stack and stack[-1] < heights[i]:
                stack.pop()
                count += 1
            if stack:
                count += 1
            result[i] = count
            stack.append(heights[i])
        return result`
      },
      {
        id: 'ms-15',
        title: 'Maximum Score of a Good Subarray',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-score-of-a-good-subarray/',
        description: 'Given an array nums and index k, find the maximum score of a good subarray where score = min(nums[i],...,nums[j]) * (j - i + 1) and i <= k <= j.',
        language: 'python',
        solution: `class Solution:
    def maximumScore(self, nums: List[int], k: int) -> int:
        n = len(nums)
        stack = []
        result = 0
        for i in range(n + 1):
            while stack and (i == n or nums[stack[-1]] >= nums[i]):
                mid = stack.pop()
                left = stack[-1] if stack else -1
                right = i
                if left < k < right:
                    result = max(result, nums[mid] * (right - left - 1))
            stack.append(i)
        return result`
      },
      {
        id: 'ms-16',
        title: 'Maximal Rectangle',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximal-rectangle/',
        description: 'Given a rows x cols binary matrix filled with 0s and 1s, find the largest rectangle containing only 1s and return its area.',
        language: 'python',
        solution: `class Solution:
    def maximalRectangle(self, matrix: List[List[str]]) -> int:
        if not matrix:
            return 0
        n = len(matrix[0])
        heights = [0] * n
        max_area = 0

        def largestInHistogram(heights):
            stack = [-1]
            max_a = 0
            for i in range(len(heights)):
                while stack[-1] != -1 and heights[stack[-1]] >= heights[i]:
                    h = heights[stack.pop()]
                    w = i - stack[-1] - 1
                    max_a = max(max_a, h * w)
                stack.append(i)
            while stack[-1] != -1:
                h = heights[stack.pop()]
                w = len(heights) - stack[-1] - 1
                max_a = max(max_a, h * w)
            return max_a

        for row in matrix:
            for j in range(n):
                heights[j] = heights[j] + 1 if row[j] == '1' else 0
            max_area = max(max_area, largestInHistogram(heights))
        return max_area`
      },
      {
        id: 'ms-17',
        title: 'Previous Smaller Element',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-atoms/',
        description: 'For each element in the array, find the nearest smaller element to its left. Return -1 if no such element exists.',
        language: 'python',
        solution: `class Solution:
    def previousSmallerElement(self, nums: List[int]) -> List[int]:
        stack = []
        result = []
        for num in nums:
            while stack and stack[-1] >= num:
                stack.pop()
            result.append(stack[-1] if stack else -1)
            stack.append(num)
        return result`
      },
      {
        id: 'ms-18',
        title: 'Final Prices With a Special Discount in a Shop',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/',
        description: 'Given an array prices, for each item find the first item to the right with a price <= current price and subtract it as a discount. Return the final prices.',
        language: 'python',
        solution: `class Solution:
    def finalPrices(self, prices: List[int]) -> List[int]:
        stack = []
        result = prices[:]
        for i in range(len(prices)):
            while stack and prices[stack[-1]] >= prices[i]:
                result[stack.pop()] -= prices[i]
            stack.append(i)
        return result`
      },
      {
        id: 'ms-19',
        title: 'Longest Well-Performing Interval',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-well-performing-interval/',
        description: 'A day is a tiring day if hours worked > 8. A well-performing interval has more tiring days than non-tiring. Return the length of the longest such interval.',
        language: 'python',
        solution: `class Solution:
    def longestWPI(self, hours: List[int]) -> int:
        score = 0
        seen = {}
        result = 0
        for i, h in enumerate(hours):
            score += 1 if h > 8 else -1
            if score > 0:
                result = i + 1
            else:
                if score - 1 in seen:
                    result = max(result, i - seen[score - 1])
            if score not in seen:
                seen[score] = i
        return result`
      },
      {
        id: 'ms-20',
        title: 'Steps to Make Array Non-decreasing',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/steps-to-make-array-non-decreasing/',
        description: 'In one step, remove all elements nums[i] where nums[i-1] > nums[i]. Return the number of steps to make the array non-decreasing.',
        language: 'python',
        solution: `class Solution:
    def totalSteps(self, nums: List[int]) -> int:
        stack = []
        result = 0
        for num in nums:
            steps = 0
            while stack and stack[-1][0] <= num:
                steps = max(steps, stack.pop()[1])
            if stack:
                steps += 1
            else:
                steps = 0
            result = max(result, steps)
            stack.append((num, steps))
        return result`
      },
      {
        id: 'ms-21',
        title: 'Sum of Subarray Ranges',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/sum-of-subarray-ranges/',
        description: 'The range of a subarray is the difference between the largest and smallest element. Return the sum of all subarray ranges of nums.',
        language: 'python',
        solution: `class Solution:
    def subArrayRanges(self, nums: List[int]) -> int:
        n = len(nums)
        result = 0
        for i in range(n):
            min_val = max_val = nums[i]
            for j in range(i, n):
                min_val = min(min_val, nums[j])
                max_val = max(max_val, nums[j])
                result += max_val - min_val
        return result`
      },
      {
        id: 'ms-22',
        title: 'Maximum Subarray Min-Product',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-subarray-min-product/',
        description: 'The min-product of an array is equal to the minimum value multiplied by the array\'s sum. Return the maximum min-product of any non-empty subarray of nums modulo 1e9+7.',
        language: 'python',
        solution: `class Solution:
    def maxSumMinProduct(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        n = len(nums)
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + nums[i]
        
        stack = []
        result = 0
        for i in range(n + 1):
            while stack and (i == n or nums[stack[-1]] >= nums[i]):
                mid = stack.pop()
                left = stack[-1] if stack else -1
                total = prefix[i] - prefix[left + 1]
                result = max(result, nums[mid] * total)
            stack.append(i)
        return result % MOD`
      },
      {
        id: 'ms-23',
        title: 'Buildings With an Ocean View',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/buildings-with-an-ocean-view/',
        description: 'There are n buildings in a line. Ocean is to the right. A building has an ocean view if all buildings to its right are smaller. Return indices of buildings with ocean view in increasing order.',
        language: 'python',
        solution: `class Solution:
    def findBuildings(self, heights: List[int]) -> List[int]:
        stack = []
        for i in range(len(heights)):
            while stack and heights[stack[-1]] <= heights[i]:
                stack.pop()
            stack.append(i)
        return stack`
      },
      {
        id: 'ms-24',
        title: 'Maximum Number of Visible Points',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-visible-points/',
        description: 'Given points on a 2D plane and a location, return the maximum number of points visible from the location within a given angle of view.',
        language: 'python',
        solution: `class Solution:
    def visiblePoints(self, points: List[List[int]], angle: int, location: List[int]) -> int:
        import math
        angles = []
        bonus = 0
        for x, y in points:
            dx, dy = x - location[0], y - location[1]
            if dx == 0 and dy == 0:
                bonus += 1
                continue
            angles.append(math.degrees(math.atan2(dy, dx)))
        angles.sort()
        angles += [a + 360 for a in angles]
        max_visible = 0
        left = 0
        for right in range(len(angles)):
            while angles[right] - angles[left] > angle:
                left += 1
            max_visible = max(max_visible, right - left + 1)
        return max_visible + bonus`
      },
      {
        id: 'ms-25',
        title: 'Decode String',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/decode-string/',
        description: 'Given an encoded string like 3[a2[c]], return its decoded version. The encoding rule is k[encoded_string] meaning the encoded_string is repeated exactly k times.',
        language: 'python',
        solution: `class Solution:
    def decodeString(self, s: str) -> str:
        stack = []
        curr_str = ""
        curr_num = 0
        for ch in s:
            if ch.isdigit():
                curr_num = curr_num * 10 + int(ch)
            elif ch == '[':
                stack.append((curr_str, curr_num))
                curr_str = ""
                curr_num = 0
            elif ch == ']':
                prev_str, num = stack.pop()
                curr_str = prev_str + num * curr_str
            else:
                curr_str += ch
        return curr_str`
      },
      {
        id: 'ms-26',
        title: 'Minimum Cost Tree From Leaf Values',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-tree-from-leaf-values/',
        description: 'Given an array arr of positive integers, find the minimum possible sum of all non-leaf node values when building a binary tree where arr represents the leaves left to right.',
        language: 'python',
        solution: `class Solution:
    def mctFromLeafValues(self, arr: List[int]) -> int:
        stack = [float('inf')]
        result = 0
        for num in arr:
            while stack[-1] <= num:
                mid = stack.pop()
                result += mid * min(stack[-1], num)
            stack.append(num)
        while len(stack) > 2:
            result += stack.pop() * stack[-1]
        return result`
      },
      {
        id: 'ms-27',
        title: 'Remove Duplicate Letters',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/remove-duplicate-letters/',
        description: 'Given a string s, remove duplicate letters so that every letter appears once and only once. You must make sure your result is the smallest in lexicographical order among all possible results.',
        language: 'python',
        solution: `class Solution:
    def removeDuplicateLetters(self, s: str) -> str:
        count = {}
        for ch in s:
            count[ch] = count.get(ch, 0) + 1
        stack = []
        seen = set()
        for ch in s:
            count[ch] -= 1
            if ch in seen:
                continue
            while stack and stack[-1] > ch and count[stack[-1]] > 0:
                seen.remove(stack.pop())
            stack.append(ch)
            seen.add(ch)
        return ''.join(stack)`
      },
      {
        id: 'ms-28',
        title: 'Largest Rectangle in Histogram II',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
        description: 'Given an array of integers heights representing histogram bar heights where width of each bar is 1, return the area of the largest rectangle using left and right boundary tracking.',
        language: 'python',
        solution: `class Solution:
    def largestRectangleArea(self, heights: List[int]) -> int:
        n = len(heights)
        left = [0] * n
        right = [n] * n
        stack = []
        for i in range(n):
            while stack and heights[stack[-1]] >= heights[i]:
                stack.pop()
            left[i] = stack[-1] + 1 if stack else 0
            stack.append(i)
        stack = []
        for i in range(n - 1, -1, -1):
            while stack and heights[stack[-1]] >= heights[i]:
                stack.pop()
            right[i] = stack[-1] if stack else n
            stack.append(i)
        return max(heights[i] * (right[i] - left[i]) for i in range(n))`
      },
      {
        id: 'ms-29',
        title: 'Shortest Unsorted Continuous Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/shortest-unsorted-continuous-subarray/',
        description: 'Given an integer array nums, find the shortest subarray that if sorted, makes the whole array sorted. Return the length of that subarray.',
        language: 'python',
        solution: `class Solution:
    def findUnsortedSubarray(self, nums: List[int]) -> int:
        n = len(nums)
        left, right = -1, -2
        stack = []
        for i in range(n):
            while stack and nums[stack[-1]] > nums[i]:
                left = min(left if left != -1 else i, stack.pop())
            stack.append(i)
        stack = []
        for i in range(n - 1, -1, -1):
            while stack and nums[stack[-1]] < nums[i]:
                right = max(right, stack.pop())
            stack.append(i)
        return right - left + 1`
      },
      {
        id: 'ms-30',
        title: 'Score of Parentheses',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/score-of-parentheses/',
        description: 'Given a balanced parentheses string s, compute the score based on rules: () has score 1, AB has score A+B, (A) has score 2*A.',
        language: 'python',
        solution: `class Solution:
    def scoreOfParentheses(self, s: str) -> int:
        stack = [0]
        for ch in s:
            if ch == '(':
                stack.append(0)
            else:
                top = stack.pop()
                stack[-1] += max(2 * top, 1)
        return stack[0]`
      },
      {
        id: 'ms-31',
        title: 'Minimum Stack',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/min-stack/',
        description: 'Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.',
        language: 'python',
        solution: `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []

    def push(self, val: int) -> None:
        self.stack.append(val)
        min_val = min(val, self.min_stack[-1] if self.min_stack else val)
        self.min_stack.append(min_val)

    def pop(self) -> None:
        self.stack.pop()
        self.min_stack.pop()

    def top(self) -> int:
        return self.stack[-1]

    def getMin(self) -> int:
        return self.min_stack[-1]`
      },
      {
        id: 'ms-32',
        title: 'Largest Rectangle in Matrix of 1s',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximal-rectangle/',
        description: 'Given a binary matrix, for each row build a histogram of consecutive 1s and apply the largest rectangle in histogram algorithm to find the maximum area.',
        language: 'python',
        solution: `class Solution:
    def maximalRectangle(self, matrix: List[List[str]]) -> int:
        if not matrix or not matrix[0]:
            return 0
        cols = len(matrix[0])
        heights = [0] * (cols + 1)
        max_area = 0
        for row in matrix:
            for j in range(cols):
                heights[j] = heights[j] + 1 if row[j] == '1' else 0
            stack = [-1]
            for i in range(cols + 1):
                while stack[-1] != -1 and heights[stack[-1]] >= heights[i]:
                    h = heights[stack.pop()]
                    w = i - stack[-1] - 1
                    max_area = max(max_area, h * w)
                stack.append(i)
        return max_area`
      },
      {
        id: 'ms-33',
        title: 'Flatten Nested List Iterator',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/flatten-nested-list-iterator/',
        description: 'Implement an iterator to flatten a nested list of integers. Each element is either an integer or a list whose elements may also be integers or other lists.',
        language: 'python',
        solution: `class NestedIterator:
    def __init__(self, nestedList):
        self.stack = []
        self._flatten(nestedList)

    def _flatten(self, lst):
        for item in reversed(lst):
            self.stack.append(item)

    def next(self) -> int:
        return self.stack.pop().getInteger()

    def hasNext(self) -> bool:
        while self.stack:
            top = self.stack[-1]
            if top.isInteger():
                return True
            self.stack.pop()
            self._flatten(top.getList())
        return False`
      },
      {
        id: 'ms-34',
        title: 'Exclusive Time of Functions',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/exclusive-time-of-functions/',
        description: 'Given the running logs of n functions on a single-threaded CPU, return the exclusive time of each function. Each log is start/end with a timestamp.',
        language: 'python',
        solution: `class Solution:
    def exclusiveTime(self, n: int, logs: List[str]) -> List[int]:
        result = [0] * n
        stack = []
        prev_time = 0
        for log in logs:
            fn_id, typ, time = log.split(':')
            fn_id, time = int(fn_id), int(time)
            if typ == 'start':
                if stack:
                    result[stack[-1]] += time - prev_time
                stack.append(fn_id)
                prev_time = time
            else:
                result[stack.pop()] += time - prev_time + 1
                prev_time = time + 1
        return result`
      },
      {
        id: 'ms-35',
        title: 'Maximum Binary Tree',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-binary-tree/',
        description: 'Given an array nums with no duplicates, build a maximum binary tree where root is the max element, left subtree is built from left part, right subtree from right part. Return the root.',
        language: 'python',
        solution: `class Solution:
    def constructMaximumBinaryTree(self, nums: List[int]) -> Optional[TreeNode]:
        stack = []
        for num in nums:
            node = TreeNode(num)
            last = None
            while stack and stack[-1].val < num:
                last = stack.pop()
            node.left = last
            if stack:
                stack[-1].right = node
            stack.append(node)
        return stack[0]`
      },
      {
        id: 'ms-36',
        title: 'Remove All Adjacent Duplicates In String',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/',
        description: 'Given a string s, repeatedly remove adjacent duplicate characters until no more can be removed. Return the final string.',
        language: 'python',
        solution: `class Solution:
    def removeDuplicates(self, s: str) -> str:
        stack = []
        for ch in s:
            if stack and stack[-1] == ch:
                stack.pop()
            else:
                stack.append(ch)
        return ''.join(stack)`
      },
      {
        id: 'ms-37',
        title: 'Remove All Adjacent Duplicates in String II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/',
        description: 'Given a string s and integer k, repeatedly remove k adjacent duplicate characters until no more can be removed. Return the final string.',
        language: 'python',
        solution: `class Solution:
    def removeDuplicates(self, s: str, k: int) -> str:
        stack = []
        for ch in s:
            if stack and stack[-1][0] == ch:
                stack[-1] = (ch, stack[-1][1] + 1)
                if stack[-1][1] == k:
                    stack.pop()
            else:
                stack.append((ch, 1))
        return ''.join(ch * cnt for ch, cnt in stack)`
      },
      {
        id: 'ms-38',
        title: 'Minimum Remove to Make Valid Parentheses',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/',
        description: 'Given a string s of parentheses and lowercase letters, remove the minimum number of parentheses to make the string valid. Return any valid result.',
        language: 'python',
        solution: `class Solution:
    def minRemoveToMakeValid(self, s: str) -> str:
        s = list(s)
        stack = []
        for i, ch in enumerate(s):
            if ch == '(':
                stack.append(i)
            elif ch == ')':
                if stack:
                    stack.pop()
                else:
                    s[i] = ''
        for i in stack:
            s[i] = ''
        return ''.join(s)`
      },
      {
        id: 'ms-39',
        title: 'Largest Rectangle in Histogram — Left Right Boundaries',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
        description: 'For each bar in a histogram, precompute the left and right boundaries (indices of nearest smaller bars) using two separate monotonic stack passes, then compute max area.',
        language: 'python',
        solution: `class Solution:
    def largestRectangleArea(self, heights: List[int]) -> int:
        n = len(heights)
        left_boundary = [0] * n
        right_boundary = [n - 1] * n
        stack = []
        for i in range(n):
            while stack and heights[stack[-1]] >= heights[i]:
                right_boundary[stack.pop()] = i - 1
            left_boundary[i] = stack[-1] + 1 if stack else 0
            stack.append(i)
        max_area = 0
        for i in range(n):
            width = right_boundary[i] - left_boundary[i] + 1
            max_area = max(max_area, heights[i] * width)
        return max_area`
      },
      {
        id: 'ms-40',
        title: 'Check if Word is Valid After Substitutions',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/check-if-word-is-valid-after-substitutions/',
        description: 'Given a string s, determine if it is valid. A string is valid if it can be formed by repeatedly inserting "abc" into an empty string.',
        language: 'python',
        solution: `class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        for ch in s:
            stack.append(ch)
            if len(stack) >= 3 and stack[-3:] == ['a', 'b', 'c']:
                stack.pop()
                stack.pop()
                stack.pop()
        return not stack`
      },
      {
        id: 'ms-41',
        title: 'Minimum Add to Make Parentheses Valid',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/',
        description: 'Given a string s of parentheses, return the minimum number of parentheses you must add to make the string valid.',
        language: 'python',
        solution: `class Solution:
    def minAddToMakeValid(self, s: str) -> int:
        stack = []
        unmatched = 0
        for ch in s:
            if ch == '(':
                stack.append(ch)
            elif stack:
                stack.pop()
            else:
                unmatched += 1
        return unmatched + len(stack)`
      },
      {
        id: 'ms-42',
        title: 'Longest Valid Parentheses',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/longest-valid-parentheses/',
        description: 'Given a string containing just the characters ( and ), return the length of the longest valid (well-formed) parentheses substring.',
        language: 'python',
        solution: `class Solution:
    def longestValidParentheses(self, s: str) -> int:
        stack = [-1]
        max_len = 0
        for i, ch in enumerate(s):
            if ch == '(':
                stack.append(i)
            else:
                stack.pop()
                if not stack:
                    stack.append(i)
                else:
                    max_len = max(max_len, i - stack[-1])
        return max_len`
      },
      {
        id: 'ms-43',
        title: 'Number of Valid Subarrays',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-valid-subarrays/',
        description: 'Given an integer array nums, return the number of non-empty subarrays where the leftmost element is not larger than any other element in the subarray.',
        language: 'python',
        solution: `class Solution:
    def validSubarrays(self, nums: List[int]) -> int:
        stack = []
        result = 0
        for i in range(len(nums)):
            while stack and nums[stack[-1]] > nums[i]:
                result += i - stack.pop()
            stack.append(i)
        while stack:
            result += len(nums) - stack.pop()
        return result`
      },
      {
        id: 'ms-44',
        title: 'Count Visible Persons in a Queue',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-visible-people-in-a-queue/',
        description: 'There are n people in a queue each with unique heights. Person i can see person j if everyone between them is shorter than both. Return count of visible people for each person.',
        language: 'python',
        solution: `class Solution:
    def canSeePersonsCount(self, heights: List[int]) -> List[int]:
        n = len(heights)
        result = [0] * n
        stack = []
        for i in range(n - 1, -1, -1):
            count = 0
            while stack and heights[i] > stack[-1]:
                stack.pop()
                count += 1
            if stack:
                count += 1
            result[i] = count
            stack.append(heights[i])
        return result`
      },
      {
        id: 'ms-45',
        title: 'Minimum Cost to Hire K Workers',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-to-hire-k-workers/',
        description: 'There are n workers each with a quality and minimum wage. Hire exactly k workers such that every worker is paid at least their minimum wage and wages are proportional to quality. Return minimum cost.',
        language: 'python',
        solution: `class Solution:
    def mincostToHireWorkers(self, quality: List[int], wage: List[int], k: int) -> float:
        import heapq
        workers = sorted((w / q, q) for w, q in zip(wage, quality))
        heap = []
        quality_sum = 0
        result = float('inf')
        for ratio, q in workers:
            heapq.heappush(heap, -q)
            quality_sum += q
            if len(heap) > k:
                quality_sum += heapq.heappop(heap)
            if len(heap) == k:
                result = min(result, ratio * quality_sum)
        return result`
      },
      {
        id: 'ms-46',
        title: 'Maximum Chunks to Make Sorted',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-chunks-to-make-sorted/',
        description: 'Given an array arr that is a permutation of [0, n-1], split it into the maximum number of chunks such that sorting each chunk individually makes the whole array sorted.',
        language: 'python',
        solution: `class Solution:
    def maxChunksToSorted(self, arr: List[int]) -> int:
        stack = []
        for num in arr:
            max_val = num
            while stack and stack[-1] > num:
                max_val = max(max_val, stack.pop())
            stack.append(max_val)
        return len(stack)`
      },
      {
        id: 'ms-47',
        title: 'Maximum Chunks to Make Sorted II',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/max-chunks-to-make-sorted-ii/',
        description: 'Given an integer array arr (may contain duplicates), return the maximum number of chunks we can split it into such that sorting each chunk and concatenating gives a sorted array.',
        language: 'python',
        solution: `class Solution:
    def maxChunksToSorted(self, arr: List[int]) -> int:
        stack = []
        for num in arr:
            max_val = num
            while stack and stack[-1] > num:
                max_val = max(max_val, stack.pop())
            stack.append(max_val)
        return len(stack)`
      },
      {
        id: 'ms-48',
        title: 'Constrained Subsequence Sum',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/constrained-subsequence-sum/',
        description: 'Given an integer array nums and integer k, return the maximum sum of a non-empty subsequence such that for every two consecutive integers in the subsequence, their indices are at most k apart.',
        language: 'python',
        solution: `class Solution:
    def constrainedSubsetSum(self, nums: List[int], k: int) -> int:
        from collections import deque
        dq = deque()
        dp = nums[:]
        for i in range(len(nums)):
            if dq and dq[0] < i - k:
                dq.popleft()
            if dq:
                dp[i] = max(dp[i], dp[dq[0]] + nums[i])
            while dq and dp[dq[-1]] <= dp[i]:
                dq.pop()
            if dp[i] > 0:
                dq.append(i)
        return max(dp)`
      },
      {
        id: 'ms-49',
        title: 'Jump Game VI',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/jump-game-vi/',
        description: 'You start at index 0 of an integer array nums. In one move you can jump at most k steps forward. You want to reach the last index. Return the maximum score you can get where score is the sum of all nums at visited indices.',
        language: 'python',
        solution: `class Solution:
    def maxResult(self, nums: List[int], k: int) -> int:
        from collections import deque
        n = len(nums)
        dp = [0] * n
        dp[0] = nums[0]
        dq = deque([0])
        for i in range(1, n):
            while dq and dq[0] < i - k:
                dq.popleft()
            dp[i] = nums[i] + dp[dq[0]]
            while dq and dp[dq[-1]] <= dp[i]:
                dq.pop()
            dq.append(i)
        return dp[-1]`
      },
      {
        id: 'ms-50',
        title: 'Sliding Window Maximum',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/sliding-window-maximum/',
        description: 'Given an integer array nums and a sliding window of size k, return the max value in each window as it slides from left to right.',
        language: 'python',
        solution: `class Solution:
    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:
        from collections import deque
        dq = deque()
        result = []
        for i in range(len(nums)):
            while dq and dq[0] < i - k + 1:
                dq.popleft()
            while dq and nums[dq[-1]] < nums[i]:
                dq.pop()
            dq.append(i)
            if i >= k - 1:
                result.append(nums[dq[0]])
        return result`
      },
      {
        id: 'ms-51',
        title: 'Largest Rectangle in Histogram — Divide and Conquer',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
        description: 'Find the largest rectangle in a histogram using a monotonic stack to track indices of bars in increasing order of height.',
        language: 'python',
        solution: `class Solution:
    def largestRectangleArea(self, heights: List[int]) -> int:
        stack = []
        max_area = 0
        heights.append(0)
        for i in range(len(heights)):
            start = i
            while stack and stack[-1][1] >= heights[i]:
                idx, h = stack.pop()
                max_area = max(max_area, h * (i - idx))
                start = idx
            stack.append((start, heights[i]))
        return max_area`
      },
      {
        id: 'ms-52',
        title: 'Maximum Width of Binary Tree',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-width-of-binary-tree/',
        description: 'Given the root of a binary tree, return the maximum width of the tree. Width of a level is the length between the leftmost and rightmost non-null nodes including nulls in between.',
        language: 'python',
        solution: `class Solution:
    def widthOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        from collections import deque
        if not root:
            return 0
        dq = deque([(root, 0)])
        max_width = 0
        while dq:
            level_len = len(dq)
            _, first_pos = dq[0]
            for _ in range(level_len):
                node, pos = dq.popleft()
                if node.left:
                    dq.append((node.left, 2 * pos))
                if node.right:
                    dq.append((node.right, 2 * pos + 1))
            max_width = max(max_width, pos - first_pos + 1)
        return max_width`
      },
      {
        id: 'ms-53',
        title: 'Next Greater Node in Linked List',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/next-greater-node-in-linked-list/',
        description: 'Given the head of a linked list, return an array of the next greater node values for each node. If no greater node exists, output 0.',
        language: 'python',
        solution: `class Solution:
    def nextLargerNodes(self, head: Optional[ListNode]) -> List[int]:
        nums = []
        while head:
            nums.append(head.val)
            head = head.next
        result = [0] * len(nums)
        stack = []
        for i, val in enumerate(nums):
            while stack and nums[stack[-1]] < val:
                result[stack.pop()] = val
            stack.append(i)
        return result`
      },
      {
        id: 'ms-54',
        title: 'Find the Most Competitive Subsequence',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-most-competitive-subsequence/',
        description: 'Given an integer array nums and a positive integer k, return the most competitive subsequence of nums of size k. A subsequence is more competitive if it is lexicographically smaller.',
        language: 'python',
        solution: `class Solution:
    def mostCompetitive(self, nums: List[int], k: int) -> List[int]:
        stack = []
        n = len(nums)
        for i, num in enumerate(nums):
            while stack and stack[-1] > num and len(stack) + (n - i) > k:
                stack.pop()
            if len(stack) < k:
                stack.append(num)
        return stack`
      },
      {
        id: 'ms-55',
        title: 'Minimum Number of Swaps to Make String Balanced',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/',
        description: 'Given a string s of brackets that is balanced except for order, return the minimum number of swaps to make it balanced.',
        language: 'python',
        solution: `class Solution:
    def minSwaps(self, s: str) -> int:
        stack = 0
        for ch in s:
            if ch == '[':
                stack += 1
            elif stack > 0:
                stack -= 1
        return (stack + 1) // 2`
      },
      {
        id: 'ms-56',
        title: 'Reverse Substrings Between Each Pair of Parentheses',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-substrings-between-each-pair-of-parentheses/',
        description: 'Given a string s that consists of letters and parentheses, reverse the substrings in each pair of matching parentheses from innermost to outermost. Return the result with parentheses removed.',
        language: 'python',
        solution: `class Solution:
    def reverseParentheses(self, s: str) -> str:
        stack = []
        curr = []
        for ch in s:
            if ch == '(':
                stack.append(curr)
                curr = []
            elif ch == ')':
                curr = stack.pop() + curr[::-1]
            else:
                curr.append(ch)
        return ''.join(curr)`
      },
      {
        id: 'ms-57',
        title: 'Number of People That Can Be Seen Seeing Each Other',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-visible-people-in-a-queue/',
        description: 'Each person stands in a row and can see the next person to the right if no one taller stands between them. Use a monotonic decreasing stack to count visible pairs.',
        language: 'python',
        solution: `class Solution:
    def canSeePersonsCount(self, heights: List[int]) -> List[int]:
        n = len(heights)
        ans = [0] * n
        stack = []
        for i in range(n - 1, -1, -1):
            while stack and heights[i] > stack[-1]:
                stack.pop()
                ans[i] += 1
            if stack:
                ans[i] += 1
            stack.append(heights[i])
        return ans`
      },
      {
        id: 'ms-58',
        title: 'Minimum Difficulty of a Job Schedule',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/',
        description: 'You need to schedule jobs over d days. Each day you must do at least one job in order. The difficulty of a day is the max job difficulty that day. Minimize total difficulty across all days.',
        language: 'python',
        solution: `class Solution:
    def minDifficulty(self, jobDifficulty: List[int], d: int) -> int:
        n = len(jobDifficulty)
        if n < d:
            return -1
        dp = [[float('inf')] * n for _ in range(d)]
        dp[0][0] = jobDifficulty[0]
        for i in range(1, n):
            dp[0][i] = max(dp[0][i-1], jobDifficulty[i])
        for day in range(1, d):
            for i in range(day, n):
                stack = []
                for j in range(day - 1, i + 1):
                    cost = dp[day-1][j-1] if j > 0 else 0
                    curr = cost + jobDifficulty[j]
                    while stack and jobDifficulty[stack[-1]] <= jobDifficulty[j]:
                        top = stack.pop()
                        curr = min(curr, dp[day][top] - jobDifficulty[top] + jobDifficulty[j])
                    if stack:
                        curr = min(curr, dp[day][stack[-1]])
                    dp[day][j] = curr
                    stack.append(j)
        return dp[d-1][n-1]`
      },
      {
        id: 'ms-59',
        title: 'Dinner Plate Stacks',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/dinner-plate-stacks/',
        description: 'Implement a DinnerPlates class with a capacity limit per stack. push() adds to the leftmost non-full stack, pop() removes from the rightmost non-empty stack, popAtStack() removes from a specific stack.',
        language: 'python',
        solution: `class DinnerPlates:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.stacks = []
        self.available = []

    def push(self, val: int) -> None:
        import heapq
        while self.available and self.available[0] < len(self.stacks) and len(self.stacks[self.available[0]]) >= self.cap:
            heapq.heappop(self.available)
        if not self.available or (self.available and self.available[0] >= len(self.stacks)):
            self.stacks.append([])
            heapq.heappush(self.available, len(self.stacks) - 1)
        idx = self.available[0]
        self.stacks[idx].append(val)
        if len(self.stacks[idx]) == self.cap:
            heapq.heappop(self.available)

    def pop(self) -> int:
        while self.stacks and not self.stacks[-1]:
            self.stacks.pop()
        if not self.stacks:
            return -1
        return self.popAtStack(len(self.stacks) - 1)

    def popAtStack(self, index: int) -> int:
        import heapq
        if index >= len(self.stacks) or not self.stacks[index]:
            return -1
        val = self.stacks[index].pop()
        heapq.heappush(self.available, index)
        return val`
      },
      {
        id: 'ms-60',
        title: 'Maximum Frequency Stack',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-frequency-stack/',
        description: 'Design a stack-like data structure that pushes and pops elements. Pop always removes the most frequent element. If tied, remove the element closest to the top of the stack.',
        language: 'python',
        solution: `class FreqStack:
    def __init__(self):
        self.freq = {}
        self.group = {}
        self.max_freq = 0

    def push(self, val: int) -> None:
        f = self.freq.get(val, 0) + 1
        self.freq[val] = f
        self.max_freq = max(self.max_freq, f)
        if f not in self.group:
            self.group[f] = []
        self.group[f].append(val)

    def pop(self) -> int:
        val = self.group[self.max_freq].pop()
        self.freq[val] -= 1
        if not self.group[self.max_freq]:
            self.max_freq -= 1
        return val`
      },
      {
        id: 'ms-61',
        title: 'Parsing A Boolean Expression',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/parsing-a-boolean-expression/',
        description: 'Given a boolean expression as a string, evaluate and return its value. Expressions can be t, f, !(expr), &(expr1,expr2,...), |(expr1,expr2,...)',
        language: 'python',
        solution: `class Solution:
    def parseBoolExpr(self, expression: str) -> bool:
        stack = []
        for ch in expression:
            if ch == ',':
                continue
            elif ch != ')':
                stack.append(ch)
            else:
                seen = set()
                while stack[-1] != '(':
                    seen.add(stack.pop())
                stack.pop()
                op = stack.pop()
                if op == '!':
                    stack.append('f' if 't' in seen else 't')
                elif op == '&':
                    stack.append('f' if 'f' in seen else 't')
                elif op == '|':
                    stack.append('t' if 't' in seen else 'f')
        return stack[0] == 't'`
      },
      {
        id: 'ms-62',
        title: 'Basic Calculator',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/basic-calculator/',
        description: 'Given a string s representing a valid expression with +, -, (, ), and spaces, implement a basic calculator to evaluate it and return its result.',
        language: 'python',
        solution: `class Solution:
    def calculate(self, s: str) -> int:
        stack = []
        result = 0
        num = 0
        sign = 1
        for ch in s:
            if ch.isdigit():
                num = num * 10 + int(ch)
            elif ch == '+':
                result += sign * num
                num = 0
                sign = 1
            elif ch == '-':
                result += sign * num
                num = 0
                sign = -1
            elif ch == '(':
                stack.append(result)
                stack.append(sign)
                result = 0
                sign = 1
            elif ch == ')':
                result += sign * num
                num = 0
                result *= stack.pop()
                result += stack.pop()
        return result + sign * num`
      },
      {
        id: 'ms-63',
        title: 'Basic Calculator II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/basic-calculator-ii/',
        description: 'Given a string s representing an expression with +, -, *, / and spaces (no parentheses), evaluate and return the result as an integer.',
        language: 'python',
        solution: `class Solution:
    def calculate(self, s: str) -> int:
        stack = []
        num = 0
        sign = '+'
        for i, ch in enumerate(s):
            if ch.isdigit():
                num = num * 10 + int(ch)
            if (not ch.isdigit() and ch != ' ') or i == len(s) - 1:
                if sign == '+':
                    stack.append(num)
                elif sign == '-':
                    stack.append(-num)
                elif sign == '*':
                    stack.append(stack.pop() * num)
                elif sign == '/':
                    stack.append(int(stack.pop() / num))
                sign = ch
                num = 0
        return sum(stack)`
      },
      {
        id: 'ms-64',
        title: 'Basic Calculator III',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/basic-calculator-iii/',
        description: 'Implement a basic calculator to evaluate a string expression containing +, -, *, / and parentheses. Return the result as an integer.',
        language: 'python',
        solution: `class Solution:
    def calculate(self, s: str) -> int:
        def helper(it):
            stack = []
            num = 0
            sign = '+'
            while it < len(s):
                ch = s[it]
                if ch.isdigit():
                    num = num * 10 + int(ch)
                if ch == '(':
                    num, it = helper(it + 1)
                if (not ch.isdigit() and ch != ' ') or it == len(s) - 1:
                    if sign == '+': stack.append(num)
                    elif sign == '-': stack.append(-num)
                    elif sign == '*': stack.append(stack.pop() * num)
                    elif sign == '/': stack.append(int(stack.pop() / num))
                    sign = ch
                    num = 0
                if ch == ')':
                    return sum(stack), it
                it += 1
            return sum(stack), it
        return helper(0)[0]`
      },
      {
        id: 'ms-65',
        title: 'Minimum Cost to Merge Stones',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-to-merge-stones/',
        description: 'There are n piles of stones. Move exactly k consecutive piles into one pile, costing the sum of those piles. Return the minimum cost to merge all into one pile, or -1 if impossible.',
        language: 'python',
        solution: `class Solution:
    def mergeStones(self, stones: List[int], k: int) -> int:
        n = len(stones)
        if (n - 1) % (k - 1) != 0:
            return -1
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + stones[i]
        from functools import lru_cache
        @lru_cache(None)
        def dp(i, j):
            if j - i + 1 < k:
                return 0
            res = min(dp(i, m) + dp(m + 1, j) for m in range(i, j, k - 1))
            if (j - i) % (k - 1) == 0:
                res += prefix[j + 1] - prefix[i]
            return res
        return dp(0, n - 1)`
      },
      {
        id: 'ms-66',
        title: 'Robot Collisions',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/robot-collisions/',
        description: 'Given robots on a number line with positions, healths and directions (L/R), robots moving toward each other collide and the weaker one is removed. Return healths of surviving robots in original order.',
        language: 'python',
        solution: `class Solution:
    def survivedRobotsHealths(self, positions: List[int], healths: List[int], directions: str) -> List[int]:
        n = len(positions)
        robots = sorted(range(n), key=lambda i: positions[i])
        stack = []
        for i in robots:
            if directions[i] == 'R':
                stack.append(i)
            else:
                while stack and directions[stack[-1]] == 'R' and healths[i] > 0:
                    top = stack[-1]
                    if healths[top] > healths[i]:
                        healths[top] -= 1
                        healths[i] = 0
                    elif healths[top] < healths[i]:
                        healths[i] -= 1
                        healths[stack.pop()] = 0
                    else:
                        healths[stack.pop()] = 0
                        healths[i] = 0
                if healths[i] > 0 and (not stack or directions[stack[-1]] == 'L'):
                    stack.append(i)
        return [healths[i] for i in range(n) if healths[i] > 0]`
      },
      {
        id: 'ms-67',
        title: 'Minimum Elements to Remove for Valid Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/',
        description: 'A string is good if no two different characters have the same frequency. Given string s, return the minimum number of character deletions to make it good.',
        language: 'python',
        solution: `class Solution:
    def minDeletions(self, s: str) -> int:
        from collections import Counter
        freq = sorted(Counter(s).values(), reverse=True)
        used = set()
        deletions = 0
        for f in freq:
            while f > 0 and f in used:
                f -= 1
                deletions += 1
            if f > 0:
                used.add(f)
        return deletions`
      },
      {
        id: 'ms-68',
        title: 'Minimum Insertions to Balance Parentheses',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-insertions-to-balance-a-parentheses-string/',
        description: 'Given a string s of ( and ), every ( needs )) to balance. Return the minimum number of insertions to balance the string.',
        language: 'python',
        solution: `class Solution:
    def minInsertions(self, s: str) -> int:
        result = 0
        open_count = 0
        i = 0
        while i < len(s):
            ch = s[i]
            if ch == '(':
                open_count += 1
            else:
                if i + 1 < len(s) and s[i + 1] == ')':
                    i += 1
                else:
                    result += 1
                if open_count > 0:
                    open_count -= 1
                else:
                    result += 1
            i += 1
        return result + open_count * 2`
      },
      {
        id: 'ms-69',
        title: 'Number of Atoms',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-atoms/',
        description: 'Given a chemical formula string, return the count of each atom in sorted order. Handle nested parentheses with multipliers.',
        language: 'python',
        solution: `class Solution:
    def countOfAtoms(self, formula: str) -> str:
        from collections import defaultdict
        stack = [defaultdict(int)]
        i = 0
        n = len(formula)
        while i < n:
            if formula[i] == '(':
                stack.append(defaultdict(int))
                i += 1
            elif formula[i] == ')':
                i += 1
                start = i
                while i < n and formula[i].isdigit():
                    i += 1
                mult = int(formula[start:i]) if start < i else 1
                top = stack.pop()
                for elem, cnt in top.items():
                    stack[-1][elem] += cnt * mult
            elif formula[i].isupper():
                start = i
                i += 1
                while i < n and formula[i].islower():
                    i += 1
                elem = formula[start:i]
                start = i
                while i < n and formula[i].isdigit():
                    i += 1
                cnt = int(formula[start:i]) if start < i else 1
                stack[-1][elem] += cnt
        total = stack[0]
        return ''.join(f"{elem}{cnt if cnt > 1 else ''}" for elem, cnt in sorted(total.items()))`
      },
      {
        id: 'ms-70',
        title: 'Largest Rectangle in Histogram — One Pass',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
        description: 'Find the largest rectangle in a histogram in a single pass using a monotonic increasing stack. When a shorter bar is found, pop and calculate area using the popped bar as the shortest.',
        language: 'python',
        solution: `class Solution:
    def largestRectangleArea(self, heights: List[int]) -> int:
        stack = []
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
        return max_area`
      },
      {
        id: 'ms-71',
        title: 'Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/',
        description: 'Given an array nums and an integer limit, return the size of the longest subarray such that the absolute difference between any two elements is less than or equal to limit.',
        language: 'python',
        solution: `class Solution:
    def longestSubarray(self, nums: List[int], limit: int) -> int:
        from collections import deque
        max_dq = deque()
        min_dq = deque()
        left = 0
        result = 0
        for right in range(len(nums)):
            while max_dq and nums[max_dq[-1]] <= nums[right]:
                max_dq.pop()
            while min_dq and nums[min_dq[-1]] >= nums[right]:
                min_dq.pop()
            max_dq.append(right)
            min_dq.append(right)
            while nums[max_dq[0]] - nums[min_dq[0]] > limit:
                left += 1
                if max_dq[0] < left:
                    max_dq.popleft()
                if min_dq[0] < left:
                    min_dq.popleft()
            result = max(result, right - left + 1)
        return result`
      },
      {
        id: 'ms-72',
        title: 'Shortest Subarray with Sum at Least K',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/',
        description: 'Given an integer array nums and an integer k, return the length of the shortest non-empty subarray with a sum of at least k. If no such subarray exists, return -1.',
        language: 'python',
        solution: `class Solution:
    def shortestSubarray(self, nums: List[int], k: int) -> int:
        from collections import deque
        n = len(nums)
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + nums[i]
        dq = deque()
        result = n + 1
        for i in range(n + 1):
            while dq and prefix[i] - prefix[dq[0]] >= k:
                result = min(result, i - dq.popleft())
            while dq and prefix[dq[-1]] >= prefix[i]:
                dq.pop()
            dq.append(i)
        return result if result <= n else -1`
      },
      {
        id: 'ms-73',
        title: 'Maximum Sum of Two Non-Overlapping Subarrays',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/',
        description: 'Given an integer array nums and two integers firstLen and secondLen, return the maximum sum of elements in two non-overlapping subarrays with lengths firstLen and secondLen.',
        language: 'python',
        solution: `class Solution:
    def maxSumTwoNoOverlap(self, nums: List[int], firstLen: int, secondLen: int) -> int:
        def helper(L, M):
            n = len(nums)
            prefix = [0] * (n + 1)
            for i in range(n):
                prefix[i + 1] = prefix[i] + nums[i]
            result = 0
            max_L = 0
            for i in range(L + M, n + 1):
                max_L = max(max_L, prefix[i - M] - prefix[i - M - L])
                result = max(result, max_L + prefix[i] - prefix[i - M])
            return result
        return max(helper(firstLen, secondLen), helper(secondLen, firstLen))`
      },
      {
        id: 'ms-74',
        title: 'Maximum Product Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-product-subarray/',
        description: 'Given an integer array nums, find a subarray that has the largest product and return the product. The answer will fit in a 32-bit integer.',
        language: 'python',
        solution: `class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        max_prod = min_prod = result = nums[0]
        for num in nums[1:]:
            candidates = (num, max_prod * num, min_prod * num)
            max_prod = max(candidates)
            min_prod = min(candidates)
            result = max(result, max_prod)
        return result`
      },
      {
        id: 'ms-75',
        title: 'Odd Even Jump',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/odd-even-jump/',
        description: 'You are given an integer array arr. From each index i you can jump to j where arr[j] is the smallest value >= arr[i] on odd jumps, or largest value <= arr[i] on even jumps. Return how many indices allow you to reach the end.',
        language: 'python',
        solution: `class Solution:
    def oddEvenJumps(self, arr: List[int]) -> int:
        n = len(arr)
        def make_next(sorted_indices):
            result = [None] * n
            stack = []
            for i in sorted_indices:
                while stack and stack[-1] < i:
                    result[stack.pop()] = i
                stack.append(i)
            return result
        odd_next = make_next(sorted(range(n), key=lambda i: (arr[i], i)))
        even_next = make_next(sorted(range(n), key=lambda i: (-arr[i], i)))
        odd = [False] * n
        even = [False] * n
        odd[-1] = even[-1] = True
        for i in range(n - 2, -1, -1):
            if odd_next[i] is not None:
                odd[i] = even[odd_next[i]]
            if even_next[i] is not None:
                even[i] = odd[even_next[i]]
        return sum(odd)`
      },
      {
        id: 'ms-76',
        title: 'Minimum Number of Increments on Subarrays',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-increments-on-subarrays/',
        description: 'Given an array target, you start with an all-zero array. In one operation you can increment any contiguous subarray by 1. Return the minimum number of operations to form target.',
        language: 'python',
        solution: `class Solution:
    def minNumberOperations(self, target: List[int]) -> int:
        result = target[0]
        for i in range(1, len(target)):
            if target[i] > target[i - 1]:
                result += target[i] - target[i - 1]
        return result`
      },
      {
        id: 'ms-77',
        title: 'Maximum Number of Robots Within Budget',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-robots-within-budget/',
        description: 'You have n robots each with chargeTimes and runningCosts. The total cost of running k consecutive robots is max(chargeTimes) + k * sum(runningCosts). Return the max k robots you can run within budget.',
        language: 'python',
        solution: `class Solution:
    def maximumRobots(self, chargeTimes: List[int], runningCosts: List[int], budget: int) -> int:
        from collections import deque
        dq = deque()
        result = 0
        total = 0
        left = 0
        for right in range(len(chargeTimes)):
            total += runningCosts[right]
            while dq and chargeTimes[dq[-1]] <= chargeTimes[right]:
                dq.pop()
            dq.append(right)
            k = right - left + 1
            while dq and chargeTimes[dq[0]] + k * total > budget:
                total -= runningCosts[left]
                if dq[0] == left:
                    dq.popleft()
                left += 1
                k -= 1
            result = max(result, right - left + 1)
        return result`
      },
      {
        id: 'ms-78',
        title: 'Minimum Cost to Cut a Stick',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-to-cut-a-stick/',
        description: 'Given a stick of length n and an array cuts, you can perform cuts in any order. The cost of a cut is the length of the stick being cut. Return the minimum total cost to make all cuts.',
        language: 'python',
        solution: `class Solution:
    def minCost(self, n: int, cuts: List[int]) -> int:
        cuts = sorted([0] + cuts + [n])
        m = len(cuts)
        from functools import lru_cache
        @lru_cache(None)
        def dp(i, j):
            if j - i <= 1:
                return 0
            return min(
                cuts[j] - cuts[i] + dp(i, k) + dp(k, j)
                for k in range(i + 1, j)
            )
        return dp(0, m - 1)`
      },
      {
        id: 'ms-79',
        title: 'Maximum Score From Performing Multiplication Operations',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-score-from-performing-multiplication-operations/',
        description: 'Given arrays nums and multipliers, at each step pick the first or last element of nums, multiply it with multipliers[i], add to score, and remove it. Return the maximum score after multipliers.length operations.',
        language: 'python',
        solution: `class Solution:
    def maximumScore(self, nums: List[int], multipliers: List[int]) -> int:
        from functools import lru_cache
        n = len(nums)
        m = len(multipliers)
        @lru_cache(None)
        def dp(i, left):
            if i == m:
                return 0
            right = n - 1 - (i - left)
            mult = multipliers[i]
            pick_left = mult * nums[left] + dp(i + 1, left + 1)
            pick_right = mult * nums[right] + dp(i + 1, left)
            return max(pick_left, pick_right)
        return dp(0, 0)`
      },
      {
        id: 'ms-80',
        title: 'Number of Subarrays with Bounded Maximum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-subarrays-with-bounded-maximum/',
        description: 'Given an integer array nums and two integers left and right, return the number of contiguous non-empty subarrays such that the maximum element is in the range [left, right].',
        language: 'python',
        solution: `class Solution:
    def numSubarrayBoundedMax(self, nums: List[int], left: int, right: int) -> int:
        def count(bound):
            result = 0
            curr = 0
            for num in nums:
                curr = curr + 1 if num <= bound else 0
                result += curr
            return result
        return count(right) - count(left - 1)`
      },
      {
        id: 'ms-81',
        title: 'Maximum Erasure Value',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-erasure-value/',
        description: 'Given an array nums, find the maximum sum of a subarray with all unique elements.',
        language: 'python',
        solution: `class Solution:
    def maximumUniqueSubarray(self, nums: List[int]) -> int:
        seen = {}
        left = 0
        curr_sum = 0
        result = 0
        for right, num in enumerate(nums):
            if num in seen and seen[num] >= left:
                left = seen[num] + 1
            curr_sum = sum(nums[left:right + 1])
            result = max(result, curr_sum)
            seen[num] = right
        return result`
      },
      {
        id: 'ms-82',
        title: 'Minimum Window Substring',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-window-substring/',
        description: 'Given strings s and t, return the minimum window substring of s that contains all characters of t. If no such window exists return empty string.',
        language: 'python',
        solution: `class Solution:
    def minWindow(self, s: str, t: str) -> str:
        from collections import Counter
        need = Counter(t)
        missing = len(t)
        left = 0
        result = ""
        for right, ch in enumerate(s):
            if need[ch] > 0:
                missing -= 1
            need[ch] -= 1
            if missing == 0:
                while need[s[left]] < 0:
                    need[s[left]] += 1
                    left += 1
                if not result or right - left + 1 < len(result):
                    result = s[left:right + 1]
                need[s[left]] += 1
                missing += 1
                left += 1
        return result`
      },
      {
        id: 'ms-83',
        title: 'Fruit Into Baskets',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/fruit-into-baskets/',
        description: 'Given an array fruits where fruits[i] is the type of fruit on tree i, you have two baskets and each basket can hold only one type of fruit. Return the maximum number of fruits you can pick from a subarray using at most 2 types.',
        language: 'python',
        solution: `class Solution:
    def totalFruit(self, fruits: List[int]) -> int:
        from collections import defaultdict
        basket = defaultdict(int)
        left = 0
        result = 0
        for right, fruit in enumerate(fruits):
            basket[fruit] += 1
            while len(basket) > 2:
                basket[fruits[left]] -= 1
                if basket[fruits[left]] == 0:
                    del basket[fruits[left]]
                left += 1
            result = max(result, right - left + 1)
        return result`
      },
      {
        id: 'ms-84',
        title: 'Subarray Product Less Than K',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/subarray-product-less-than-k/',
        description: 'Given an array of integers nums and an integer k, return the number of contiguous subarrays where the product of all the elements is strictly less than k.',
        language: 'python',
        solution: `class Solution:
    def numSubarrayProductLessThanK(self, nums: List[int], k: int) -> int:
        if k <= 1:
            return 0
        prod = 1
        left = 0
        result = 0
        for right, num in enumerate(nums):
            prod *= num
            while prod >= k:
                prod //= nums[left]
                left += 1
            result += right - left + 1
        return result`
      },
      {
        id: 'ms-85',
        title: 'Count Number of Nice Subarrays',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/count-number-of-nice-subarrays/',
        description: 'Given an array nums of integers and integer k, a subarray is nice if there are exactly k odd numbers in it. Return the number of nice subarrays.',
        language: 'python',
        solution: `class Solution:
    def numberOfSubarrays(self, nums: List[int], k: int) -> int:
        from collections import defaultdict
        count = defaultdict(int)
        count[0] = 1
        odd_count = 0
        result = 0
        for num in nums:
            odd_count += num % 2
            result += count[odd_count - k]
            count[odd_count] += 1
        return result`
      },
      {
        id: 'ms-86',
        title: 'Maximum Points You Can Obtain from Cards',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/',
        description: 'Given an array cardPoints and integer k, you can take k cards from the beginning or end of the array. Return the maximum score you can obtain.',
        language: 'python',
        solution: `class Solution:
    def maxScore(self, cardPoints: List[int], k: int) -> int:
        n = len(cardPoints)
        window = n - k
        curr_sum = sum(cardPoints[:window])
        min_sum = curr_sum
        for i in range(window, n):
            curr_sum += cardPoints[i] - cardPoints[i - window]
            min_sum = min(min_sum, curr_sum)
        return sum(cardPoints) - min_sum`
      },
      {
        id: 'ms-87',
        title: 'Minimum Size Subarray Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-size-subarray-sum/',
        description: 'Given an array of positive integers nums and a positive integer target, return the minimal length of a subarray whose sum is greater than or equal to target. If there is no such subarray return 0.',
        language: 'python',
        solution: `class Solution:
    def minSubArrayLen(self, target: int, nums: List[int]) -> int:
        left = 0
        curr_sum = 0
        result = float('inf')
        for right in range(len(nums)):
            curr_sum += nums[right]
            while curr_sum >= target:
                result = min(result, right - left + 1)
                curr_sum -= nums[left]
                left += 1
        return 0 if result == float('inf') else result`
      },
      {
        id: 'ms-88',
        title: 'Longest Substring with At Most K Distinct Characters',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/',
        description: 'Given a string s and integer k, return the length of the longest substring that contains at most k distinct characters.',
        language: 'python',
        solution: `class Solution:
    def lengthOfLongestSubstringKDistinct(self, s: str, k: int) -> int:
        from collections import defaultdict
        freq = defaultdict(int)
        left = 0
        result = 0
        for right, ch in enumerate(s):
            freq[ch] += 1
            while len(freq) > k:
                freq[s[left]] -= 1
                if freq[s[left]] == 0:
                    del freq[s[left]]
                left += 1
            result = max(result, right - left + 1)
        return result`
      },
      {
        id: 'ms-89',
        title: 'Grumpy Bookstore Owner',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/grumpy-bookstore-owner/',
        description: 'A bookstore owner has customers array and grumpy array. When grumpy[i]=1, customers are lost. Owner can suppress grumpiness for minutes consecutive minutes. Return maximum satisfied customers.',
        language: 'python',
        solution: `class Solution:
    def maxSatisfied(self, customers: List[int], grumpy: List[int], minutes: int) -> int:
        base = sum(c for c, g in zip(customers, grumpy) if g == 0)
        gain = sum(customers[:minutes][i] * grumpy[:minutes][i] for i in range(minutes))
        max_gain = gain
        for i in range(minutes, len(customers)):
            gain += customers[i] * grumpy[i]
            gain -= customers[i - minutes] * grumpy[i - minutes]
            max_gain = max(max_gain, gain)
        return base + max_gain`
      },
      {
        id: 'ms-90',
        title: 'Maximum Average Subarray I',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-average-subarray-i/',
        description: 'Given an integer array nums and integer k, find the contiguous subarray of length k that has the maximum average value and return this value.',
        language: 'python',
        solution: `class Solution:
    def findMaxAverage(self, nums: List[int], k: int) -> float:
        curr_sum = sum(nums[:k])
        max_sum = curr_sum
        for i in range(k, len(nums)):
            curr_sum += nums[i] - nums[i - k]
            max_sum = max(max_sum, curr_sum)
        return max_sum / k`
      },
      {
        id: 'ms-91',
        title: 'Permutation in String',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/permutation-in-string/',
        description: 'Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise. In other words, return true if one of s1 permutations is a substring of s2.',
        language: 'python',
        solution: `class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        from collections import Counter
        need = Counter(s1)
        window = Counter()
        left = 0
        matches = 0
        for right, ch in enumerate(s2):
            window[ch] += 1
            if window[ch] == need[ch]:
                matches += 1
            if right - left + 1 > len(s1):
                left_ch = s2[left]
                if window[left_ch] == need[left_ch]:
                    matches -= 1
                window[left_ch] -= 1
                left += 1
        return matches == len(need)`
      },
      {
        id: 'ms-92',
        title: 'Find All Anagrams in a String',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-all-anagrams-in-a-string/',
        description: 'Given strings s and p, return an array of all the start indices of p anagrams in s. An anagram is a permutation of characters.',
        language: 'python',
        solution: `class Solution:
    def findAnagrams(self, s: str, p: str) -> List[int]:
        from collections import Counter
        need = Counter(p)
        window = Counter()
        left = 0
        matches = 0
        result = []
        for right, ch in enumerate(s):
            window[ch] += 1
            if window[ch] == need[ch]:
                matches += 1
            if right - left + 1 > len(p):
                left_ch = s[left]
                if window[left_ch] == need[left_ch]:
                    matches -= 1
                window[left_ch] -= 1
                left += 1
            if matches == len(need):
                result.append(left)
        return result`
      },
      {
        id: 'ms-93',
        title: 'Longest Repeating Character Replacement',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-repeating-character-replacement/',
        description: 'Given a string s and integer k, you can replace at most k characters. Return the length of the longest substring containing the same letter after replacements.',
        language: 'python',
        solution: `class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        from collections import defaultdict
        freq = defaultdict(int)
        left = 0
        max_freq = 0
        result = 0
        for right, ch in enumerate(s):
            freq[ch] += 1
            max_freq = max(max_freq, freq[ch])
            while (right - left + 1) - max_freq > k:
                freq[s[left]] -= 1
                left += 1
            result = max(result, right - left + 1)
        return result`
      },
      {
        id: 'ms-94',
        title: 'Minimum Operations to Reduce X to Zero',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/',
        description: 'Given an integer array nums and integer x, remove the minimum number of elements from the front or back of the array such that the remaining elements sum equals sum(nums) - x. Return minimum operations or -1.',
        language: 'python',
        solution: `class Solution:
    def minOperations(self, nums: List[int], x: int) -> int:
        target = sum(nums) - x
        if target < 0:
            return -1
        if target == 0:
            return len(nums)
        left = 0
        curr_sum = 0
        max_len = -1
        for right in range(len(nums)):
            curr_sum += nums[right]
            while curr_sum > target and left <= right:
                curr_sum -= nums[left]
                left += 1
            if curr_sum == target:
                max_len = max(max_len, right - left + 1)
        return -1 if max_len == -1 else len(nums) - max_len`
      },
      {
        id: 'ms-95',
        title: 'Maximum Number of Vowels in a Substring of Given Length',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/',
        description: 'Given a string s and integer k, return the maximum number of vowel letters in any substring of s with length k.',
        language: 'python',
        solution: `class Solution:
    def maxVowels(self, s: str, k: int) -> int:
        vowels = set('aeiou')
        curr = sum(1 for ch in s[:k] if ch in vowels)
        result = curr
        for i in range(k, len(s)):
            curr += (s[i] in vowels) - (s[i - k] in vowels)
            result = max(result, curr)
        return result`
      },
      {
        id: 'ms-96',
        title: 'Longest Subarray of 1s After Deleting One Element',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/',
        description: 'Given a binary array nums, you must delete exactly one element. Return the size of the longest non-empty subarray containing only 1s in the resulting array.',
        language: 'python',
        solution: `class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        left = 0
        zeros = 0
        result = 0
        for right in range(len(nums)):
            if nums[right] == 0:
                zeros += 1
            while zeros > 1:
                if nums[left] == 0:
                    zeros -= 1
                left += 1
            result = max(result, right - left)
        return result`
      },
      {
        id: 'ms-97',
        title: 'Max Consecutive Ones III',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/max-consecutive-ones-iii/',
        description: 'Given a binary array nums and an integer k, return the maximum number of consecutive 1s in the array if you can flip at most k 0s.',
        language: 'python',
        solution: `class Solution:
    def longestOnes(self, nums: List[int], k: int) -> int:
        left = 0
        zeros = 0
        result = 0
        for right in range(len(nums)):
            if nums[right] == 0:
                zeros += 1
            while zeros > k:
                if nums[left] == 0:
                    zeros -= 1
                left += 1
            result = max(result, right - left + 1)
        return result`
      },
      {
        id: 'ms-98',
        title: 'Number of Substrings Containing All Three Characters',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/',
        description: 'Given a string s consisting only of characters a, b and c, return the number of substrings containing at least one occurrence of all these characters.',
        language: 'python',
        solution: `class Solution:
    def numberOfSubstrings(self, s: str) -> int:
        last = {'a': -1, 'b': -1, 'c': -1}
        result = 0
        for i, ch in enumerate(s):
            last[ch] = i
            result += 1 + min(last['a'], last['b'], last['c'])
        return result`
      },
      {
        id: 'ms-99',
        title: 'Binary Subarrays With Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/binary-subarrays-with-sum/',
        description: 'Given a binary array nums and an integer goal, return the number of non-empty subarrays with a sum equal to goal.',
        language: 'python',
        solution: `class Solution:
    def numSubarraysWithSum(self, nums: List[int], goal: int) -> int:
        from collections import defaultdict
        prefix = defaultdict(int)
        prefix[0] = 1
        curr_sum = 0
        result = 0
        for num in nums:
            curr_sum += num
            result += prefix[curr_sum - goal]
            prefix[curr_sum] += 1
        return result`
      },
      {
        id: 'ms-100',
        title: 'Longest Nice Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-nice-subarray/',
        description: 'Given an array nums of positive integers, a subarray is nice if the bitwise AND of every pair of elements in different positions is 0. Return the length of the longest nice subarray.',
        language: 'python',
        solution: `class Solution:
    def longestNiceSubarray(self, nums: List[int]) -> int:
        left = 0
        used_bits = 0
        result = 0
        for right in range(len(nums)):
            while used_bits & nums[right]:
                used_bits ^= nums[left]
                left += 1
            used_bits |= nums[right]
            result = max(result, right - left + 1)
        return result`
      },
    ]
};
