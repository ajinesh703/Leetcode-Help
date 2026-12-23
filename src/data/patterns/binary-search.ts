import type { Pattern } from '../../types';

export const binarySearchPattern: Pattern = {
    id: 'binary-search',
    name: 'Binary Search',
    icon: '🔍',
    description: 'Divide the search space in half at each step to efficiently find the target.',
    color: '#4ECDC4',
    problems: [
      {
        id: 'bs-1',
        title: 'Binary Search',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/binary-search/',
        description: 'Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums.',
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
        return -1`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'bs-2',
        title: 'Search in Rotated Sorted Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
        description: 'There is an integer array nums sorted in ascending order (with distinct values). Given the array after rotation, search for a target value.',
        language: 'python',
        solution: `class Solution:
    def search(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums) - 1
        while left <= right:
            mid = (left + right) // 2
            if nums[mid] == target:
                return mid
            if nums[left] <= nums[mid]:
                if nums[left] <= target < nums[mid]:
                    right = mid - 1
                else:
                    left = mid + 1
            else:
                if nums[mid] < target <= nums[right]:
                    left = mid + 1
                else:
                    right = mid - 1
        return -1`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'bs-3',
        title: 'Find Minimum in Rotated Sorted Array',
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
        return nums[left]`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'bs-4',
        title: 'Koko Eating Bananas',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/koko-eating-bananas/',
        description: 'Koko loves to eat bananas. Return the minimum integer k such that she can eat all the bananas within h hours.',
        language: 'python',
        solution: `class Solution:
    def minEatingSpeed(self, piles: List[int], h: int) -> int:
        import math
        left, right = 1, max(piles)
        while left < right:
            mid = (left + right) // 2
            hours = sum(math.ceil(p / mid) for p in piles)
            if hours <= h:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Airbnb']
      },
      {
        id: 'bs-5',
        title: 'Find Peak Element',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-peak-element/',
        description: 'A peak element is an element that is strictly greater than its neighbors. Given a 0-indexed integer array nums, find a peak element and return its index. You must write an algorithm that runs in O(log n) time.',
        language: 'python',
        solution: `class Solution:
    def findPeakElement(self, nums: List[int]) -> int:
        left, right = 0, len(nums) - 1
        while left < right:
            mid = (left + right) // 2
            if nums[mid] > nums[mid + 1]:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'bs-6',
        title: 'Search a 2D Matrix',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/search-a-2d-matrix/',
        description: 'Write an efficient algorithm that searches for a value target in an m x n integer matrix. Each row is sorted left to right, and the first integer of each row is greater than the last integer of the previous row.',
        language: 'python',
        solution: `class Solution:
    def searchMatrix(self, matrix: List[List[int]], target: int) -> bool:
        m, n = len(matrix), len(matrix[0])
        left, right = 0, m * n - 1
        while left <= right:
            mid = (left + right) // 2
            val = matrix[mid // n][mid % n]
            if val == target:
                return True
            elif val < target:
                left = mid + 1
            else:
                right = mid - 1
        return False`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'bs-7',
        title: 'First Bad Version',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/first-bad-version/',
        description: 'You are a product manager and currently leading a team to develop a new product. Unfortunately, the latest version of your product fails the quality check. Find the first bad version.',
        language: 'python',
        solution: `class Solution:
    def firstBadVersion(self, n: int) -> int:
        left, right = 1, n
        while left < right:
            mid = (left + right) // 2
            if isBadVersion(mid):
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Adobe']
      },
      {
        id: 'bs-8',
        title: 'Search Insert Position',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/search-insert-position/',
        description: 'Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.',
        language: 'python',
        solution: `class Solution:
    def searchInsert(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums) - 1
        while left <= right:
            mid = (left + right) // 2
            if nums[mid] == target:
                return mid
            elif nums[mid] < target:
                left = mid + 1
            else:
                right = mid - 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Bloomberg']
      },
      {
        id: 'bs-9',
        title: 'Find First and Last Position of Element in Sorted Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/',
        description: 'Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value. If target is not found in the array, return [-1, -1].',
        language: 'python',
        solution: `class Solution:
    def searchRange(self, nums: List[int], target: int) -> List[int]:
        def find_left(nums, target):
            left, right = 0, len(nums) - 1
            while left <= right:
                mid = (left + right) // 2
                if nums[mid] < target:
                    left = mid + 1
                else:
                    right = mid - 1
            return left

        def find_right(nums, target):
            left, right = 0, len(nums) - 1
            while left <= right:
                mid = (left + right) // 2
                if nums[mid] <= target:
                    left = mid + 1
                else:
                    right = mid - 1
            return right

        left = find_left(nums, target)
        right = find_right(nums, target)
        if left <= right and right < len(nums) and nums[left] == target:
            return [left, right]
        return [-1, -1]`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'bs-10',
        title: 'Sqrt(x)',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/sqrtx/',
        description: 'Given a non-negative integer x, return the square root of x rounded down to the nearest integer. The returned integer should be non-negative as well. You must not use any built-in exponent function or operator.',
        language: 'python',
        solution: `class Solution:
    def mySqrt(self, x: int) -> int:
        if x < 2:
            return x
        left, right = 1, x // 2
        while left <= right:
            mid = (left + right) // 2
            if mid * mid == x:
                return mid
            elif mid * mid < x:
                left = mid + 1
            else:
                right = mid - 1
        return right`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'bs-11',
        title: 'Capacity To Ship Packages Within D Days',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/',
        description: 'A conveyor belt has packages that must be shipped from one port to another within days days. Return the least weight capacity of the ship that will result in all the packages being shipped within days days.',
        language: 'python',
        solution: `class Solution:
    def shipWithinDays(self, weights: List[int], days: int) -> int:
        left, right = max(weights), sum(weights)
        while left < right:
            mid = (left + right) // 2
            day_count, curr_load = 1, 0
            for w in weights:
                if curr_load + w > mid:
                    day_count += 1
                    curr_load = 0
                curr_load += w
            if day_count <= days:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'bs-12',
        title: 'Time Based Key-Value Store',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/time-based-key-value-store/',
        description: "Design a time-based key-value data structure that can store multiple values for the same key at different time stamps and retrieve the key's value at a certain timestamp.",
        language: 'python',
        solution: `class TimeMap:
    def __init__(self):
        self.store = {}

    def set(self, key: str, value: str, timestamp: int) -> None:
        if key not in self.store:
            self.store[key] = []
        self.store[key].append((timestamp, value))

    def get(self, key: str, timestamp: int) -> str:
        if key not in self.store:
            return ""
        pairs = self.store[key]
        left, right = 0, len(pairs) - 1
        result = ""
        while left <= right:
            mid = (left + right) // 2
            if pairs[mid][0] <= timestamp:
                result = pairs[mid][1]
                left = mid + 1
            else:
                right = mid - 1
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'bs-13',
        title: 'Find in Mountain Array',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/find-in-mountain-array/',
        description: 'Given a mountain array mountainArr and an integer target, return the minimum index such that mountainArr.get(index) == target. If such an index does not exist, return -1.',
        language: 'python',
        solution: `class Solution:
    def findInMountainArray(self, target: int, mountain_arr: 'MountainArray') -> int:
        n = mountain_arr.length()

        left, right = 0, n - 1
        while left < right:
            mid = (left + right) // 2
            if mountain_arr.get(mid) < mountain_arr.get(mid + 1):
                left = mid + 1
            else:
                right = mid
        peak = left

        left, right = 0, peak
        while left <= right:
            mid = (left + right) // 2
            val = mountain_arr.get(mid)
            if val == target:
                return mid
            elif val < target:
                left = mid + 1
            else:
                right = mid - 1

        left, right = peak + 1, n - 1
        while left <= right:
            mid = (left + right) // 2
            val = mountain_arr.get(mid)
            if val == target:
                return mid
            elif val > target:
                left = mid + 1
            else:
                right = mid - 1

        return -1`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'bs-14',
        title: 'Median of Two Sorted Arrays',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/median-of-two-sorted-arrays/',
        description: 'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).',
        language: 'python',
        solution: `class Solution:
    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:
        if len(nums1) > len(nums2):
            nums1, nums2 = nums2, nums1
        m, n = len(nums1), len(nums2)
        half = (m + n) // 2
        left, right = 0, m
        while left <= right:
            i = (left + right) // 2
            j = half - i
            left1  = nums1[i - 1] if i > 0 else float('-inf')
            right1 = nums1[i]     if i < m else float('inf')
            left2  = nums2[j - 1] if j > 0 else float('-inf')
            right2 = nums2[j]     if j < n else float('inf')
            if left1 <= right2 and left2 <= right1:
                if (m + n) % 2 == 1:
                    return min(right1, right2)
                return (max(left1, left2) + min(right1, right2)) / 2
            elif left1 > right2:
                right = i - 1
            else:
                left = i + 1`,
                companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Goldman Sachs']
      },
      {
        id: 'bs-15',
        title: 'Minimum Speed to Arrive on Time',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-speed-to-arrive-on-time/',
        description: 'You are given a floating-point number hour, representing the amount of time you have to reach the office. To commute between the two cities, you must take n trains in sequential order. Return the minimum positive integer speed (in km/h) that all the trains must travel at for you to reach the office on time, or -1 if it is impossible.',
        language: 'python',
        solution: `class Solution:
    def minSpeedOnTime(self, dist: List[int], hour: float) -> int:
        import math
        if hour <= len(dist) - 1:
            return -1
        left, right = 1, 10**7
        while left < right:
            mid = (left + right) // 2
            time = sum(math.ceil(d / mid) for d in dist[:-1]) + dist[-1] / mid
            if time <= hour:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'bs-16',
        title: 'Divide Chocolate',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/divide-chocolate/',
        description: 'You have a chocolate bar consisting of chunks, each with sweetness[i] sweetness. You want to share it with k friends, so you need to cut k times. Return the maximum total sweetness of the piece with the minimum total sweetness.',
        language: 'python',
        solution: `class Solution:
    def maximizeSweetness(self, sweetness: List[int], k: int) -> int:
        left, right = min(sweetness), sum(sweetness) // (k + 1)
        while left < right:
            mid = (left + right + 1) // 2
            cuts = total = 0
            for s in sweetness:
                total += s
                if total >= mid:
                    cuts += 1
                    total = 0
            if cuts >= k + 1:
                left = mid
            else:
                right = mid - 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'bs-17',
        title: 'Find the Smallest Divisor Given a Threshold',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/',
        description: 'Given an array of integers nums and an integer threshold, find the smallest divisor such that the result of dividing all elements by it and summing them up is less than or equal to threshold.',
        language: 'python',
        solution: `class Solution:
    def smallestDivisor(self, nums: List[int], threshold: int) -> int:
        import math
        left, right = 1, max(nums)
        while left < right:
            mid = (left + right) // 2
            total = sum(math.ceil(n / mid) for n in nums)
            if total <= threshold:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'bs-18',
        title: 'Maximum Value at a Given Index in a Bounded Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-value-at-a-given-index-in-a-bounded-array/',
        description: 'Given n, index, and maxSum, construct an array such that array[index] is maximized, all values are positive integers, adjacent elements differ by at most 1, and the sum does not exceed maxSum.',
        language: 'python',
        solution: `class Solution:
    def maxValue(self, n: int, index: int, maxSum: int) -> int:
        def calc_sum(val, count):
            if val >= count:
                return (val + val - count + 1) * count // 2
            full = val * (val + 1) // 2
            remainder = count - val
            return full + remainder

        left, right = 1, maxSum
        while left < right:
            mid = (left + right + 1) // 2
            total = calc_sum(mid, index + 1) + calc_sum(mid - 1, n - index - 1)
            if total <= maxSum:
                left = mid
            else:
                right = mid - 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Adobe']
      },
      {
        id: 'bs-19',
        title: 'Split Array Largest Sum',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/split-array-largest-sum/',
        description: 'Given an integer array nums and an integer k, split nums into k non-empty subarrays such that the largest sum of any subarray is minimized. Return the minimized largest sum of the split.',
        language: 'python',
        solution: `class Solution:
    def splitArray(self, nums: List[int], k: int) -> int:
        left, right = max(nums), sum(nums)
        while left < right:
            mid = (left + right) // 2
            splits = count = 0
            for num in nums:
                count += num
                if count > mid:
                    splits += 1
                    count = num
            if splits + 1 <= k:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
      },
      {
        id: 'bs-20',
        title: 'Minimum Number of Days to Make m Bouquets',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/',
        description: 'Given an integer array bloomDay, integers m and k, return the minimum number of days to make m bouquets. Each bouquet requires k adjacent bloomed flowers. Return -1 if impossible.',
        language: 'python',
        solution: `class Solution:
    def minDays(self, bloomDay: List[int], m: int, k: int) -> int:
        if m * k > len(bloomDay):
            return -1
        def canMake(day: int) -> bool:
            bouquets = flowers = 0
            for b in bloomDay:
                if b <= day:
                    flowers += 1
                    if flowers == k:
                        bouquets += 1
                        flowers = 0
                else:
                    flowers = 0
            return bouquets >= m
        left, right = min(bloomDay), max(bloomDay)
        while left < right:
            mid = (left + right) // 2
            if canMake(mid):
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'bs-21',
        title: 'Nth Root of a Number',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/nth-root-of-a-number/',
        description: 'Given two integers n and m, find the nth root of m. If the nth root is not an integer, return -1.',
        language: 'python',
        solution: `class Solution:
    def NthRoot(self, n: int, m: int) -> int:
        left, right = 1, m
        while left <= right:
            mid = (left + right) // 2
            val = mid ** n
            if val == m:
                return mid
            elif val < m:
                left = mid + 1
            else:
                right = mid - 1
        return -1`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'bs-22',
        title: 'Find the Duplicate Number',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-duplicate-number/',
        description: 'Given an array of integers nums containing n+1 integers where each integer is in the range [1, n], return the one repeated number. You must solve it without modifying the array and using only constant extra space.',
        language: 'python',
        solution: `class Solution:
    def findDuplicate(self, nums: List[int]) -> int:
        left, right = 1, len(nums) - 1
        while left < right:
            mid = (left + right) // 2
            count = sum(1 for n in nums if n <= mid)
            if count > mid:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'bs-23',
        title: 'Count Negative Numbers in a Sorted Matrix',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/',
        description: 'Given an m x n matrix grid which is sorted in non-increasing order both row-wise and column-wise, return the number of negative numbers in grid.',
        language: 'python',
        solution: `class Solution:
    def countNegatives(self, grid: List[List[int]]) -> int:
        from bisect import bisect_left
        result = 0
        for row in grid:
            neg_start = bisect_left([-x for x in row], 1)
            result += len(row) - neg_start
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Twitter']
      },
      {
        id: 'bs-24',
        title: 'Successful Pairs of Spells and Potions',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/successful-pairs-of-spells-and-potions/',
        description: 'Given two arrays spells and potions and a long integer success, return an array where each element is the number of potions that will form a successful pair with the corresponding spell. A pair is successful if spell * potion >= success.',
        language: 'python',
        solution: `class Solution:
    def successfulPairs(self, spells: List[int], potions: List[int], success: int) -> List[int]:
        from bisect import bisect_left
        import math
        potions.sort()
        result = []
        n = len(potions)
        for spell in spells:
            min_potion = math.ceil(success / spell)
            idx = bisect_left(potions, min_potion)
            result.append(n - idx)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'bs-25',
        title: 'Random Pick with Weight',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/random-pick-with-weight/',
        description: 'Given an array w of positive integers where w[i] describes the weight of index i, implement pickIndex() which randomly picks an index in proportion to its weight.',
        language: 'python',
        solution: `class Solution:
    def __init__(self, w: List[int]):
        from itertools import accumulate
        self.prefix = list(accumulate(w))
        self.total = self.prefix[-1]

    def pickIndex(self) -> int:
        import random
        from bisect import bisect_left
        target = random.randint(1, self.total)
        return bisect_left(self.prefix, target)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'bs-26',
        title: 'Magnetic Force Between Two Balls',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/magnetic-force-between-two-balls/',
        description: 'Given an array position of n baskets and integer m balls, return the maximum minimum magnetic force between any two balls placed in the baskets.',
        language: 'python',
        solution: `class Solution:
    def maxDistance(self, position: List[int], m: int) -> int:
        position.sort()
        def canPlace(force: int) -> bool:
            count = 1
            last = position[0]
            for i in range(1, len(position)):
                if position[i] - last >= force:
                    count += 1
                    last = position[i]
                    if count == m:
                        return True
            return False
        left, right = 1, position[-1] - position[0]
        while left < right:
            mid = (left + right + 1) // 2
            if canPlace(mid):
                left = mid
            else:
                right = mid - 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'bs-27',
        title: 'Minimum Limit of Balls in a Bag',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-limit-of-balls-in-a-bag/',
        description: 'Given an integer array nums and integer maxOperations, split any bag of balls into two bags using at most maxOperations operations. Return the minimum possible penalty (maximum balls in a bag).',
        language: 'python',
        solution: `class Solution:
    def minimumSize(self, nums: List[int], maxOperations: int) -> int:
        import math
        left, right = 1, max(nums)
        while left < right:
            mid = (left + right) // 2
            ops = sum(math.ceil(n / mid) - 1 for n in nums)
            if ops <= maxOperations:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'bs-28',
        title: 'Kth Smallest Element in a Sorted Matrix',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/',
        description: 'Given an n x n matrix where each row and column is sorted in ascending order, return the kth smallest element in the matrix.',
        language: 'python',
        solution: `class Solution:
    def kthSmallest(self, matrix: List[List[int]], k: int) -> int:
        n = len(matrix)
        def countLessEqual(mid: int) -> int:
            count = 0
            row, col = n - 1, 0
            while row >= 0 and col < n:
                if matrix[row][col] <= mid:
                    count += row + 1
                    col += 1
                else:
                    row -= 1
            return count
        left, right = matrix[0][0], matrix[n-1][n-1]
        while left < right:
            mid = (left + right) // 2
            if countLessEqual(mid) >= k:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'bs-29',
        title: 'Maximum Running Time of N Computers',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-running-time-of-n-computers/',
        description: 'Given an integer n and a battery array, return the maximum number of minutes you can run n computers simultaneously using the batteries.',
        language: 'python',
        solution: `class Solution:
    def maxRunTime(self, n: int, batteries: List[int]) -> int:
        def canRun(minutes: int) -> bool:
            total = sum(min(b, minutes) for b in batteries)
            return total >= n * minutes
        left, right = 1, sum(batteries) // n
        while left < right:
            mid = (left + right + 1) // 2
            if canRun(mid):
                left = mid
            else:
                right = mid - 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
      },
      {
        id: 'bs-30',
        title: 'Find K Closest Elements',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-k-closest-elements/',
        description: 'Given a sorted integer array arr, two integers k and x, return the k closest integers to x in the array. The result should also be sorted in ascending order.',
        language: 'python',
        solution: `class Solution:
    def findClosestElements(self, arr: List[int], k: int, x: int) -> List[int]:
        left, right = 0, len(arr) - k
        while left < right:
            mid = (left + right) // 2
            if x - arr[mid] > arr[mid + k] - x:
                left = mid + 1
            else:
                right = mid
        return arr[left:left + k]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'bs-31',
        title: 'Single Element in a Sorted Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/single-element-in-a-sorted-array/',
        description: 'Given a sorted array where every element appears exactly twice except one element which appears once, find and return the single element. Your solution must run in O(log n) time.',
        language: 'python',
        solution: `class Solution:
    def singleNonDuplicate(self, nums: List[int]) -> int:
        left, right = 0, len(nums) - 1
        while left < right:
            mid = (left + right) // 2
            if mid % 2 == 1:
                mid -= 1
            if nums[mid] == nums[mid + 1]:
                left = mid + 2
            else:
                right = mid
        return nums[left]`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'bs-32',
        title: 'Minimum Time to Complete Trips',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-time-to-complete-trips/',
        description: 'Given an array time where time[i] is the time taken by the ith bus to complete one trip, and integer totalTrips, return the minimum time required to complete at least totalTrips trips.',
        language: 'python',
        solution: `class Solution:
    def minimumTime(self, time: List[int], totalTrips: int) -> int:
        left, right = 1, min(time) * totalTrips
        while left < right:
            mid = (left + right) // 2
            trips = sum(mid // t for t in time)
            if trips >= totalTrips:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Twitter']
      },
      {
        id: 'bs-33',
        title: 'Kth Missing Positive Number',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/kth-missing-positive-number/',
        description: 'Given an array arr of positive integers sorted in strictly increasing order, and an integer k, return the kth positive integer that is missing from this array.',
        language: 'python',
        solution: `class Solution:
    def findKthPositive(self, arr: List[int], k: int) -> int:
        left, right = 0, len(arr)
        while left < right:
            mid = (left + right) // 2
            if arr[mid] - (mid + 1) >= k:
                right = mid
            else:
                left = mid + 1
        return left + k`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'bs-34',
        title: 'Peak Index in a Mountain Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/peak-index-in-a-mountain-array/',
        description: 'Given a mountain array arr, return the index i such that arr[0] < arr[1] < ... < arr[i] > arr[i+1] > ... > arr[arr.length - 1]. Solve it in O(log n) time.',
        language: 'python',
        solution: `class Solution:
    def peakIndexInMountainArray(self, arr: List[int]) -> int:
        left, right = 0, len(arr) - 1
        while left < right:
            mid = (left + right) // 2
            if arr[mid] < arr[mid + 1]:
                left = mid + 1
            else:
                right = mid
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'bs-35',
        title: 'Search in Rotated Sorted Array II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array-ii/',
        description: 'Given a rotated sorted array nums which may contain duplicates and an integer target, return true if target is in nums, or false otherwise.',
        language: 'python',
        solution: `class Solution:
    def search(self, nums: List[int], target: int) -> bool:
        left, right = 0, len(nums) - 1
        while left <= right:
            mid = (left + right) // 2
            if nums[mid] == target:
                return True
            if nums[left] == nums[mid] == nums[right]:
                left += 1
                right -= 1
            elif nums[left] <= nums[mid]:
                if nums[left] <= target < nums[mid]:
                    right = mid - 1
                else:
                    left = mid + 1
            else:
                if nums[mid] < target <= nums[right]:
                    left = mid + 1
                else:
                    right = mid - 1
        return False`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'bs-36',
        title: 'Find Minimum in Rotated Sorted Array II',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/',
        description: 'Given a sorted rotated array nums that may contain duplicates, return the minimum element. You must decrease the overall operation steps as much as possible.',
        language: 'python',
        solution: `class Solution:
    def findMin(self, nums: List[int]) -> int:
        left, right = 0, len(nums) - 1
        while left < right:
            mid = (left + right) // 2
            if nums[mid] > nums[right]:
                left = mid + 1
            elif nums[mid] < nums[right]:
                right = mid
            else:
                right -= 1
        return nums[left]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'bs-37',
        title: 'Count of Range Sum',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/count-of-range-sum/',
        description: 'Given an integer array nums and two integers lower and upper, return the number of range sums that lie in [lower, upper] inclusive.',
        language: 'python',
        solution: `class Solution:
    def countRangeSum(self, nums: List[int], lower: int, upper: int) -> int:
        from sortedcontainers import SortedList
        sl = SortedList([0])
        prefix = result = 0
        for num in nums:
            prefix += num
            result += sl.bisect_right(prefix - lower) - sl.bisect_left(prefix - upper)
            sl.add(prefix)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'bs-38',
        title: 'Find Right Interval',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-right-interval/',
        description: 'Given an array of intervals, for each interval find the minimum start point of an interval such that the start point is greater than or equal to the end point of the given interval.',
        language: 'python',
        solution: `class Solution:
    def findRightInterval(self, intervals: List[List[int]]) -> List[int]:
        from bisect import bisect_left
        start_map = {s: i for i, (s, e) in enumerate(intervals)}
        starts = sorted(start_map.keys())
        result = []
        for s, e in intervals:
            idx = bisect_left(starts, e)
            if idx < len(starts):
                result.append(start_map[starts[idx]])
            else:
                result.append(-1)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'bs-39',
        title: 'Minimum Time to Repair Cars',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-time-to-repair-cars/',
        description: 'Given an integer array ranks of mechanics and an integer cars, return the minimum time to repair all cars. A mechanic with rank r takes r * n^2 minutes to repair n cars.',
        language: 'python',
        solution: `class Solution:
    def repairCars(self, ranks: List[int], cars: int) -> int:
        import math
        left, right = 1, min(ranks) * cars * cars
        while left < right:
            mid = (left + right) // 2
            total = sum(int(math.sqrt(mid // r)) for r in ranks)
            if total >= cars:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'bs-40',
        title: 'Allocate Minimum Number of Pages',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/allocate-minimum-number-of-pages/',
        description: 'Given an array of integers denoting the number of pages in n books and integer m students, allocate books to m students such that the maximum number of pages assigned to a student is minimized.',
        language: 'python',
        solution: `class Solution:
    def findPages(self, pages: List[int], m: int) -> int:
        if m > len(pages):
            return -1
        def canAllocate(mid: int) -> bool:
            students = 1
            curr = 0
            for p in pages:
                if p > mid:
                    return False
                if curr + p > mid:
                    students += 1
                    curr = p
                else:
                    curr += p
            return students <= m
        left, right = max(pages), sum(pages)
        while left < right:
            mid = (left + right) // 2
            if canAllocate(mid):
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Goldman Sachs']
      },
      {
        id: 'bs-41',
        title: 'Aggressive Cows',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/aggressive-cows/',
        description: 'Given an array of stall positions and integer k cows, place cows in stalls such that the minimum distance between any two cows is maximized. Return that maximum minimum distance.',
        language: 'python',
        solution: `class Solution:
    def aggressiveCows(self, stalls: List[int], k: int) -> int:
        stalls.sort()
        def canPlace(mid: int) -> bool:
            count = 1
            last = stalls[0]
            for i in range(1, len(stalls)):
                if stalls[i] - last >= mid:
                    count += 1
                    last = stalls[i]
                    if count == k:
                        return True
            return False
        left, right = 1, stalls[-1] - stalls[0]
        while left < right:
            mid = (left + right + 1) // 2
            if canPlace(mid):
                left = mid
            else:
                right = mid - 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'bs-42',
        title: 'Painter Partition Problem',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/painter-partition-problem/',
        description: 'Given an array boards of board lengths and integer k painters, find the minimum time to paint all boards. Each painter paints contiguous sections and takes 1 unit per board length.',
        language: 'python',
        solution: `class Solution:
    def minTime(self, boards: List[int], k: int) -> int:
        def canFinish(mid: int) -> bool:
            painters = 1
            curr = 0
            for b in boards:
                if b > mid:
                    return False
                if curr + b > mid:
                    painters += 1
                    curr = b
                else:
                    curr += b
            return painters <= k
        left, right = max(boards), sum(boards)
        while left < right:
            mid = (left + right) // 2
            if canFinish(mid):
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'bs-43',
        title: 'Minimum Cost to Make Array Equal',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-to-make-array-equal/',
        description: 'Given two arrays nums and cost, return the minimum total cost to make all elements of nums equal. The cost to change nums[i] by 1 is cost[i].',
        language: 'python',
        solution: `class Solution:
    def minCost(self, nums: List[int], cost: List[int]) -> int:
        def totalCost(target: int) -> int:
            return sum(abs(n - target) * c for n, c in zip(nums, cost))
        left, right = min(nums), max(nums)
        while left < right:
            mid = (left + right) // 2
            if totalCost(mid) <= totalCost(mid + 1):
                right = mid
            else:
                left = mid + 1
        return totalCost(left)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'bs-44',
        title: 'Maximize Minimum of Array After K Operations',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximize-the-minimum-powered-city/',
        description: 'Given an integer array nums and integer k, apply at most k operations where each operation increments any element by 1. Return the maximum possible minimum value of the array.',
        language: 'python',
        solution: `class Solution:
    def maximizeMin(self, nums: List[int], k: int) -> int:
        def canAchieve(mid: int) -> bool:
            ops = 0
            for num in nums:
                if num < mid:
                    ops += mid - num
            return ops <= k
        left, right = min(nums), min(nums) + k
        while left < right:
            mid = (left + right + 1) // 2
            if canAchieve(mid):
                left = mid
            else:
                right = mid - 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'bs-45',
        title: 'Find the Kth Largest Integer in the Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/',
        description: 'Given an array of strings nums representing integers and an integer k, return the kth largest integer in nums as a string.',
        language: 'python',
        solution: `class Solution:
    def kthLargestNumber(self, nums: List[str], k: int) -> str:
        nums.sort(key=lambda x: (len(x), x), reverse=True)
        return nums[k - 1]`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'bs-46',
        title: 'House Robber IV',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/house-robber-iv/',
        description: 'Given an integer array nums and integer k, return the minimum capability of a robber to steal from at least k houses without stealing from adjacent houses.',
        language: 'python',
        solution: `class Solution:
    def minCapability(self, nums: List[int], k: int) -> int:
        def canSteal(mid: int) -> bool:
            count = i = 0
            while i < len(nums):
                if nums[i] <= mid:
                    count += 1
                    i += 2
                else:
                    i += 1
            return count >= k
        left, right = min(nums), max(nums)
        while left < right:
            mid = (left + right) // 2
            if canSteal(mid):
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'bs-47',
        title: 'Minimum Number of Operations to Make Array Sorted',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-candies-allocated-to-k-children/',
        description: 'Given a candies array and integer k children, return the maximum number of candies each child can get if you can split any pile but not merge.',
        language: 'python',
        solution: `class Solution:
    def maximumCandies(self, candies: List[int], k: int) -> int:
        import math
        def canAllocate(mid: int) -> bool:
            if mid == 0:
                return True
            return sum(c // mid for c in candies) >= k
        left, right = 0, max(candies)
        while left < right:
            mid = (left + right + 1) // 2
            if canAllocate(mid):
                left = mid
            else:
                right = mid - 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'bs-48',
        title: 'Minimum Speed to Arrive on Time',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-speed-to-arrive-on-time/',
        description: 'Given an array dist of train distances and a float hour, return the minimum positive integer speed to reach the office on time, or -1 if impossible.',
        language: 'python',
        solution: `class Solution:
    def minSpeedOnTime(self, dist: List[int], hour: float) -> int:
        import math
        if hour <= len(dist) - 1:
            return -1
        def canReach(speed: int) -> bool:
            time = sum(math.ceil(d / speed) for d in dist[:-1]) + dist[-1] / speed
            return time <= hour
        left, right = 1, 10**7
        while left < right:
            mid = (left + right) // 2
            if canReach(mid):
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'bs-49',
        title: 'Smallest Rectangle Enclosing Black Pixels',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/smallest-rectangle-enclosing-black-pixels/',
        description: 'Given an image represented by a binary matrix where 0 is white and 1 is black, and a black pixel at (row, col), return the area of the smallest rectangle enclosing all black pixels.',
        language: 'python',
        solution: `class Solution:
    def minArea(self, image: List[List[str]], row: int, col: int) -> int:
        m, n = len(image), len(image[0])
        def hasBlackInCol(c): return any(image[r][c] == '1' for r in range(m))
        def hasBlackInRow(r): return any(image[r][c] == '1' for c in range(n))
        def searchCol(lo, hi, check):
            while lo < hi:
                mid = (lo + hi) // 2
                if check(mid): hi = mid
                else: lo = mid + 1
            return lo
        def searchRow(lo, hi, check):
            while lo < hi:
                mid = (lo + hi) // 2
                if check(mid): hi = mid
                else: lo = mid + 1
            return lo
        left  = searchCol(0, col, hasBlackInCol)
        right = searchCol(col, n, lambda c: not hasBlackInCol(c))
        top   = searchRow(0, row, hasBlackInRow)
        bot   = searchRow(row, m, lambda r: not hasBlackInRow(r))
        return (right - left) * (bot - top)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'bs-50',
        title: 'Cutting Ribbons',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/cutting-ribbons/',
        description: 'Given an integer array ribbons and integer k, return the maximum length you can cut k pieces of ribbon with equal length. Return 0 if impossible.',
        language: 'python',
        solution: `class Solution:
    def maxLength(self, ribbons: List[int], k: int) -> int:
        def canCut(length: int) -> bool:
            return sum(r // length for r in ribbons) >= k
        left, right = 1, max(ribbons)
        while left < right:
            mid = (left + right + 1) // 2
            if canCut(mid):
                left = mid
            else:
                right = mid - 1
        return left if canCut(left) else 0`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'bs-51',
        title: 'Maximum Side Length of a Square with Sum <= Threshold',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-side-length-of-a-square-with-sum-less-than-or-equal-to-threshold/',
        description: 'Given a matrix and integer threshold, return the maximum side length of a square submatrix with sum <= threshold, or 0 if there is no such square.',
        language: 'python',
        solution: `class Solution:
    def maxSideLength(self, mat: List[List[int]], threshold: int) -> int:
        m, n = len(mat), len(mat[0])
        prefix = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                prefix[i][j] = mat[i-1][j-1] + prefix[i-1][j] + prefix[i][j-1] - prefix[i-1][j-1]
        def getSum(r1, c1, r2, c2):
            return prefix[r2+1][c2+1] - prefix[r1][c2+1] - prefix[r2+1][c1] + prefix[r1][c1]
        def canAchieve(side: int) -> bool:
            for i in range(side - 1, m):
                for j in range(side - 1, n):
                    if getSum(i - side + 1, j - side + 1, i, j) <= threshold:
                        return True
            return False
        left, right = 1, min(m, n)
        result = 0
        while left <= right:
            mid = (left + right) // 2
            if canAchieve(mid):
                result = mid
                left = mid + 1
            else:
                right = mid - 1
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Goldman Sachs']
      },
      {
        id: 'bs-52',
        title: 'Kth Smallest Number in Multiplication Table',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/',
        description: 'Given three integers m, n, and k, return the kth smallest number in the m x n multiplication table.',
        language: 'python',
        solution: `class Solution:
    def findKthNumber(self, m: int, n: int, k: int) -> int:
        def countLessEqual(mid: int) -> int:
            return sum(min(mid // i, n) for i in range(1, m + 1))
        left, right = 1, m * n
        while left < right:
            mid = (left + right) // 2
            if countLessEqual(mid) >= k:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
      },
      {
        id: 'bs-53',
        title: 'Kth Smallest Prime Fraction',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/k-th-smallest-prime-fraction/',
        description: 'Given a sorted array arr of prime numbers and 1, and integer k, return the kth smallest fraction from all fractions arr[i]/arr[j] where i < j.',
        language: 'python',
        solution: `class Solution:
    def kthSmallestPrimeFraction(self, arr: List[int], k: int) -> List[int]:
        n = len(arr)
        left, right = 0.0, 1.0
        while True:
            mid = (left + right) / 2
            count = 0
            max_frac = [0, 1]
            j = 1
            for i in range(n):
                while j < n and arr[i] >= mid * arr[j]:
                    j += 1
                count += n - j
                if j < n and arr[i] * max_frac[1] > max_frac[0] * arr[j]:
                    max_frac = [arr[i], arr[j]]
            if count == k:
                return max_frac
            elif count < k:
                left = mid
            else:
                right = mid`,
                companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'bs-54',
        title: 'Swim in Rising Water',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/swim-in-rising-water/',
        description: 'Given an n x n grid where grid[i][j] is the elevation at (i,j), return the minimum time to swim from top-left to bottom-right. At time t, you can swim to any adjacent square with elevation <= t.',
        language: 'python',
        solution: `class Solution:
    def swimInWater(self, grid: List[List[int]]) -> int:
        n = len(grid)
        def canReach(t: int) -> bool:
            if grid[0][0] > t:
                return False
            visited = set()
            stack = [(0, 0)]
            visited.add((0, 0))
            while stack:
                r, c = stack.pop()
                if r == n - 1 and c == n - 1:
                    return True
                for dr, dc in [(0,1),(1,0),(0,-1),(-1,0)]:
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in visited and grid[nr][nc] <= t:
                        visited.add((nr, nc))
                        stack.append((nr, nc))
            return False
        left, right = grid[0][0], n * n - 1
        while left < right:
            mid = (left + right) // 2
            if canReach(mid):
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
      },
      {
        id: 'bs-55',
        title: 'Find the Smallest Divisor Given a Threshold II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/',
        description: 'Given an array of integers nums and integer threshold, find the smallest divisor such that the sum of divisions is <= threshold. Each division is rounded up.',
        language: 'python',
        solution: `class Solution:
    def smallestDivisor(self, nums: List[int], threshold: int) -> int:
        import math
        def getSum(d: int) -> int:
            return sum(math.ceil(n / d) for n in nums)
        left, right = 1, max(nums)
        while left < right:
            mid = (left + right) // 2
            if getSum(mid) <= threshold:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'bs-56',
        title: 'Maximum Number of Removable Characters',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-removable-characters/',
        description: 'Given strings s and p, and array removable of indices, return the maximum k such that p is still a subsequence of s after removing the first k indices in removable.',
        language: 'python',
        solution: `class Solution:
    def maximumRemovals(self, s: str, p: str, removable: List[int]) -> int:
        def isSubseq(k: int) -> bool:
            removed = set(removable[:k])
            i = j = 0
            while i < len(s) and j < len(p):
                if i not in removed and s[i] == p[j]:
                    j += 1
                i += 1
            return j == len(p)
        left, right = 0, len(removable)
        while left < right:
            mid = (left + right + 1) // 2
            if isSubseq(mid):
                left = mid
            else:
                right = mid - 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'bs-57',
        title: 'Maximum Profit From Trading Stocks',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-profit-from-trading-stocks/',
        description: 'Given arrays present and future prices of stocks and integer budget, return the maximum profit you can make by buying and selling stocks without exceeding the budget.',
        language: 'python',
        solution: `class Solution:
    def maximumProfit(self, present: List[int], future: List[int], budget: int) -> int:
        profits = sorted(
            [(future[i] - present[i], present[i])
             for i in range(len(present))
             if future[i] > present[i]],
            reverse=True
        )
        result = 0
        for profit, cost in profits:
            if budget >= cost:
                budget -= cost
                result += profit
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Goldman Sachs']
      },
      {
        id: 'bs-58',
        title: 'Find Target Indices After Sorting Array',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/find-target-indices-after-sorting-array/',
        description: 'Given an integer array nums and integer target, return a list of target indices after sorting nums in non-decreasing order.',
        language: 'python',
        solution: `class Solution:
    def targetIndices(self, nums: List[int], target: int) -> List[int]:
        from bisect import bisect_left, bisect_right
        nums.sort()
        left = bisect_left(nums, target)
        right = bisect_right(nums, target)
        return list(range(left, right))`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'bs-59',
        title: 'Minimum Time to Eat All Grains',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-time-to-eat-all-grains/',
        description: 'Given arrays hens and grains, return the minimum time for all hens to eat all grains. Each hen eats one grain per unit time and can only move one step at a time.',
        language: 'python',
        solution: `class Solution:
    def minimumTime(self, hens: List[int], grains: List[int]) -> int:
        from bisect import bisect_left
        hens.sort()
        grains.sort()
        def canFinish(t: int) -> bool:
            g = 0
            for h in hens:
                if g == len(grains):
                    break
                if grains[g] > h + t:
                    return False
                lo = grains[g]
                if lo >= h:
                    g = bisect_right(grains, h + t, g)
                else:
                    extra = h - lo
                    g = bisect_right(grains, h + t, g) if extra >= t else bisect_right(grains, max(lo + t, h + t - extra), g)
            return g >= len(grains)
        from bisect import bisect_right
        left, right = 0, max(abs(hens[-1] - grains[0]), abs(hens[0] - grains[-1])) + max(grains) - min(grains)
        while left < right:
            mid = (left + right) // 2
            if canFinish(mid):
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'bs-60',
        title: 'Maximum Number of Tasks You Can Assign',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-tasks-you-can-assign/',
        description: 'Given tasks and workers arrays and integers pills and strength, return the maximum number of tasks that can be assigned. Each worker can take a pill to increase strength by strength.',
        language: 'python',
        solution: `class Solution:
    def maxTaskAssign(self, tasks: List[int], workers: List[int], pills: int, strength: int) -> int:
        from sortedcontainers import SortedList
        tasks.sort()
        workers.sort()
        def canAssign(k: int) -> bool:
            available = SortedList(workers[len(workers) - k:])
            p = pills
            for i in range(k - 1, -1, -1):
                if available[-1] >= tasks[i]:
                    available.pop(-1)
                elif p > 0:
                    idx = available.bisect_left(tasks[i] - strength)
                    if idx < len(available):
                        available.pop(idx)
                        p -= 1
                    else:
                        return False
                else:
                    return False
            return True
        left, right = 0, min(len(tasks), len(workers))
        while left < right:
            mid = (left + right + 1) // 2
            if canAssign(mid):
                left = mid
            else:
                right = mid - 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'bs-61',
        title: 'Count Pairs Whose Sum is Less than Target',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/count-pairs-whose-sum-is-less-than-target/',
        description: 'Given an integer array nums and integer target, return the number of pairs (i, j) where i < j and nums[i] + nums[j] < target.',
        language: 'python',
        solution: `class Solution:
    def countPairs(self, nums: List[int], target: int) -> int:
        nums.sort()
        left, right = 0, len(nums) - 1
        result = 0
        while left < right:
            if nums[left] + nums[right] < target:
                result += right - left
                left += 1
            else:
                right -= 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'bs-62',
        title: 'Maximum Value of a String in an Array',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-value-of-a-string-in-an-array/',
        description: 'Given an array of alphanumeric strings strs, return the maximum value. The value of a string is its numeric value if it consists only of digits, otherwise its length.',
        language: 'python',
        solution: `class Solution:
    def maximumValue(self, strs: List[str]) -> int:
        def val(s: str) -> int:
            return int(s) if s.isdigit() else len(s)
        return max(val(s) for s in strs)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'bs-63',
        title: 'Minimum Number of Days to Disconnect Island',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/',
        description: 'Given a binary grid, return the minimum number of days to disconnect the island (make the grid have zero or more than one island) by changing 1s to 0s.',
        language: 'python',
        solution: `class Solution:
    def minDays(self, grid: List[List[int]]) -> int:
        def countIslands() -> int:
            visited = set()
            count = 0
            def dfs(r, c):
                if (r, c) in visited or not (0 <= r < len(grid)) or not (0 <= c < len(grid[0])) or grid[r][c] == 0:
                    return
                visited.add((r, c))
                for dr, dc in [(0,1),(1,0),(0,-1),(-1,0)]:
                    dfs(r + dr, c + dc)
            for i in range(len(grid)):
                for j in range(len(grid[0])):
                    if grid[i][j] == 1 and (i, j) not in visited:
                        dfs(i, j)
                        count += 1
            return count
        if countIslands() != 1:
            return 0
        for i in range(len(grid)):
            for j in range(len(grid[0])):
                if grid[i][j] == 1:
                    grid[i][j] = 0
                    if countIslands() != 1:
                        return 1
                    grid[i][j] = 1
        return 2`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'bs-64',
        title: 'Find the Distance Value Between Two Arrays',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-distance-value-between-two-arrays/',
        description: 'Given two integer arrays arr1 and arr2 and integer d, return the distance value between the two arrays. The distance is the number of elements in arr1 where no element in arr2 has absolute difference <= d.',
        language: 'python',
        solution: `class Solution:
    def findTheDistanceValue(self, arr1: List[int], arr2: List[int], d: int) -> int:
        from bisect import bisect_left, bisect_right
        arr2.sort()
        result = 0
        for x in arr1:
            lo = bisect_left(arr2, x - d)
            hi = bisect_right(arr2, x + d)
            if lo == hi:
                result += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'bs-65',
        title: 'Maximum Bags With Full Capacity of Rocks',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/',
        description: 'Given arrays capacity and rocks and integer additionalRocks, return the maximum number of bags you can fill to full capacity by distributing additionalRocks optimally.',
        language: 'python',
        solution: `class Solution:
    def maximumBags(self, capacity: List[int], rocks: List[int], additionalRocks: int) -> int:
        diff = sorted(c - r for c, r in zip(capacity, rocks))
        result = 0
        for d in diff:
            if additionalRocks >= d:
                additionalRocks -= d
                result += 1
            else:
                break
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Bloomberg']
      },
      {
        id: 'bs-66',
        title: 'Maximum Number of Integers to Choose From a Range I',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-i/',
        description: 'Given a banned integer array, integer n and integer maxSum, return the maximum number of integers you can choose from 1 to n such that no chosen integer is in banned and the sum does not exceed maxSum.',
        language: 'python',
        solution: `class Solution:
    def maxCount(self, banned: List[int], n: int, maxSum: int) -> int:
        banned_set = set(banned)
        result = curr_sum = 0
        for i in range(1, n + 1):
            if i in banned_set:
                continue
            if curr_sum + i > maxSum:
                break
            curr_sum += i
            result += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'bs-67',
        title: 'Minimum Operations to Make a Uni-Value Grid',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-operations-to-make-a-uni-value-grid/',
        description: 'Given a 2D grid and integer x, return the minimum number of operations to make all elements equal, where each operation adds or subtracts x. Return -1 if impossible.',
        language: 'python',
        solution: `class Solution:
    def minOperations(self, grid: List[List[int]], x: int) -> int:
        nums = sorted(v for row in grid for v in row)
        remainder = nums[0] % x
        if any(n % x != remainder for n in nums):
            return -1
        median = nums[len(nums) // 2]
        return sum(abs(n - median) // x for n in nums)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'bs-68',
        title: 'Maximum Total Reward Using Operations I',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-total-reward-using-operations-i/',
        description: 'Given an integer array rewardValues, return the maximum total reward you can collect. You can pick a value only if it is strictly greater than your current total reward.',
        language: 'python',
        solution: `class Solution:
    def maxTotalReward(self, rewardValues: List[int]) -> int:
        rewardValues = sorted(set(rewardValues))
        dp = {0}
        for v in rewardValues:
            dp |= {s + v for s in dp if s < v}
        return max(dp)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'bs-69',
        title: 'Minimum Absolute Difference in BST',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-absolute-difference-in-bst/',
        description: 'Given the root of a Binary Search Tree, return the minimum absolute difference between the values of any two different nodes in the tree.',
        language: 'python',
        solution: `class Solution:
    def getMinimumDifference(self, root) -> int:
        prev = None
        result = float('inf')
        def inorder(node):
            nonlocal prev, result
            if not node:
                return
            inorder(node.left)
            if prev is not None:
                result = min(result, node.val - prev)
            prev = node.val
            inorder(node.right)
        inorder(root)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'bs-70',
        title: 'Find the Longest Valid Obstacle Course at Each Position',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/',
        description: 'Given an integer array obstacles, return an array where ans[i] is the length of the longest obstacle course ending at index i, where each obstacle is at least as tall as the previous.',
        language: 'python',
        solution: `class Solution:
    def longestObstacleCourseAtEachPosition(self, obstacles: List[int]) -> List[int]:
        from bisect import bisect_right
        tails = []
        result = []
        for ob in obstacles:
            idx = bisect_right(tails, ob)
            if idx == len(tails):
                tails.append(ob)
            else:
                tails[idx] = ob
            result.append(idx + 1)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Adobe']
      },
      {
        id: 'bs-71',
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
            idx = bisect_left(tails, num)
            if idx == len(tails):
                tails.append(num)
            else:
                tails[idx] = num
        return len(tails)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'bs-72',
        title: 'Russian Doll Envelopes',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/russian-doll-envelopes/',
        description: 'Given a 2D array envelopes where envelopes[i] = [wi, hi], return the maximum number of envelopes you can Russian doll (put one inside the other).',
        language: 'python',
        solution: `class Solution:
    def maxEnvelopes(self, envelopes: List[List[int]]) -> int:
        from bisect import bisect_left
        envelopes.sort(key=lambda x: (x[0], -x[1]))
        tails = []
        for _, h in envelopes:
            idx = bisect_left(tails, h)
            if idx == len(tails):
                tails.append(h)
            else:
                tails[idx] = h
        return len(tails)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
      },
      {
        id: 'bs-73',
        title: 'Count of Smaller Numbers After Self',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/count-of-smaller-numbers-after-self/',
        description: 'Given an integer array nums, return an integer array counts where counts[i] is the number of smaller elements to the right of nums[i].',
        language: 'python',
        solution: `class Solution:
    def countSmaller(self, nums: List[int]) -> List[int]:
        from bisect import bisect_left, insort
        result = []
        sorted_list = []
        for num in reversed(nums):
            idx = bisect_left(sorted_list, num)
            result.append(idx)
            insort(sorted_list, num)
        return result[::-1]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'bs-74',
        title: 'Count of Range Sum',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/count-of-range-sum/',
        description: 'Given an integer array nums and two integers lower and upper, return the number of range sums that lie in the inclusive range [lower, upper].',
        language: 'python',
        solution: `class Solution:
    def countRangeSum(self, nums: List[int], lower: int, upper: int) -> int:
        from sortedcontainers import SortedList
        sl = SortedList([0])
        prefix = result = 0
        for num in nums:
            prefix += num
            result += sl.bisect_right(prefix - lower) - sl.bisect_left(prefix - upper)
            sl.add(prefix)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Goldman Sachs']
      },
      {
        id: 'bs-75',
        title: 'Minimum Number of Arrows to Burst Balloons',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/',
        description: 'Given a 2D array points where points[i] = [xstart, xend] represents a balloon, return the minimum number of arrows to burst all balloons.',
        language: 'python',
        solution: `class Solution:
    def findMinArrowShots(self, points: List[List[int]]) -> int:
        points.sort(key=lambda x: x[1])
        arrows = 1
        end = points[0][1]
        for start, finish in points[1:]:
            if start > end:
                arrows += 1
                end = finish
        return arrows`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'bs-76',
        title: 'Online Election',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/online-election/',
        description: 'Given arrays persons and times, implement the TopVotedCandidate class with a q(t) method that returns the person leading the election at time t.',
        language: 'python',
        solution: `class TopVotedCandidate:
    def __init__(self, persons: List[int], times: List[int]):
        from collections import defaultdict
        self.times = times
        self.leaders = []
        votes = defaultdict(int)
        leader = -1
        for p in persons:
            votes[p] += 1
            if votes[p] >= votes[leader]:
                leader = p
            self.leaders.append(leader)

    def q(self, t: int) -> int:
        from bisect import bisect_right
        idx = bisect_right(self.times, t) - 1
        return self.leaders[idx]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'bs-77',
        title: 'Maximum Sum of 3 Non-Overlapping Subarrays',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-sum-of-3-non-overlapping-subarrays/',
        description: 'Given an integer array nums and integer k, find three non-overlapping subarrays of length k with maximum sum and return their starting indices.',
        language: 'python',
        solution: `class Solution:
    def maxSumOfThreeSubarrays(self, nums: List[int], k: int) -> List[int]:
        n = len(nums)
        sums = [sum(nums[:k])]
        for i in range(1, n - k + 1):
            sums.append(sums[-1] + nums[i + k - 1] - nums[i - 1])
        left = [0] * n
        best = 0
        for i in range(n):
            if sums[i] > sums[best]:
                best = i
            left[i] = best
        right = [0] * n
        best = n - k
        for i in range(n - k, -1, -1):
            if sums[i] >= sums[best]:
                best = i
            right[i] = best
        result = [-1, -1, -1]
        for j in range(k, n - 2 * k + 1):
            l, r = left[j - k], right[j + k]
            total = sums[l] + sums[j] + sums[r]
            if result[0] == -1 or total > sums[result[0]] + sums[result[1]] + sums[result[2]]:
                result = [l, j, r]
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
      },
      {
        id: 'bs-78',
        title: 'Ways to Split Array Into Three Subarrays',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/ways-to-split-array-into-three-subarrays/',
        description: 'Given an array nums of non-negative integers, return the number of ways to split nums into three non-empty contiguous parts where sum of left <= sum of mid <= sum of right.',
        language: 'python',
        solution: `class Solution:
    def waysToSplit(self, nums: List[int]) -> int:
        from bisect import bisect_left, bisect_right
        MOD = 10**9 + 7
        n = len(nums)
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + nums[i]
        total = prefix[n]
        result = 0
        for i in range(1, n - 1):
            left_sum = prefix[i]
            if left_sum * 3 > total:
                break
            min_j = bisect_left(prefix, 2 * left_sum, i + 1, n)
            max_j = bisect_right(prefix, (total + left_sum) // 2, i + 1, n)
            result = (result + max(0, max_j - min_j)) % MOD
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'bs-79',
        title: 'Minimum Interval to Include Each Query',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-interval-to-include-each-query/',
        description: 'Given a 2D array intervals and an integer array queries, for each query return the size of the smallest interval that contains the query point, or -1 if none exists.',
        language: 'python',
        solution: `class Solution:
    def minInterval(self, intervals: List[List[int]], queries: List[int]) -> List[int]:
        import heapq
        intervals.sort()
        heap = []
        result = {}
        i = 0
        for q in sorted(queries):
            while i < len(intervals) and intervals[i][0] <= q:
                l, r = intervals[i]
                heapq.heappush(heap, (r - l + 1, r))
                i += 1
            while heap and heap[0][1] < q:
                heapq.heappop(heap)
            result[q] = heap[0][0] if heap else -1
        return [result[q] for q in queries]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'bs-80',
        title: 'Median of a Row Wise Sorted Matrix',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/median-of-a-row-wise-sorted-matrix/',
        description: 'Given a row-wise sorted matrix of odd size, return the median of the matrix.',
        language: 'python',
        solution: `class Solution:
    def matrixMedian(self, grid: List[List[int]]) -> int:
        from bisect import bisect_right
        m, n = len(grid), len(grid[0])
        lo, hi = 1, 10**6
        desired = (m * n + 1) // 2
        while lo < hi:
            mid = (lo + hi) // 2
            count = sum(bisect_right(row, mid) for row in grid)
            if count >= desired:
                hi = mid
            else:
                lo = mid + 1
        return lo`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'bs-81',
        title: 'Find K-th Smallest Pair Distance',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/find-k-th-smallest-pair-distance/',
        description: 'Given an integer array nums and integer k, return the kth smallest distance among all the pairs nums[i] and nums[j] where i < j.',
        language: 'python',
        solution: `class Solution:
    def smallestDistancePair(self, nums: List[int], k: int) -> int:
        from bisect import bisect_right
        nums.sort()
        def countPairs(mid: int) -> int:
            count = left = 0
            for right in range(len(nums)):
                while nums[right] - nums[left] > mid:
                    left += 1
                count += right - left
            return count
        left, right = 0, nums[-1] - nums[0]
        while left < right:
            mid = (left + right) // 2
            if countPairs(mid) >= k:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Goldman Sachs']
      },
      {
        id: 'bs-82',
        title: 'Minimize Max Distance to Gas Station',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimize-max-distance-to-gas-station/',
        description: 'Given an integer array stations of sorted positions and integer k, add k new gas stations to minimize the maximum distance between adjacent stations. Return the answer with 1e-6 precision.',
        language: 'python',
        solution: `class Solution:
    def minmaxGasDist(self, stations: List[int], k: int) -> float:
        def countStations(dist: float) -> int:
            return sum(int((stations[i+1] - stations[i]) / dist) for i in range(len(stations) - 1))
        lo, hi = 0.0, stations[-1] - stations[0]
        for _ in range(100):
            mid = (lo + hi) / 2
            if countStations(mid) <= k:
                hi = mid
            else:
                lo = mid
        return lo`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'bs-83',
        title: 'Split Array into Consecutive Subsequences',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/split-array-into-consecutive-subsequences/',
        description: 'Given an integer array nums sorted in non-decreasing order, return true if you can split it into one or more subsequences such that each subsequence consists of consecutive integers and has a length of at least 3.',
        language: 'python',
        solution: `class Solution:
    def isPossible(self, nums: List[int]) -> bool:
        from collections import Counter
        freq = Counter(nums)
        appendfreq = Counter()
        for num in nums:
            if freq[num] == 0:
                continue
            if appendfreq[num] > 0:
                appendfreq[num] -= 1
                appendfreq[num + 1] += 1
                freq[num] -= 1
            elif freq[num + 1] > 0 and freq[num + 2] > 0:
                freq[num] -= 1
                freq[num + 1] -= 1
                freq[num + 2] -= 1
                appendfreq[num + 3] += 1
            else:
                return False
        return True`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'bs-84',
        title: 'Maximum Distance in Arrays',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-distance-in-arrays/',
        description: 'Given a list of sorted integer arrays, return the maximum distance defined as the absolute difference between elements from two different arrays.',
        language: 'python',
        solution: `class Solution:
    def maxDistance(self, arrays: List[List[int]]) -> int:
        result = 0
        min_val = arrays[0][0]
        max_val = arrays[0][-1]
        for i in range(1, len(arrays)):
            result = max(result, abs(arrays[i][-1] - min_val), abs(max_val - arrays[i][0]))
            min_val = min(min_val, arrays[i][0])
            max_val = max(max_val, arrays[i][-1])
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Adobe']
      },
      {
        id: 'bs-85',
        title: 'Minimum Cost to Hire K Workers',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-to-hire-k-workers/',
        description: 'Given quality and wage arrays and integer k, return the minimum cost to hire exactly k workers. Each worker must be paid at least their minimum wage expectation and proportional to their quality.',
        language: 'python',
        solution: `class Solution:
    def mincostToHireWorkers(self, quality: List[int], wage: List[int], k: int) -> float:
        import heapq
        workers = sorted((w / q, q) for w, q in zip(wage, quality))
        result = float('inf')
        pool = []
        pool_sum = 0
        for ratio, q in workers:
            heapq.heappush(pool, -q)
            pool_sum += q
            if len(pool) > k:
                pool_sum += heapq.heappop(pool)
            if len(pool) == k:
                result = min(result, ratio * pool_sum)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Goldman Sachs']
      },
      {
        id: 'bs-86',
        title: 'Find Minimum Time to Finish All Jobs',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/',
        description: 'Given an integer array jobs and integer k workers, assign all jobs to workers to minimize the maximum working time of any worker.',
        language: 'python',
        solution: `class Solution:
    def minimumTimeRequired(self, jobs: List[int], k: int) -> int:
        jobs.sort(reverse=True)
        def canFinish(limit: int) -> bool:
            workers = [0] * k
            def backtrack(idx):
                if idx == len(jobs):
                    return True
                seen = set()
                for i in range(k):
                    if workers[i] in seen:
                        continue
                    if workers[i] + jobs[idx] <= limit:
                        seen.add(workers[i])
                        workers[i] += jobs[idx]
                        if backtrack(idx + 1):
                            return True
                        workers[i] -= jobs[idx]
                return False
            return backtrack(0)
        left, right = max(jobs), sum(jobs)
        while left < right:
            mid = (left + right) // 2
            if canFinish(mid):
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
      },
      {
        id: 'bs-87',
        title: 'Maximum Profit in Job Scheduling II',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-profit-in-job-scheduling/',
        description: 'Given start, end, and profit arrays, return the maximum profit by scheduling non-overlapping jobs.',
        language: 'python',
        solution: `class Solution:
    def jobScheduling(self, startTime: List[int], endTime: List[int], profit: List[int]) -> int:
        from bisect import bisect_left
        jobs = sorted(zip(endTime, startTime, profit))
        dp = [[0, 0]]
        for end, start, pro in jobs:
            idx = bisect_left(dp, [start + 1]) - 1
            if dp[idx][1] + pro > dp[-1][1]:
                dp.append([end, dp[idx][1] + pro])
        return dp[-1][1]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Airbnb', 'Uber']
      },
      {
        id: 'bs-88',
        title: 'Plates Between Candles',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/plates-between-candles/',
        description: 'Given a string s of plates and candles and queries array, for each query return the number of plates between the leftmost and rightmost candles in the query range.',
        language: 'python',
        solution: `class Solution:
    def platesBetweenCandles(self, s: str, queries: List[List[int]]) -> List[int]:
        from bisect import bisect_left, bisect_right
        n = len(s)
        candles = [i for i, c in enumerate(s) if c == '|']
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + (s[i] == '*')
        result = []
        for l, r in queries:
            lo = bisect_left(candles, l)
            hi = bisect_right(candles, r) - 1
            if lo < hi:
                left_c = candles[lo]
                right_c = candles[hi]
                result.append(prefix[right_c + 1] - prefix[left_c])
            else:
                result.append(0)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'LinkedIn']
      },
      {
        id: 'bs-90',
        title: 'Maximum Elegance of a K-Length Subsequence',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-elegance-of-a-k-length-subsequence/',
        description: 'Given a 2D array items where items[i] = [profit, category] and integer k, return the maximum elegance of a k-length subsequence. Elegance is total profit + distinct categories squared.',
        language: 'python',
        solution: `class Solution:
    def findMaximumElegance(self, items: List[List[int]], k: int) -> int:
        items.sort(key=lambda x: -x[0])
        total_profit = 0
        categories = set()
        dup_profits = []
        for i in range(k):
            p, c = items[i]
            total_profit += p
            if c in categories:
                dup_profits.append(p)
            categories.add(c)
        result = total_profit + len(categories) ** 2
        for i in range(k, len(items)):
            p, c = items[i]
            if c not in categories and dup_profits:
                total_profit -= dup_profits.pop()
                total_profit += p
                categories.add(c)
                result = max(result, total_profit + len(categories) ** 2)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'bs-91',
        title: 'Minimum Cost to Cut a Stick',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-to-cut-a-stick/',
        description: 'Given a stick of length n and an array cuts, return the minimum total cost to perform all the cuts. The cost of a cut is the length of the stick being cut.',
        language: 'python',
        solution: `class Solution:
    def minCost(self, n: int, cuts: List[int]) -> int:
        cuts = sorted([0] + cuts + [n])
        m = len(cuts)
        dp = [[0] * m for _ in range(m)]
        for diff in range(2, m):
            for i in range(m - diff):
                j = i + diff
                dp[i][j] = float('inf')
                for k in range(i + 1, j):
                    dp[i][j] = min(dp[i][j], cuts[j] - cuts[i] + dp[i][k] + dp[k][j])
        return dp[0][m - 1]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'bs-92',
        title: 'Maximum Number of Events That Can Be Attended II',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended-ii/',
        description: 'Given a 2D array events where events[i] = [startDay, endDay, value] and integer k, return the maximum sum of values of at most k non-overlapping events.',
        language: 'python',
        solution: `class Solution:
    def maxValue(self, events: List[List[int]], k: int) -> int:
        from bisect import bisect_right
        events.sort()
        n = len(events)
        starts = [e[0] for e in events]
        from functools import lru_cache
        @lru_cache(None)
        def dp(i: int, rem: int) -> int:
            if i == n or rem == 0:
                return 0
            skip = dp(i + 1, rem)
            next_i = bisect_right(starts, events[i][1])
            take = events[i][2] + dp(next_i, rem - 1)
            return max(skip, take)
        return dp(0, k)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'bs-93',
        title: 'Minimum Number of Work Sessions to Finish the Tasks',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/',
        description: 'Given an integer array tasks and integer sessionTime, return the minimum number of work sessions to finish all tasks. Each session lasts at most sessionTime.',
        language: 'python',
        solution: `class Solution:
    def minSessions(self, tasks: List[int], sessionTime: int) -> int:
        tasks.sort(reverse=True)
        n = len(tasks)
        def canFinish(k: int) -> bool:
            sessions = [0] * k
            def backtrack(idx):
                if idx == n:
                    return True
                seen = set()
                for i in range(k):
                    if sessions[i] in seen:
                        continue
                    if sessions[i] + tasks[idx] <= sessionTime:
                        seen.add(sessions[i])
                        sessions[i] += tasks[idx]
                        if backtrack(idx + 1):
                            return True
                        sessions[i] -= tasks[idx]
                return False
            return backtrack(0)
        left, right = 1, n
        while left < right:
            mid = (left + right) // 2
            if canFinish(mid):
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'bs-94',
        title: 'Maximum Number of Consecutive Values You Can Make',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/',
        description: 'Given an integer array coins of distinct values, return the maximum number of consecutive integer values starting from 0 that you can make using any combination of coins.',
        language: 'python',
        solution: `class Solution:
    def getMaximumConsecutive(self, coins: List[int]) -> int:
        coins.sort()
        result = 0
        for coin in coins:
            if coin > result + 1:
                break
            result += coin
        return result + 1`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'bs-89',
        title: 'Number of Flowers in Full Bloom',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-flowers-in-full-bloom/',
        description: 'Given a 2D array flowers where flowers[i] = [start, end] and an array people, return an array where answer[i] is the number of flowers blooming when person i arrives.',
        language: 'python',
        solution: `class Solution:
    def fullBloomFlowers(self, flowers: List[List[int]], people: List[int]) -> List[int]:
        from bisect import bisect_right, bisect_left
        starts = sorted(f[0] for f in flowers)
        ends = sorted(f[1] for f in flowers)
        return [bisect_right(starts, p) - bisect_left(ends, p) for p in people]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'bs-95',
        title: 'Maximum Score From Removing Substrings',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-score-from-removing-substrings/',
        description: 'Given a string s and integers x and y, return the maximum score from removing substrings "ab" (score x) and "ba" (score y) in any order.',
        language: 'python',
        solution: `class Solution:
    def maximumGain(self, s: str, x: int, y: int) -> int:
        def remove(s, pair, score):
            stack = []
            total = 0
            for c in s:
                if stack and stack[-1] == pair[0] and c == pair[1]:
                    stack.pop()
                    total += score
                else:
                    stack.append(c)
            return ''.join(stack), total
        result = 0
        if x > y:
            s, points = remove(s, 'ab', x)
            result += points
            s, points = remove(s, 'ba', y)
            result += points
        else:
            s, points = remove(s, 'ba', y)
            result += points
            s, points = remove(s, 'ab', x)
            result += points
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'bs-96',
        title: 'Minimum Number of Moves to Seat Everyone',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-moves-to-seat-everyone/',
        description: 'Given two integer arrays seats and students of equal length, return the minimum number of moves to seat every student. A move shifts a student by one position.',
        language: 'python',
        solution: `class Solution:
    def minMovesToSeat(self, seats: List[int], students: List[int]) -> int:
        seats.sort()
        students.sort()
        return sum(abs(s - t) for s, t in zip(seats, students))`,
        companies: ['Amazon', 'Google', 'Apple', 'Microsoft', 'Samsung']
      },
      {
        id: 'bs-97',
        title: 'Maximum Product of the Length of Two Palindromic Substrings',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-substrings/',
        description: 'Given a string s, return the maximum product of the lengths of two non-overlapping palindromic substrings of s where both have odd length.',
        language: 'python',
        solution: `class Solution:
    def maxProduct(self, s: str) -> int:
        n = len(s)
        p = [0] * n
        l = r = -1
        for i in range(n):
            k = 1 if i > r else min(p[l + r - i], r - i + 1)
            while i - k >= 0 and i + k < n and s[i - k] == s[i + k]:
                k += 1
            p[i] = k - 1
            if i + p[i] > r:
                l, r = i - p[i], i + p[i]
        left = [1] * n
        cur = 1
        for i in range(n):
            cur = max(cur, 2 * p[i] + 1)
            left[i] = cur
        right = [1] * n
        cur = 1
        for i in range(n - 1, -1, -1):
            cur = max(cur, 2 * p[i] + 1)
            right[i] = cur
        return max(left[i] * right[i + 1] for i in range(n - 1))`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Goldman Sachs']
      },
      {
        id: 'bs-98',
        title: 'Maximum Profit From Stock With Cooldown',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/',
        description: 'Given an array prices of stock prices, find the maximum profit with the restriction that after selling you must wait one day before buying again.',
        language: 'python',
        solution: `class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        hold = float('-inf')
        sold = cool = 0
        for price in prices:
            prev_sold = sold
            sold = hold + price
            hold = max(hold, cool - price)
            cool = max(cool, prev_sold)
        return max(sold, cool)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'bs-99',
        title: 'Minimum Cost For Tickets',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-for-tickets/',
        description: 'Given an array days of travel days and costs array of 1-day, 7-day, and 30-day passes, return the minimum cost to travel every day in the given list.',
        language: 'python',
        solution: `class Solution:
    def mincostTickets(self, days: List[int], costs: List[int]) -> int:
        travel = set(days)
        dp = [0] * 366
        for i in range(1, 366):
            if i not in travel:
                dp[i] = dp[i - 1]
            else:
                dp[i] = min(
                    dp[i - 1] + costs[0],
                    dp[max(0, i - 7)] + costs[1],
                    dp[max(0, i - 30)] + costs[2]
                )
        return dp[365]`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Uber']
      },
      {
        id: 'bs-100',
        title: 'Reach End of Array With Max Score',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/reach-end-of-array-with-max-score/',
        description: 'Given an integer array nums, return the maximum score to reach the last index. Score is calculated by multiplying the number of steps taken by the minimum value in those steps.',
        language: 'python',
        solution: `class Solution:
    def findMaximumScore(self, nums: List[int]) -> int:
        result = 0
        curr_max = 0
        for i in range(len(nums) - 1):
            curr_max = max(curr_max, nums[i])
            result += curr_max
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'LinkedIn']
      },
    ]
};
