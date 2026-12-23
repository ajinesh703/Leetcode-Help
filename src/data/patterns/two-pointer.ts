import type { Pattern } from '../../types';

export const twoPointerPattern: Pattern = {
    id: 'two-pointer',
    name: 'Two Pointer',
    icon: '👉👈',
    description: 'Use two pointers to traverse the array from different directions or at different speeds.',
    color: '#6C63FF',
    problems: [
      {
        id: 'tp-1',
        title: 'Two Sum II - Input Array Is Sorted',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/',
        description: 'Given a 1-indexed array of integers that is already sorted in non-decreasing order, find two numbers such that they add up to a specific target number.',
        language: 'python',
        solution: `class Solution:
    def twoSum(self, numbers: List[int], target: int) -> List[int]:
        left, right = 0, len(numbers) - 1
        while left < right:
            curr_sum = numbers[left] + numbers[right]
            if curr_sum == target:
                return [left + 1, right + 1]
            elif curr_sum < target:
                left += 1
            else:
                right -= 1
        return []`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'tp-2',
        title: '3Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/3sum/',
        description: 'Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.',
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
        return result`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Adobe']
      },
      {
        id: 'tp-3',
        title: 'Container With Most Water',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/container-with-most-water/',
        description: 'Given n non-negative integers a1, a2, ..., an, where each represents a point at coordinate (i, ai). Find two lines that together with the x-axis form a container that holds the most water.',
        language: 'python',
        solution: `class Solution:
    def maxArea(self, height: List[int]) -> int:
        left, right = 0, len(height) - 1
        max_water = 0
        while left < right:
            width = right - left
            h = min(height[left], height[right])
            max_water = max(max_water, width * h)
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return max_water`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'tp-4',
        title: 'Valid Palindrome',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/valid-palindrome/',
        description: 'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.',
        language: 'python',
        solution: `class Solution:
    def isPalindrome(self, s: str) -> bool:
        left, right = 0, len(s) - 1
        while left < right:
            while left < right and not s[left].isalnum():
                left += 1
            while left < right and not s[right].isalnum():
                right -= 1
            if s[left].lower() != s[right].lower():
                return False
            left += 1
            right -= 1
        return True`,
        companies: ['Facebook', 'Apple', 'Microsoft', 'Amazon', 'Google']
      },
      {
        id: 'tp-5',
        title: 'Trapping Rain Water',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/trapping-rain-water/',
        description: 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
        language: 'python',
        solution: `class Solution:
    def trap(self, height: List[int]) -> int:
        left, right = 0, len(height) - 1
        left_max = right_max = 0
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
        return water`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Goldman Sachs']
      },
      {
        id: 'tp-6',
        title: 'Remove Duplicates from Sorted Array',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/',
        description: 'Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. Return the number of unique elements.',
        language: 'python',
        solution: `class Solution:
    def removeDuplicates(self, nums: List[int]) -> int:
        if not nums:
            return 0
        slow = 0
        for fast in range(1, len(nums)):
            if nums[fast] != nums[slow]:
                slow += 1
                nums[slow] = nums[fast]
        return slow + 1`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Apple']
      },
      {
        id: 'tp-7',
        title: 'Move Zeroes',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/move-zeroes/',
        description: 'Given an integer array nums, move all 0s to the end of it while maintaining the relative order of the non-zero elements. You must do this in-place without making a copy of the array.',
        language: 'python',
        solution: `class Solution:
    def moveZeroes(self, nums: List[int]) -> None:
        slow = 0
        for fast in range(len(nums)):
            if nums[fast] != 0:
                nums[slow], nums[fast] = nums[fast], nums[slow]
                slow += 1`,
                companies: ['Facebook', 'Amazon', 'Google', 'Bloomberg', 'Apple']
      },
      {
        id: 'tp-8',
        title: 'Squares of a Sorted Array',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/squares-of-a-sorted-array/',
        description: 'Given an integer array nums sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.',
        language: 'python',
        solution: `class Solution:
    def sortedSquares(self, nums: List[int]) -> List[int]:
        left, right = 0, len(nums) - 1
        result = [0] * len(nums)
        pos = len(nums) - 1
        while left <= right:
            left_sq = nums[left] ** 2
            right_sq = nums[right] ** 2
            if left_sq > right_sq:
                result[pos] = left_sq
                left += 1
            else:
                result[pos] = right_sq
                right -= 1
            pos -= 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Twitter']
      },
      {
        id: 'tp-9',
        title: '4Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/4sum/',
        description: 'Given an array nums of n integers and an integer target, return an array of all the unique quadruplets [nums[a], nums[b], nums[c], nums[d]] such that their sum equals target.',
        language: 'python',
        solution: `class Solution:
    def fourSum(self, nums: List[int], target: int) -> List[List[int]]:
        nums.sort()
        result = []
        n = len(nums)
        for i in range(n - 3):
            if i > 0 and nums[i] == nums[i - 1]:
                continue
            for j in range(i + 1, n - 2):
                if j > i + 1 and nums[j] == nums[j - 1]:
                    continue
                left, right = j + 1, n - 1
                while left < right:
                    total = nums[i] + nums[j] + nums[left] + nums[right]
                    if total == target:
                        result.append([nums[i], nums[j], nums[left], nums[right]])
                        while left < right and nums[left] == nums[left + 1]:
                            left += 1
                        while left < right and nums[right] == nums[right - 1]:
                            right -= 1
                        left += 1
                        right -= 1
                    elif total < target:
                        left += 1
                    else:
                        right -= 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'tp-10',
        title: 'Sort Colors',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/sort-colors/',
        description: 'Given an array nums with n objects colored red, white, or blue (0, 1, 2), sort them in-place so that objects of the same color are adjacent, with the colors in the order red, white, and blue.',
        language: 'python',
        solution: `class Solution:
    def sortColors(self, nums: List[int]) -> None:
        low, mid, high = 0, 0, len(nums) - 1
        while mid <= high:
            if nums[mid] == 0:
                nums[low], nums[mid] = nums[mid], nums[low]
                low += 1
                mid += 1
            elif nums[mid] == 1:
                mid += 1
            else:
                nums[mid], nums[high] = nums[high], nums[mid]
                high -= 1`,
                companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Uber']
      },
      {
        id: 'tp-11',
        title: 'Minimum Size Subarray Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-size-subarray-sum/',
        description: 'Given an array of positive integers nums and a positive integer target, return the minimal length of a subarray whose sum is greater than or equal to target. If there is no such subarray, return 0 instead.',
        language: 'python',
        solution: `class Solution:
    def minSubArrayLen(self, target: int, nums: List[int]) -> int:
        left = 0
        curr_sum = 0
        min_len = float('inf')
        for right in range(len(nums)):
            curr_sum += nums[right]
            while curr_sum >= target:
                min_len = min(min_len, right - left + 1)
                curr_sum -= nums[left]
                left += 1
        return 0 if min_len == float('inf') else min_len`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'tp-12',
        title: 'Reverse String',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-string/',
        description: 'Write a function that reverses a string. The input string is given as an array of characters s. You must do this by modifying the input array in-place with O(1) extra memory.',
        language: 'python',
        solution: `class Solution:
    def reverseString(self, s: List[str]) -> None:
        left, right = 0, len(s) - 1
        while left < right:
            s[left], s[right] = s[right], s[left]
            left += 1
            right -= 1`,
            companies: ['Facebook', 'Amazon', 'Google', 'Apple', 'Microsoft']
      },
      {
        id: 'tp-13',
        title: 'Reverse Words in a String III',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-words-in-a-string-iii/',
        description: 'Given a string s, reverse the order of characters in each word within a sentence while still preserving whitespace and initial word order.',
        language: 'python',
        solution: `class Solution:
    def reverseWords(self, s: str) -> str:
        return ' '.join(word[::-1] for word in s.split())`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'tp-14',
        title: 'Boats to Save People',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/boats-to-save-people/',
        description: 'You are given an array people where people[i] is the weight of the ith person, and an infinite number of boats where each boat can carry a maximum weight of limit. Each boat carries at most two people. Return the minimum number of boats to carry every given person.',
        language: 'python',
        solution: `class Solution:
    def numRescueBoats(self, people: List[int], limit: int) -> int:
        people.sort()
        left, right = 0, len(people) - 1
        boats = 0
        while left <= right:
            if people[left] + people[right] <= limit:
                left += 1
            right -= 1
            boats += 1
        return boats`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'tp-15',
        title: 'Shortest Unsorted Continuous Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/shortest-unsorted-continuous-subarray/',
        description: 'Given an integer array nums, you need to find one continuous subarray such that if you only sort this subarray in non-decreasing order, then the whole array will be sorted in non-decreasing order. Return the shortest such subarray length.',
        language: 'python',
        solution: `class Solution:
    def findUnsortedSubarray(self, nums: List[int]) -> int:
        left, right = 0, len(nums) - 1
        while left < len(nums) - 1 and nums[left] <= nums[left + 1]:
            left += 1
        if left == len(nums) - 1:
            return 0
        while right > 0 and nums[right] >= nums[right - 1]:
            right -= 1
        sub_min = min(nums[left:right + 1])
        sub_max = max(nums[left:right + 1])
        while left > 0 and nums[left - 1] > sub_min:
            left -= 1
        while right < len(nums) - 1 and nums[right + 1] < sub_max:
            right += 1
        return right - left + 1`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'tp-16',
        title: 'Valid Palindrome II',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/valid-palindrome-ii/',
        description: 'Given a string s, return true if the string can be a palindrome after deleting at most one character from it.',
        language: 'python',
        solution: `class Solution:
    def validPalindrome(self, s: str) -> bool:
        def isPalin(l, r):
            while l < r:
                if s[l] != s[r]:
                    return False
                l += 1
                r -= 1
            return True
        left, right = 0, len(s) - 1
        while left < right:
            if s[left] != s[right]:
                return isPalin(left + 1, right) or isPalin(left, right - 1)
            left += 1
            right -= 1
        return True`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Twitter']
      },
      {
        id: 'tp-17',
        title: 'Backspace String Compare',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/backspace-string-compare/',
        description: 'Given two strings s and t, return true if they are equal when both are typed into empty text editors. # means a backspace character.',
        language: 'python',
        solution: `class Solution:
    def backspaceCompare(self, s: str, t: str) -> bool:
        i, j = len(s) - 1, len(t) - 1
        skip_s = skip_t = 0
        while i >= 0 or j >= 0:
            while i >= 0:
                if s[i] == '#':
                    skip_s += 1
                    i -= 1
                elif skip_s > 0:
                    skip_s -= 1
                    i -= 1
                else:
                    break
            while j >= 0:
                if t[j] == '#':
                    skip_t += 1
                    j -= 1
                elif skip_t > 0:
                    skip_t -= 1
                    j -= 1
                else:
                    break
            if i >= 0 and j >= 0 and s[i] != t[j]:
                return False
            if (i >= 0) != (j >= 0):
                return False
            i -= 1
            j -= 1
        return True`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Bloomberg']
      },
      {
        id: 'tp-18',
        title: 'Number of Subsequences That Satisfy the Given Sum Condition',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/',
        description: 'Given an integer array nums and an integer target, return the number of non-empty subsequences of nums such that the sum of the minimum and maximum element is less than or equal to target.',
        language: 'python',
        solution: `class Solution:
    def numSubseq(self, nums: List[int], target: int) -> int:
        MOD = 10**9 + 7
        nums.sort()
        n = len(nums)
        power = [1] * n
        for i in range(1, n):
            power[i] = power[i - 1] * 2 % MOD
        left, right = 0, n - 1
        result = 0
        while left <= right:
            if nums[left] + nums[right] <= target:
                result = (result + power[right - left]) % MOD
                left += 1
            else:
                right -= 1
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'tp-19',
        title: 'Minimum Length of String After Deleting Similar Ends',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-length-of-string-after-deleting-similar-ends/',
        description: 'Given a string s, repeatedly delete the longest prefix and suffix that share the same character. Return the minimum length of the remaining string.',
        language: 'python',
        solution: `class Solution:
    def minimumLength(self, s: str) -> int:
        left, right = 0, len(s) - 1
        while left < right and s[left] == s[right]:
            ch = s[left]
            while left <= right and s[left] == ch:
                left += 1
            while left <= right and s[right] == ch:
                right -= 1
        return right - left + 1`,
      },
      {
        id: 'tp-20',
        title: 'Maximize Distance to Closest Person',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximize-distance-to-closest-person/',
        description: 'Given a binary array seats where 1 represents a person sitting and 0 represents an empty seat, return the maximum distance to the closest person if you sit in an empty seat.',
        language: 'python',
        solution: `class Solution:
    def maxDistToClosest(self, seats: List[int]) -> int:
        left = -1
        result = 0
        n = len(seats)
        for right in range(n):
            if seats[right] == 1:
                if left == -1:
                    result = right
                else:
                    result = max(result, (right - left) // 2)
                left = right
        result = max(result, n - 1 - left)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Airbnb']
      },
      {
        id: 'tp-21',
        title: 'Largest Container',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/container-with-most-water/',
        description: 'Given n non-negative integers representing vertical lines at positions 0 to n-1, find two lines that together with the x-axis forms a container holding the most water.',
        language: 'python',
        solution: `class Solution:
    def maxArea(self, height: List[int]) -> int:
        left, right = 0, len(height) - 1
        result = 0
        while left < right:
            area = min(height[left], height[right]) * (right - left)
            result = max(result, area)
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'LinkedIn']
      },
      {
        id: 'tp-22',
        title: '3Sum Closest',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/3sum-closest/',
        description: 'Given an integer array nums and an integer target, find three integers in nums such that the sum is closest to target. Return the sum of the three integers.',
        language: 'python',
        solution: `class Solution:
    def threeSumClosest(self, nums: List[int], target: int) -> int:
        nums.sort()
        closest = float('inf')
        for i in range(len(nums) - 2):
            left, right = i + 1, len(nums) - 1
            while left < right:
                total = nums[i] + nums[left] + nums[right]
                if abs(total - target) < abs(closest - target):
                    closest = total
                if total < target:
                    left += 1
                elif total > target:
                    right -= 1
                else:
                    return total
        return closest`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'tp-23',
        title: 'Bag of Tokens',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/bag-of-tokens/',
        description: 'Given an array tokens and integer power, maximize your score by playing tokens face-up (spend power, gain score) or face-down (spend score, gain power).',
        language: 'python',
        solution: `class Solution:
    def bagOfTokensScore(self, tokens: List[int], power: int) -> int:
        tokens.sort()
        left, right = 0, len(tokens) - 1
        score = result = 0
        while left <= right:
            if power >= tokens[left]:
                power -= tokens[left]
                score += 1
                left += 1
                result = max(result, score)
            elif score > 0:
                power += tokens[right]
                score -= 1
                right -= 1
            else:
                break
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
      },
      {
        id: 'tp-24',
        title: 'Sum of Square Numbers',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/sum-of-square-numbers/',
        description: 'Given a non-negative integer c, decide whether there are two integers a and b such that a^2 + b^2 = c.',
        language: 'python',
        solution: `class Solution:
    def judgeSquareSum(self, c: int) -> bool:
        import math
        left, right = 0, int(math.sqrt(c))
        while left <= right:
            total = left * left + right * right
            if total == c:
                return True
            elif total < c:
                left += 1
            else:
                right -= 1
        return False`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'tp-25',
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
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'tp-26',
        title: 'Minimize Maximum Pair Sum in Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/',
        description: 'Given an array nums of even length n, pair up the elements and return the minimized maximum pair sum.',
        language: 'python',
        solution: `class Solution:
    def minPairSum(self, nums: List[int]) -> int:
        nums.sort()
        left, right = 0, len(nums) - 1
        result = 0
        while left < right:
            result = max(result, nums[left] + nums[right])
            left += 1
            right -= 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Apple']
      },
      {
        id: 'tp-27',
        title: 'Find K Closest Elements',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-k-closest-elements/',
        description: 'Given a sorted integer array arr, two integers k and x, return the k closest integers to x in the array sorted in ascending order.',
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
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'tp-28',
        title: 'Assign Cookies',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/assign-cookies/',
        description: 'Given arrays g (greed factors of children) and s (cookie sizes), return the maximum number of content children. A child is content if their greed factor is at most the cookie size.',
        language: 'python',
        solution: `class Solution:
    def findContentChildren(self, g: List[int], s: List[int]) -> int:
        g.sort()
        s.sort()
        child = cookie = 0
        while child < len(g) and cookie < len(s):
            if s[cookie] >= g[child]:
                child += 1
            cookie += 1
        return child`,
        companies: ['Amazon', 'Google', 'Apple', 'Facebook', 'Adobe']
      },
      {
        id: 'tp-29',
        title: 'Merge Sorted Array',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/merge-sorted-array/',
        description: 'Given two sorted integer arrays nums1 and nums2, merge nums2 into nums1 as one sorted array in-place.',
        language: 'python',
        solution: `class Solution:
    def merge(self, nums1: List[int], m: int, nums2: List[int], n: int) -> None:
        left, right = m - 1, n - 1
        pos = m + n - 1
        while left >= 0 and right >= 0:
            if nums1[left] > nums2[right]:
                nums1[pos] = nums1[left]
                left -= 1
            else:
                nums1[pos] = nums2[right]
                right -= 1
            pos -= 1
        while right >= 0:
            nums1[pos] = nums2[right]
            right -= 1
            pos -= 1`,
            companies: ['Facebook', 'Amazon', 'Microsoft', 'Google', 'Apple']
      },
      {
        id: 'tp-30',
        title: 'Long Pressed Name',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/long-pressed-name/',
        description: 'Given strings name and typed, return true if typed is a long-pressed version of name, where some characters may be repeated.',
        language: 'python',
        solution: `class Solution:
    def isLongPressedName(self, name: str, typed: str) -> bool:
        i = j = 0
        while j < len(typed):
            if i < len(name) and name[i] == typed[j]:
                i += 1
                j += 1
            elif j > 0 and typed[j] == typed[j - 1]:
                j += 1
            else:
                return False
        return i == len(name)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Twitter']
      },
      {
        id: 'tp-31',
        title: 'Remove Duplicates from Sorted Array II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/',
        description: 'Given an integer array nums sorted in non-decreasing order, remove duplicates in-place such that each unique element appears at most twice. Return the number of elements.',
        language: 'python',
        solution: `class Solution:
    def removeDuplicates(self, nums: List[int]) -> int:
        slow = 0
        for fast in range(len(nums)):
            if slow < 2 or nums[fast] != nums[slow - 2]:
                nums[slow] = nums[fast]
                slow += 1
        return slow`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Facebook', 'Bloomberg']
      },
      {
        id: 'tp-32',
        title: 'Remove Element',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/remove-element/',
        description: 'Given an integer array nums and an integer val, remove all occurrences of val in-place. Return the number of elements not equal to val.',
        language: 'python',
        solution: `class Solution:
    def removeElement(self, nums: List[int], val: int) -> int:
        slow = 0
        for fast in range(len(nums)):
            if nums[fast] != val:
                nums[slow] = nums[fast]
                slow += 1
        return slow`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'tp-33',
        title: 'Rotate Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/rotate-array/',
        description: 'Given an integer array nums, rotate the array to the right by k steps in-place.',
        language: 'python',
        solution: `class Solution:
    def rotate(self, nums: List[int], k: int) -> None:
        def reverse(left, right):
            while left < right:
                nums[left], nums[right] = nums[right], nums[left]
                left += 1
                right -= 1
        n = len(nums)
        k %= n
        reverse(0, n - 1)
        reverse(0, k - 1)
        reverse(k, n - 1)`,
        companies: ['Microsoft', 'Amazon', 'Google', 'Facebook', 'Adobe']
      },
      {
        id: 'tp-34',
        title: 'Is Subsequence',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/is-subsequence/',
        description: 'Given two strings s and t, return true if s is a subsequence of t, or false otherwise.',
        language: 'python',
        solution: `class Solution:
    def isSubsequence(self, s: str, t: str) -> bool:
        i = j = 0
        while i < len(s) and j < len(t):
            if s[i] == t[j]:
                i += 1
            j += 1
        return i == len(s)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'tp-35',
        title: 'Sentence Similarity III',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/sentence-similarity-iii/',
        description: 'Given two sentences sentence1 and sentence2, return true if one sentence can be inserted into the other to make them equal.',
        language: 'python',
        solution: `class Solution:
    def areSentencesSimilar(self, sentence1: str, sentence2: str) -> bool:
        w1, w2 = sentence1.split(), sentence2.split()
        l1, l2 = len(w1), len(w2)
        if l1 < l2:
            w1, w2 = w2, w1
            l1, l2 = l2, l1
        left = right = 0
        while left < l2 and w1[left] == w2[left]:
            left += 1
        while right < l2 and w1[l1 - 1 - right] == w2[l2 - 1 - right]:
            right += 1
        return left + right >= l2`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'tp-36',
        title: 'Reverse Words in a String',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-words-in-a-string/',
        description: 'Given an input string s, reverse the order of the words. A word is defined as a sequence of non-space characters.',
        language: 'python',
        solution: `class Solution:
    def reverseWords(self, s: str) -> str:
        words = s.split()
        left, right = 0, len(words) - 1
        while left < right:
            words[left], words[right] = words[right], words[left]
            left += 1
            right -= 1
        return ' '.join(words)`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Facebook']
      },
      {
        id: 'tp-37',
        title: 'Partition Array According to Given Pivot',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/partition-array-according-to-given-pivot/',
        description: 'Given an integer array nums and integer pivot, rearrange nums so elements less than pivot appear first, elements equal to pivot appear next, and elements greater appear last.',
        language: 'python',
        solution: `class Solution:
    def pivotArray(self, nums: List[int], pivot: int) -> List[int]:
        less = [x for x in nums if x < pivot]
        equal = [x for x in nums if x == pivot]
        greater = [x for x in nums if x > pivot]
        return less + equal + greater`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'tp-38',
        title: 'Rearrange Array Elements by Sign',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/rearrange-array-elements-by-sign/',
        description: 'Given an array nums of equal positive and negative integers, rearrange so positives and negatives alternate starting with a positive.',
        language: 'python',
        solution: `class Solution:
    def rearrangeArray(self, nums: List[int]) -> List[int]:
        result = [0] * len(nums)
        pos, neg = 0, 1
        for num in nums:
            if num > 0:
                result[pos] = num
                pos += 2
            else:
                result[neg] = num
                neg += 2
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'tp-39',
        title: 'Find the Index of the First Occurrence in a String',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/',
        description: 'Given two strings haystack and needle, return the index of the first occurrence of needle in haystack, or -1 if needle is not part of haystack.',
        language: 'python',
        solution: `class Solution:
    def strStr(self, haystack: str, needle: str) -> int:
        n, m = len(haystack), len(needle)
        left = right = 0
        while right < n:
            if haystack[right] == needle[right - left]:
                if right - left == m - 1:
                    return left
                right += 1
            else:
                left += 1
                right = left
        return -1`,
        companies: ['Facebook', 'Amazon', 'Microsoft', 'Google', 'Apple']
      },
      {
        id: 'tp-40',
        title: 'Wiggle Sort',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/wiggle-sort/',
        description: 'Given an integer array nums, reorder it in-place such that nums[0] <= nums[1] >= nums[2] <= nums[3]...',
        language: 'python',
        solution: `class Solution:
    def wiggleSort(self, nums: List[int]) -> None:
        for i in range(1, len(nums)):
            if (i % 2 == 1 and nums[i] < nums[i - 1]) or \
               (i % 2 == 0 and nums[i] > nums[i - 1]):
                nums[i], nums[i - 1] = nums[i - 1], nums[i]`,
                companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'tp-41',
        title: 'Minimum Number of Swaps to Make the String Balanced',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/',
        description: 'Given a 0-indexed string s of even length consisting of [ and ] brackets, return the minimum number of swaps to make the string balanced.',
        language: 'python',
        solution: `class Solution:
    def minSwaps(self, s: str) -> int:
        left, right = 0, len(s) - 1
        unmatched = 0
        swaps = 0
        while left < right:
            if s[left] == ']':
                while left < right and s[right] == ']':
                    right -= 1
                if left < right:
                    swaps += 1
                    right -= 1
            left += 1
        return swaps`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'tp-42',
        title: 'Interval List Intersections',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/interval-list-intersections/',
        description: 'Given two lists of closed intervals firstList and secondList, each list of intervals is pairwise disjoint and in sorted order. Return the intersection of these two interval lists.',
        language: 'python',
        solution: `class Solution:
    def intervalIntersection(self, firstList: List[List[int]], secondList: List[List[int]]) -> List[List[int]]:
        left, right = 0, 0
        result = []
        while left < len(firstList) and right < len(secondList):
            lo = max(firstList[left][0], secondList[right][0])
            hi = min(firstList[left][1], secondList[right][1])
            if lo <= hi:
                result.append([lo, hi])
            if firstList[left][1] < secondList[right][1]:
                left += 1
            else:
                right += 1
        return result`,
        companies: ['Facebook', 'Google', 'Amazon', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'tp-43',
        title: 'Minimum Common Value',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-common-value/',
        description: 'Given two integer arrays nums1 and nums2, sorted in non-decreasing order, return the minimum integer common to both arrays. If no common integer exists, return -1.',
        language: 'python',
        solution: `class Solution:
    def getCommon(self, nums1: List[int], nums2: List[int]) -> int:
        left, right = 0, 0
        while left < len(nums1) and right < len(nums2):
            if nums1[left] == nums2[right]:
                return nums1[left]
            elif nums1[left] < nums2[right]:
                left += 1
            else:
                right += 1
        return -1`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Twitter']
      },
      {
        id: 'tp-44',
        title: 'Intersection of Two Arrays II',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays-ii/',
        description: 'Given two integer arrays nums1 and nums2, return an array of their intersection. Each element in the result must appear as many times as it shows in both arrays.',
        language: 'python',
        solution: `class Solution:
    def intersect(self, nums1: List[int], nums2: List[int]) -> List[int]:
        nums1.sort()
        nums2.sort()
        left, right = 0, 0
        result = []
        while left < len(nums1) and right < len(nums2):
            if nums1[left] == nums2[right]:
                result.append(nums1[left])
                left += 1
                right += 1
            elif nums1[left] < nums2[right]:
                left += 1
            else:
                right += 1
        return result`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Apple']
      },
      {
        id: 'tp-45',
        title: 'Push Dominoes',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/push-dominoes/',
        description: 'Given a string dominoes representing the initial state of dominoes (L, R, or .), return the final state after all dominoes have fallen.',
        language: 'python',
        solution: `class Solution:
    def pushDominoes(self, dominoes: str) -> str:
        s = 'L' + dominoes + 'R'
        result = []
        left = 0
        for right in range(1, len(s)):
            if s[right] == '.':
                continue
            gap = right - left - 1
            if left > 0:
                result.append(s[left])
            if s[left] == s[right]:
                result.append(s[left] * gap)
            elif s[left] == 'L' and s[right] == 'R':
                result.append('.' * gap)
            else:
                result.append('R' * (gap // 2) + ('.' if gap % 2 else '') + 'L' * (gap // 2))
            left = right
        return ''.join(result)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Adobe']
      },
      {
        id: 'tp-46',
        title: 'Number of Zero-Filled Subarrays',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-zero-filled-subarrays/',
        description: 'Given an integer array nums, return the number of subarrays filled with 0.',
        language: 'python',
        solution: `class Solution:
    def zeroFilledSubarray(self, nums: List[int]) -> int:
        left = result = 0
        for right in range(len(nums)):
            if nums[right] != 0:
                left = right + 1
            result += right - left + 1 if nums[right] == 0 else 0
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'tp-47',
        title: 'Maximum Sum of Two Non-Overlapping Subarrays',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/',
        description: 'Given an integer array nums and two integers firstLen and secondLen, return the maximum sum of elements in two non-overlapping subarrays with lengths firstLen and secondLen.',
        language: 'python',
        solution: `class Solution:
    def maxSumTwoNoOverlap(self, nums: List[int], firstLen: int, secondLen: int) -> int:
        def solve(L: int, M: int) -> int:
            n = len(nums)
            prefix = [0] * (n + 1)
            for i in range(n):
                prefix[i + 1] = prefix[i] + nums[i]
            result = max_L = 0
            for i in range(L + M, n + 1):
                max_L = max(max_L, prefix[i - M] - prefix[i - M - L])
                result = max(result, max_L + prefix[i] - prefix[i - M])
            return result
        return max(solve(firstLen, secondLen), solve(secondLen, firstLen))`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Palantir']
      },
      {
        id: 'tp-48',
        title: 'Comparing Strings Containing Backspaces',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/backspace-string-compare/',
        description: 'Given two strings s and t that may contain backspace characters #, compare them using two pointers from the end without extra space.',
        language: 'python',
        solution: `class Solution:
    def backspaceCompare(self, s: str, t: str) -> bool:
        i, j = len(s) - 1, len(t) - 1
        skip_s = skip_t = 0
        while i >= 0 or j >= 0:
            while i >= 0:
                if s[i] == '#':
                    skip_s += 1
                    i -= 1
                elif skip_s > 0:
                    skip_s -= 1
                    i -= 1
                else:
                    break
            while j >= 0:
                if t[j] == '#':
                    skip_t += 1
                    j -= 1
                elif skip_t > 0:
                    skip_t -= 1
                    j -= 1
                else:
                    break
            if i >= 0 and j >= 0 and s[i] != t[j]:
                return False
            if (i >= 0) != (j >= 0):
                return False
            i -= 1
            j -= 1
        return True`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Bloomberg']
      },
      {
        id: 'tp-49',
        title: 'Largest Merge Of Two Strings',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/largest-merge-of-two-strings/',
        description: 'Given two strings word1 and word2, construct the largest merge by repeatedly choosing the lexicographically larger first character from either string.',
        language: 'python',
        solution: `class Solution:
    def largestMerge(self, word1: str, word2: str) -> str:
        left, right = 0, 0
        result = []
        while left < len(word1) and right < len(word2):
            if word1[left:] >= word2[right:]:
                result.append(word1[left])
                left += 1
            else:
                result.append(word2[right])
                right += 1
        result.append(word1[left:])
        result.append(word2[right:])
        return ''.join(result)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'tp-50',
        title: 'Shortest Distance to a Character',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/shortest-distance-to-a-character/',
        description: 'Given a string s and a character c, return an array of integers representing the shortest distance from each index in s to the character c.',
        language: 'python',
        solution: `class Solution:
    def shortestToChar(self, s: str, c: str) -> List[int]:
        n = len(s)
        result = [n] * n
        left = -n
        for i in range(n):
            if s[i] == c:
                left = i
            result[i] = min(result[i], abs(i - left))
        right = 2 * n
        for i in range(n - 1, -1, -1):
            if s[i] == c:
                right = i
            result[i] = min(result[i], abs(i - right))
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'tp-51',
        title: 'Partition Labels',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/partition-labels/',
        description: 'Given a string s, partition it into as many parts as possible so that each letter appears in at most one part. Return a list of integers representing the size of these parts.',
        language: 'python',
        solution: `class Solution:
    def partitionLabels(self, s: str) -> List[int]:
        last = {c: i for i, c in enumerate(s)}
        left = right = 0
        result = []
        for i, c in enumerate(s):
            right = max(right, last[c])
            if i == right:
                result.append(right - left + 1)
                left = right + 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'tp-52',
        title: 'Expressive Words',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/expressive-words/',
        description: 'Given a string s and an array of query words, return the number of words that are stretchy. A word is stretchy if it can be made equal to s by extending groups of letters to have length 3 or more.',
        language: 'python',
        solution: `class Solution:
    def expressiveWords(self, s: str, words: List[str]) -> int:
        def isStretchy(s: str, w: str) -> bool:
            i, j = 0, 0
            while i < len(s) and j < len(w):
                if s[i] != w[j]:
                    return False
                left_s, left_w = i, j
                while i < len(s) and s[i] == s[left_s]:
                    i += 1
                while j < len(w) and w[j] == w[left_w]:
                    j += 1
                cnt_s = i - left_s
                cnt_w = j - left_w
                if cnt_s < cnt_w or (cnt_s < 3 and cnt_s != cnt_w):
                    return False
            return i == len(s) and j == len(w)
        return sum(isStretchy(s, w) for w in words)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Uber', 'Airbnb']
      },
      {
        id: 'tp-53',
        title: 'Find the Closest Palindrome',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-closest-palindrome/',
        description: 'Given a string n representing an integer, return the closest integer that is a palindrome. If there is a tie, return the smaller one.',
        language: 'python',
        solution: `class Solution:
    def nearestPalindromic(self, n: str) -> str:
        length = len(n)
        candidates = set()
        candidates.add('9' * (length - 1))
        candidates.add('1' + '0' * (length - 1) + '1')
        prefix = int(n[:(length + 1) // 2])
        for diff in [-1, 0, 1]:
            p = str(prefix + diff)
            if length % 2 == 0:
                candidate = p + p[::-1]
            else:
                candidate = p + p[-2::-1]
            candidates.add(candidate)
        candidates.discard(n)
        num = int(n)
        return min(candidates, key=lambda x: (abs(int(x) - num), int(x)))`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'tp-54',
        title: 'Missing Ranges',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/missing-ranges/',
        description: 'Given a sorted integer array nums and two integers lower and upper, return the shortest list of ranges that exactly covers all the missing numbers in the range [lower, upper].',
        language: 'python',
        solution: `class Solution:
    def findMissingRanges(self, nums: List[int], lower: int, upper: int) -> List[List[int]]:
        result = []
        left = lower
        for i in range(len(nums) + 1):
            right = nums[i] if i < len(nums) else upper + 1
            if left < right:
                result.append([left, right - 1])
            left = right + 1
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'tp-55',
        title: 'Count Vowel Substrings of a String',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/count-vowel-substrings-of-a-string/',
        description: 'Given a string word, return the number of vowel substrings in word. A substring is a vowel substring if it only consists of vowels (a, e, i, o, u) and all five vowels appear in it.',
        language: 'python',
        solution: `class Solution:
    def countVowelSubstrings(self, word: str) -> int:
        vowels = set('aeiou')
        result = 0
        n = len(word)
        for i in range(n):
            seen = set()
            for j in range(i, n):
                if word[j] not in vowels:
                    break
                seen.add(word[j])
                if len(seen) == 5:
                    result += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'tp-56',
        title: 'Reverse Only Letters',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-only-letters/',
        description: 'Given a string s, reverse the string according to the following rules: all characters that are not English letters remain in the same position, and all English letters reverse their positions.',
        language: 'python',
        solution: `class Solution:
    def reverseOnlyLetters(self, s: str) -> str:
        s = list(s)
        left, right = 0, len(s) - 1
        while left < right:
            while left < right and not s[left].isalpha():
                left += 1
            while left < right and not s[right].isalpha():
                right -= 1
            s[left], s[right] = s[right], s[left]
            left += 1
            right -= 1
        return ''.join(s)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'tp-57',
        title: 'Array With Elements Not Equal to Average of Neighbors',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/array-with-elements-not-equal-to-average-of-neighbors/',
        description: 'Given a 0-indexed array nums of distinct integers, rearrange the elements so that no element is equal to the average of its neighbors.',
        language: 'python',
        solution: `class Solution:
    def rearrangeArray(self, nums: List[int]) -> List[int]:
        nums.sort()
        left, right = 0, len(nums) - 1
        result = []
        while left <= right:
            result.append(nums[left])
            if left != right:
                result.append(nums[right])
            left += 1
            right -= 1
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'tp-58',
        title: 'Sort Array By Parity',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/sort-array-by-parity/',
        description: 'Given an integer array nums, move all the even integers at the beginning of the array followed by all the odd integers. Return any array that satisfies this condition.',
        language: 'python',
        solution: `class Solution:
    def sortArrayByParity(self, nums: List[int]) -> List[int]:
        left, right = 0, len(nums) - 1
        while left < right:
            while left < right and nums[left] % 2 == 0:
                left += 1
            while left < right and nums[right] % 2 == 1:
                right -= 1
            if left < right:
                nums[left], nums[right] = nums[right], nums[left]
                left += 1
                right -= 1
        return nums`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Bloomberg']
      },
      {
        id: 'tp-59',
        title: 'Sort Array By Parity II',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/sort-array-by-parity-ii/',
        description: 'Given an array nums of integers where half are odd and half are even, sort the array so that whenever nums[i] is odd, i is odd, and whenever nums[i] is even, i is even.',
        language: 'python',
        solution: `class Solution:
    def sortArrayByParityII(self, nums: List[int]) -> List[int]:
        left, right = 0, 1
        n = len(nums)
        while left < n and right < n:
            while left < n and nums[left] % 2 == 0:
                left += 2
            while right < n and nums[right] % 2 == 1:
                right += 2
            if left < n and right < n:
                nums[left], nums[right] = nums[right], nums[left]
                left += 2
                right += 2
        return nums`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Samsung']
      },
      {
        id: 'tp-60',
        title: 'Flipping an Image',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/flipping-an-image/',
        description: 'Given an n x n binary matrix image, flip the image horizontally, then invert it, and return the resulting image.',
        language: 'python',
        solution: `class Solution:
    def flipAndInvertImage(self, image: List[List[int]]) -> List[List[int]]:
        for row in image:
            left, right = 0, len(row) - 1
            while left <= right:
                if row[left] == row[right]:
                    row[left] ^= 1
                    row[right] ^= 1
                left += 1
                right -= 1
        return image`,
        companies: ['Amazon', 'Google', 'Apple', 'Facebook', 'Twitter']
      },
      {
        id: 'tp-61',
        title: 'Reverse Vowels of a String',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-vowels-of-a-string/',
        description: 'Given a string s, reverse only all the vowels in the string and return it.',
        language: 'python',
        solution: `class Solution:
    def reverseVowels(self, s: str) -> str:
        vowels = set('aeiouAEIOU')
        s = list(s)
        left, right = 0, len(s) - 1
        while left < right:
            while left < right and s[left] not in vowels:
                left += 1
            while left < right and s[right] not in vowels:
                right -= 1
            if left < right:
                s[left], s[right] = s[right], s[left]
                left += 1
                right -= 1
        return ''.join(s)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Uber']
      },
      {
        id: 'tp-62',
        title: 'Three Way Partition',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/sort-colors/',
        description: 'Given an array nums and a value pivot, partition the array into three sections: elements less than pivot, elements equal to pivot, and elements greater than pivot using Dutch National Flag algorithm.',
        language: 'python',
        solution: `class Solution:
    def threeWayPartition(self, nums: List[int], pivot: int) -> List[int]:
        low, mid, high = 0, 0, len(nums) - 1
        while mid <= high:
            if nums[mid] < pivot:
                nums[low], nums[mid] = nums[mid], nums[low]
                low += 1
                mid += 1
            elif nums[mid] == pivot:
                mid += 1
            else:
                nums[mid], nums[high] = nums[high], nums[mid]
                high -= 1
        return nums`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Uber']
      },
      {
        id: 'tp-63',
        title: 'Palindrome II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/valid-palindrome-iii/',
        description: 'Given a string s and an integer k, return true if s is a k-palindrome. A k-palindrome transforms into a palindrome by removing at most k characters.',
        language: 'python',
        solution: `class Solution:
    def isValidPalindrome(self, s: str, k: int) -> bool:
        n = len(s)
        dp = [[0] * n for _ in range(n)]
        for i in range(n - 2, -1, -1):
            for j in range(i + 1, n):
                if s[i] == s[j]:
                    dp[i][j] = dp[i + 1][j - 1]
                else:
                    dp[i][j] = min(dp[i + 1][j], dp[i][j - 1]) + 1
        return dp[0][n - 1] <= k`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'tp-64',
        title: 'Swap Adjacent in LR String',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/swap-adjacent-in-lr-string/',
        description: 'Given two strings start and end of equal length containing L, R, and X, return true if start can be transformed into end by swapping LX to XL or XR to RX any number of times.',
        language: 'python',
        solution: `class Solution:
    def canTransform(self, start: str, end: str) -> bool:
        n = len(start)
        i = j = 0
        while i < n and j < n:
            while i < n and start[i] == 'X':
                i += 1
            while j < n and end[j] == 'X':
                j += 1
            if i == n and j == n:
                return True
            if i == n or j == n:
                return False
            if start[i] != end[j]:
                return False
            if start[i] == 'L' and i < j:
                return False
            if start[i] == 'R' and i > j:
                return False
            i += 1
            j += 1
        return True`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'tp-65',
        title: 'Number of Pairs of Interchangeable Rectangles',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/',
        description: 'Given a 2D array rectangles where rectangles[i] = [widthi, heighti], return the number of pairs of interchangeable rectangles. Two rectangles are interchangeable if they have the same width-to-height ratio.',
        language: 'python',
        solution: `class Solution:
    def interchangeableRectangles(self, rectangles: List[List[int]]) -> int:
        from math import gcd
        from collections import defaultdict
        ratio_count = defaultdict(int)
        result = 0
        for w, h in rectangles:
            g = gcd(w, h)
            ratio = (w // g, h // g)
            result += ratio_count[ratio]
            ratio_count[ratio] += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'tp-66',
        title: 'Find K-th Smallest Pair Distance',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/find-k-th-smallest-pair-distance/',
        description: 'Given an integer array nums and integer k, return the kth smallest distance among all pairs nums[i] and nums[j] where i < j.',
        language: 'python',
        solution: `class Solution:
    def smallestDistancePair(self, nums: List[int], k: int) -> int:
        nums.sort()
        def countPairs(mid: int) -> int:
            left = result = 0
            for right in range(len(nums)):
                while nums[right] - nums[left] > mid:
                    left += 1
                result += right - left
            return result
        left, right = 0, nums[-1] - nums[0]
        while left < right:
            mid = (left + right) // 2
            if countPairs(mid) >= k:
                right = mid
            else:
                left = mid + 1
        return left`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'tp-67',
        title: 'Merge Intervals',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/merge-intervals/',
        description: 'Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals and return an array of the non-overlapping intervals.',
        language: 'python',
        solution: `class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        intervals.sort(key=lambda x: x[0])
        result = [intervals[0]]
        for start, end in intervals[1:]:
            if start <= result[-1][1]:
                result[-1][1] = max(result[-1][1], end)
            else:
                result.append([start, end])
        return result`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'tp-68',
        title: 'Insert Interval',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/insert-interval/',
        description: 'Given an array of non-overlapping intervals sorted by start time and a new interval, insert the new interval and merge if necessary. Return the resulting array of intervals.',
        language: 'python',
        solution: `class Solution:
    def insert(self, intervals: List[List[int]], newInterval: List[int]) -> List[List[int]]:
        result = []
        i = 0
        n = len(intervals)
        while i < n and intervals[i][1] < newInterval[0]:
            result.append(intervals[i])
            i += 1
        while i < n and intervals[i][0] <= newInterval[1]:
            newInterval[0] = min(newInterval[0], intervals[i][0])
            newInterval[1] = max(newInterval[1], intervals[i][1])
            i += 1
        result.append(newInterval)
        while i < n:
            result.append(intervals[i])
            i += 1
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'tp-69',
        title: 'Non-overlapping Intervals',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/non-overlapping-intervals/',
        description: 'Given an array of intervals, return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.',
        language: 'python',
        solution: `class Solution:
    def eraseOverlapIntervals(self, intervals: List[List[int]]) -> int:
        intervals.sort(key=lambda x: x[1])
        result = 0
        prev_end = float('-inf')
        for start, end in intervals:
            if start >= prev_end:
                prev_end = end
            else:
                result += 1
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'tp-70',
        title: 'Meeting Rooms II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/meeting-rooms-ii/',
        description: 'Given an array of meeting time intervals where intervals[i] = [starti, endi], return the minimum number of conference rooms required.',
        language: 'python',
        solution: `class Solution:
    def minMeetingRooms(self, intervals: List[List[int]]) -> int:
        starts = sorted(i[0] for i in intervals)
        ends = sorted(i[1] for i in intervals)
        left, right = 0, 0
        rooms = result = 0
        while left < len(intervals):
            if starts[left] < ends[right]:
                rooms += 1
                left += 1
            else:
                rooms -= 1
                right += 1
            result = max(result, rooms)
        return result`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Airbnb']
      },
      {
        id: 'tp-71',
        title: 'Car Fleet',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/car-fleet/',
        description: 'Given a target distance, and arrays position and speed of n cars, return the number of car fleets that will arrive at the destination. A fleet is a group of cars that travel together at the same speed.',
        language: 'python',
        solution: `class Solution:
    def carFleet(self, target: int, position: List[int], speed: List[int]) -> int:
        pairs = sorted(zip(position, speed), reverse=True)
        stack = []
        for pos, spd in pairs:
            time = (target - pos) / spd
            if not stack or time > stack[-1]:
                stack.append(time)
        return len(stack)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Apple']
      },
      {
        id: 'tp-72',
        title: 'Maximum Number of Visible People in a Queue',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-visible-people-in-a-queue/',
        description: 'Given an array heights of distinct integers representing people standing in a queue, return an array where answer[i] is the number of people the ith person can see to their right.',
        language: 'python',
        solution: `class Solution:
    def canSeePersonsCount(self, heights: List[int]) -> List[int]:
        stack = []
        result = [0] * len(heights)
        for i in range(len(heights) - 1, -1, -1):
            count = 0
            while stack and heights[i] > stack[-1]:
                stack.pop()
                count += 1
            if stack:
                count += 1
            result[i] = count
            stack.append(heights[i])
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'tp-73',
        title: 'Minimum Time Visiting All Points',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-time-visiting-all-points/',
        description: 'Given an array points where points[i] = [xi, yi], return the minimum time in seconds to visit all the points in order. You can move one step in any direction per second.',
        language: 'python',
        solution: `class Solution:
    def minTimeToVisitAllPoints(self, points: List[List[int]]) -> int:
        result = 0
        for i in range(1, len(points)):
            x1, y1 = points[i - 1]
            x2, y2 = points[i]
            result += max(abs(x2 - x1), abs(y2 - y1))
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'tp-74',
        title: 'Maximum Product of Two Elements in an Array',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array/',
        description: 'Given an integer array nums, choose two different indices i and j and return the maximum value of (nums[i]-1)*(nums[j]-1).',
        language: 'python',
        solution: `class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        nums.sort()
        return (nums[-1] - 1) * (nums[-2] - 1)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'tp-75',
        title: 'Largest Perimeter Triangle',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/largest-perimeter-triangle/',
        description: 'Given an integer array nums, return the largest perimeter of a triangle with a non-zero area, formed from three of these lengths. If impossible, return 0.',
        language: 'python',
        solution: `class Solution:
    def largestPerimeter(self, nums: List[int]) -> int:
        nums.sort(reverse=True)
        left, right = 1, 2
        while right < len(nums):
            if nums[left - 1] < nums[left] + nums[right]:
                return nums[left - 1] + nums[left] + nums[right]
            left += 1
            right += 1
        return 0`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'tp-76',
        title: 'Score After Flipping Matrix',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/score-after-flipping-matrix/',
        description: 'Given an m x n binary matrix grid, you can toggle any row or column. Return the highest possible score after making any number of moves. The score is the sum of integers represented by each row in binary.',
        language: 'python',
        solution: `class Solution:
    def matrixScore(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        for row in grid:
            if row[0] == 0:
                for j in range(n):
                    row[j] ^= 1
        result = 0
        for j in range(n):
            ones = sum(grid[i][j] for i in range(m))
            result += max(ones, m - ones) * (1 << (n - j - 1))
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Twitter']
      },
      {
        id: 'tp-77',
        title: 'Minimum Number of Moves to Seat Everyone',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-moves-to-seat-everyone/',
        description: 'Given two arrays seats and students of equal length, return the minimum number of moves required so that each student is seated. A move shifts a student by one position.',
        language: 'python',
        solution: `class Solution:
    def minMovesToSeat(self, seats: List[int], students: List[int]) -> int:
        seats.sort()
        students.sort()
        left, right = 0, 0
        result = 0
        while left < len(seats) and right < len(students):
            result += abs(seats[left] - students[right])
            left += 1
            right += 1
        return result`,
        companies: ['Amazon', 'Google', 'Apple', 'Microsoft', 'Samsung']
      },
      {
        id: 'tp-78',
        title: 'Optimal Partition of String',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/optimal-partition-of-string/',
        description: 'Given a string s, partition it into the minimum number of substrings such that each substring contains no duplicate characters. Return the minimum number of substrings.',
        language: 'python',
        solution: `class Solution:
    def partitionString(self, s: str) -> int:
        seen = set()
        result = 1
        for c in s:
            if c in seen:
                result += 1
                seen = set()
            seen.add(c)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'tp-79',
        title: 'Maximum Distance Between a Pair of Values',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/',
        description: 'Given two non-increasing integer arrays nums1 and nums2, return the maximum value of j - i such that i <= j and nums1[i] <= nums2[j].',
        language: 'python',
        solution: `class Solution:
    def maxDistance(self, nums1: List[int], nums2: List[int]) -> int:
        left, right = 0, 0
        result = 0
        while left < len(nums1) and right < len(nums2):
            if nums1[left] <= nums2[right]:
                result = max(result, right - left)
                right += 1
            else:
                left += 1
                if left > right:
                    right = left
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'tp-80',
        title: 'Shortest Distance After Road Addition Queries I',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/shortest-distance-after-road-addition-queries-i/',
        description: 'Given an integer n and a 2D array queries where queries[i] = [ui, vi] adds a road from ui to vi, return an array where answer[i] is the minimum number of roads to travel from 0 to n-1 after the ith query.',
        language: 'python',
        solution: `class Solution:
    def shortestDistanceAfterQueries(self, n: int, queries: List[List[int]]) -> List[int]:
        from collections import deque
        graph = {i: [i + 1] for i in range(n - 1)}
        def bfs() -> int:
            queue = deque([0])
            visited = {0}
            dist = 0
            while queue:
                for _ in range(len(queue)):
                    node = queue.popleft()
                    if node == n - 1:
                        return dist
                    for nei in graph.get(node, []):
                        if nei not in visited:
                            visited.add(nei)
                            queue.append(nei)
                dist += 1
            return -1
        result = []
        for u, v in queries:
            graph[u].append(v)
            result.append(bfs())
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'tp-81',
        title: 'String Compression',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/string-compression/',
        description: 'Given an array of characters chars, compress it in-place using the following algorithm: begin with an empty string s. For each group of consecutive repeating characters, append the character and the count if count > 1. Return the new length of the array.',
        language: 'python',
        solution: `class Solution:
    def compress(self, chars: List[str]) -> int:
        left = write = 0
        while left < len(chars):
            right = left
            while right < len(chars) and chars[right] == chars[left]:
                right += 1
            chars[write] = chars[left]
            write += 1
            count = right - left
            if count > 1:
                for c in str(count):
                    chars[write] = c
                    write += 1
            left = right
        return write`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'tp-82',
        title: 'Minimum Operations to Make Binary Array Elements Equal to One I',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-i/',
        description: 'Given a binary array nums, in one operation you can flip 3 consecutive elements. Return the minimum number of operations to make all elements equal to 1, or -1 if impossible.',
        language: 'python',
        solution: `class Solution:
    def minOperations(self, nums: List[int]) -> int:
        result = 0
        for i in range(len(nums) - 2):
            if nums[i] == 0:
                nums[i] ^= 1
                nums[i + 1] ^= 1
                nums[i + 2] ^= 1
                result += 1
        return result if all(n == 1 for n in nums) else -1`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'tp-83',
        title: 'Minimum Operations to Make Binary Array Elements Equal to One II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-ii/',
        description: 'Given a binary array nums, in one operation you can flip all elements from index i to the end. Return the minimum number of operations to make all elements equal to 1.',
        language: 'python',
        solution: `class Solution:
    def minOperations(self, nums: List[int]) -> int:
        result = 0
        flip = 0
        for num in nums:
            curr = num ^ flip
            if curr == 0:
                result += 1
                flip ^= 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
    ]
};
