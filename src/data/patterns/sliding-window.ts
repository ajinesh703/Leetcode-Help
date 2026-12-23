import type { Pattern } from '../../types';

export const slidingWindowPattern: Pattern = {
    id: 'sliding-window',
    name: 'Sliding Window',
    icon: '🪟',
    description: 'Maintain a window of elements and slide it across the array to find optimal subarrays.',
    color: '#FF6B6B',
    problems: [
      {
        id: 'sw-1',
        title: 'Best Time to Buy and Sell Stock',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
        description: 'You are given an array prices where prices[i] is the price of a given stock on the ith day. Maximize your profit by choosing a single day to buy and a single day to sell.',
        language: 'python',
        solution: `class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        min_price = float('inf')
        max_profit = 0
        for price in prices:
            min_price = min(min_price, price)
            max_profit = max(max_profit, price - min_price)
        return max_profit`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Goldman Sachs']
      },
      {
        id: 'sw-2',
        title: 'Longest Substring Without Repeating Characters',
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
        return max_len`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'sw-3',
        title: 'Minimum Window Substring',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-window-substring/',
        description: 'Given two strings s and t, return the minimum window substring of s such that every character in t is included in the window.',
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
                if not end or right - left <= end - start:
                    start, end = left, right
                need[s[left]] += 1
                missing += 1
                left += 1
        return s[start:end]`,
        companies: ['Facebook', 'Google', 'Amazon', 'Microsoft', 'Uber']
      },
      {
        id: 'sw-4',
        title: 'Longest Repeating Character Replacement',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-repeating-character-replacement/',
        description: 'You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character at most k times.',
        language: 'python',
        solution: `class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        count = {}
        left = max_count = result = 0
        for right in range(len(s)):
            count[s[right]] = count.get(s[right], 0) + 1
            max_count = max(max_count, count[s[right]])
            if (right - left + 1) - max_count > k:
                count[s[left]] -= 1
                left += 1
            result = max(result, right - left + 1)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Snapchat']
      },
      {
        id: 'sw-5',
        title: 'Maximum Average Subarray I',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-average-subarray-i/',
        description: 'You are given an integer array nums consisting of n elements, and an integer k. Find a contiguous subarray whose length is equal to k that has the maximum average value and return this value.',
        language: 'python',
        solution: `class Solution:
    def findMaxAverage(self, nums: List[int], k: int) -> float:
        window_sum = sum(nums[:k])
        max_sum = window_sum
        for i in range(k, len(nums)):
            window_sum += nums[i] - nums[i - k]
            max_sum = max(max_sum, window_sum)
        return max_sum / k`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'sw-6',
        title: 'Permutation in String',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/permutation-in-string/',
        description: "Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise. In other words, return true if one of s1's permutations is a substring of s2.",
        language: 'python',
        solution: `class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        from collections import Counter
        if len(s1) > len(s2):
            return False
        need = Counter(s1)
        window = Counter(s2[:len(s1)])
        if window == need:
            return True
        for i in range(len(s1), len(s2)):
            window[s2[i]] += 1
            left_char = s2[i - len(s1)]
            window[left_char] -= 1
            if window[left_char] == 0:
                del window[left_char]
            if window == need:
                return True
        return False`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'sw-7',
        title: 'Sliding Window Maximum',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/sliding-window-maximum/',
        description: 'You are given an array of integers nums, there is a sliding window of size k which is moving from the very left of the array to the very right. Each time the sliding window moves right by one position, return the max sliding window.',
        language: 'python',
        solution: `class Solution:
    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:
        from collections import deque
        dq = deque()
        result = []
        for i, num in enumerate(nums):
            while dq and dq[0] < i - k + 1:
                dq.popleft()
            while dq and nums[dq[-1]] < num:
                dq.pop()
            dq.append(i)
            if i >= k - 1:
                result.append(nums[dq[0]])
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'sw-8',
        title: 'Fruits Into Baskets',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/fruit-into-baskets/',
        description: 'You are visiting a farm that has a single row of fruit trees. You only have two baskets, and each basket can only hold a single type of fruit. Return the maximum number of fruits you can pick.',
        language: 'python',
        solution: `class Solution:
    def totalFruit(self, fruits: List[int]) -> int:
        from collections import defaultdict
        basket = defaultdict(int)
        left = result = 0
        for right in range(len(fruits)):
            basket[fruits[right]] += 1
            while len(basket) > 2:
                basket[fruits[left]] -= 1
                if basket[fruits[left]] == 0:
                    del basket[fruits[left]]
                left += 1
            result = max(result, right - left + 1)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'LinkedIn']
      },
      {
        id: 'sw-9',
        title: 'Count Number of Nice Subarrays',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/count-number-of-nice-subarrays/',
        description: 'Given an array of integers nums and an integer k, a continuous subarray is called nice if there are exactly k odd numbers in it. Return the number of nice sub-arrays.',
        language: 'python',
        solution: `class Solution:
    def numberOfSubarrays(self, nums: List[int], k: int) -> int:
        def atMost(goal: int) -> int:
            count = left = result = 0
            for right in range(len(nums)):
                count += nums[right] % 2
                while count > goal:
                    count -= nums[left] % 2
                    left += 1
                result += right - left + 1
            return result
        return atMost(k) - atMost(k - 1)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'sw-10',
        title: 'Subarray Product Less Than K',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/subarray-product-less-than-k/',
        description: 'Given an array of integers nums and an integer k, return the number of contiguous subarrays where the product of all the elements in the subarray is strictly less than k.',
        language: 'python',
        solution: `class Solution:
    def numSubarrayProductLessThanK(self, nums: List[int], k: int) -> int:
        if k <= 1:
            return 0
        product = 1
        left = result = 0
        for right in range(len(nums)):
            product *= nums[right]
            while product >= k:
                product //= nums[left]
                left += 1
            result += right - left + 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'sw-11',
        title: 'Longest Subarray of 1s After Deleting One Element',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/',
        description: 'Given a binary array nums, you should delete one element from it. Return the size of the longest non-empty subarray containing only 1s in the resulting array. Return 0 if there is no such subarray.',
        language: 'python',
        solution: `class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        left = zeros = result = 0
        for right in range(len(nums)):
            if nums[right] == 0:
                zeros += 1
            while zeros > 1:
                if nums[left] == 0:
                    zeros -= 1
                left += 1
            result = max(result, right - left)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'sw-12',
        title: 'Maximum Number of Vowels in a Substring of Given Length',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/',
        description: 'Given a string s and an integer k, return the maximum number of vowel letters in any substring of s with length k. Vowel letters in English are a, e, i, o, and u.',
        language: 'python',
        solution: `class Solution:
    def maxVowels(self, s: str, k: int) -> int:
        vowels = set('aeiou')
        count = sum(1 for c in s[:k] if c in vowels)
        max_count = count
        for i in range(k, len(s)):
            count += (s[i] in vowels) - (s[i - k] in vowels)
            max_count = max(max_count, count)
        return max_count`,
        companies: ['Google', 'Amazon', 'Facebook', 'Adobe', 'Uber']
      },
      {
        id: 'sw-13',
        title: 'Grumpy Bookstore Owner',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/grumpy-bookstore-owner/',
        description: 'A bookstore owner has customers[i] customers on the i-th minute. The owner knows a secret technique to keep himself not grumpy for minutes consecutive minutes, but can only use it once. Return the maximum number of customers that can be satisfied throughout the day.',
        language: 'python',
        solution: `class Solution:
    def maxSatisfied(self, customers: List[int], grumpy: List[int], minutes: int) -> int:
        base = sum(c for c, g in zip(customers, grumpy) if g == 0)
        extra = sum(c * g for c, g in zip(customers[:minutes], grumpy[:minutes]))
        max_extra = extra
        for i in range(minutes, len(customers)):
            extra += customers[i] * grumpy[i]
            extra -= customers[i - minutes] * grumpy[i - minutes]
            max_extra = max(max_extra, extra)
        return base + max_extra`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Apple']
      },
      {
        id: 'sw-14',
        title: 'Minimum Size Subarray Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-size-subarray-sum/',
        description: 'Given an array of positive integers nums and a positive integer target, return the minimal length of a subarray whose sum is greater than or equal to target. If there is no such subarray, return 0 instead.',
        language: 'python',
        solution: `class Solution:
    def minSubArrayLen(self, target: int, nums: List[int]) -> int:
        left = current_sum = 0
        min_len = float('inf')
        for right in range(len(nums)):
            current_sum += nums[right]
            while current_sum >= target:
                min_len = min(min_len, right - left + 1)
                current_sum -= nums[left]
                left += 1
        return 0 if min_len == float('inf') else min_len`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
  id: 'sw-15',
  title: 'Find All Anagrams in a String',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/find-all-anagrams-in-a-string/',
  description: 'Given two strings s and p, return an array of all the start indices of p\'s anagrams in s.',
  language: 'python',
  solution: `class Solution:
    def findAnagrams(self, s: str, p: str) -> List[int]:
        from collections import Counter
        need = Counter(p)
        window = Counter(s[:len(p)])
        result = []
        if window == need:
            result.append(0)
        for i in range(len(p), len(s)):
            window[s[i]] += 1
            left_char = s[i - len(p)]
            window[left_char] -= 1
            if window[left_char] == 0:
                del window[left_char]
            if window == need:
                result.append(i - len(p) + 1)
        return result`,
        companies: ['Facebook', 'Amazon', 'Google', 'Samsung', 'Adobe']
},
{
  id: 'sw-16',
  title: 'Maximum Points You Can Obtain from Cards',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/',
  description: 'There are several cards arranged in a row. In each step you can take one card from the beginning or the end. You want to take exactly k cards. Return the maximum score.',
  language: 'python',
  solution: `class Solution:
    def maxScore(self, cardPoints: List[int], k: int) -> int:
        n = len(cardPoints)
        window = n - k
        curr = sum(cardPoints[:window])
        min_sum = curr
        for i in range(window, n):
            curr += cardPoints[i] - cardPoints[i - window]
            min_sum = min(min_sum, curr)
        return sum(cardPoints) - min_sum`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Goldman Sachs']
},
{
  id: 'sw-17',
  title: 'Number of Subarrays of Size K and Average >= Threshold',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/',
  description: 'Given an array of integers arr and two integers k and threshold, return the number of sub-arrays of size k and average >= threshold.',
  language: 'python',
  solution: `class Solution:
    def numOfSubarrays(self, arr: List[int], k: int, threshold: int) -> int:
        window_sum = sum(arr[:k])
        result = 0
        if window_sum >= k * threshold:
            result += 1
        for i in range(k, len(arr)):
            window_sum += arr[i] - arr[i - k]
            if window_sum >= k * threshold:
                result += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
},
{
  id: 'sw-18',
  title: 'Longest Continuous Subarray With Absolute Diff <= Limit',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/',
  description: 'Given an array of integers nums and an integer limit, return the size of the longest non-empty subarray such that the absolute difference between any two elements is <= limit.',
  language: 'python',
  solution: `class Solution:
    def longestSubarray(self, nums: List[int], limit: int) -> int:
        from collections import deque
        max_dq, min_dq = deque(), deque()
        left = result = 0
        for right, num in enumerate(nums):
            while max_dq and nums[max_dq[-1]] <= num:
                max_dq.pop()
            while min_dq and nums[min_dq[-1]] >= num:
                min_dq.pop()
            max_dq.append(right)
            min_dq.append(right)
            while nums[max_dq[0]] - nums[min_dq[0]] > limit:
                if max_dq[0] == left: max_dq.popleft()
                if min_dq[0] == left: min_dq.popleft()
                left += 1
            result = max(result, right - left + 1)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
},
{
  id: 'sw-19',
  title: 'Diet Plan Performance',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/diet-plan-performance/',
  description: 'Given calories array and integers k, lower, upper, count the number of diet plan performance points based on sliding window sums.',
  language: 'python',
  solution: `class Solution:
    def dietPlanPerformance(self, calories: List[int], k: int, lower: int, upper: int) -> int:
        window_sum = sum(calories[:k])
        result = 0
        def check(s):
            if s < lower: return -1
            if s > upper: return 1
            return 0
        result += check(window_sum)
        for i in range(k, len(calories)):
            window_sum += calories[i] - calories[i - k]
            result += check(window_sum)
        return result`,
        companies: ['Amazon', 'Google', 'Apple', 'Facebook', 'Samsung']
},
{
  id: 'sw-20',
  title: 'Frequency of the Most Frequent Element',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/frequency-of-the-most-frequent-element/',
  description: 'Given an integer array nums and an integer k, return the maximum possible frequency of an element after performing at most k increments on the array.',
  language: 'python',
  solution: `class Solution:
    def maxFrequency(self, nums: List[int], k: int) -> int:
        nums.sort()
        left = result = 0
        window_sum = 0
        for right in range(len(nums)):
            window_sum += nums[right]
            while nums[right] * (right - left + 1) - window_sum > k:
                window_sum -= nums[left]
                left += 1
            result = max(result, right - left + 1)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
},
{
  id: 'sw-21',
  title: 'Max Consecutive Ones III',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/max-consecutive-ones-iii/',
  description: 'Given a binary array nums and an integer k, return the maximum number of consecutive 1s if you can flip at most k 0s.',
  language: 'python',
  solution: `class Solution:
    def longestOnes(self, nums: List[int], k: int) -> int:
        left = zeros = result = 0
        for right in range(len(nums)):
            if nums[right] == 0:
                zeros += 1
            while zeros > k:
                if nums[left] == 0:
                    zeros -= 1
                left += 1
            result = max(result, right - left + 1)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Airbnb']
},
{
  id: 'sw-22',
  title: 'Minimum Operations to Reduce X to Zero',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/',
  description: 'Given an integer array nums and integer x, return the minimum number of operations to reduce x to exactly 0, or -1 if not possible. Each operation removes the leftmost or rightmost element.',
  language: 'python',
  solution: `class Solution:
    def minOperations(self, nums: List[int], x: int) -> int:
        target = sum(nums) - x
        if target < 0: return -1
        if target == 0: return len(nums)
        left = curr = max_len = 0
        result = -1
        for right in range(len(nums)):
            curr += nums[right]
            while curr > target and left <= right:
                curr -= nums[left]
                left += 1
            if curr == target:
                result = max(result, right - left + 1)
        return len(nums) - result if result != -1 else -1`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
},
{
  id: 'sw-23',
  title: 'K Radius Subarray Averages',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/k-radius-subarray-averages/',
  description: 'Given a 0-indexed array nums and an integer k, build and return an array avgs where avgs[i] is the average of the subarray centered at index i with radius k.',
  language: 'python',
  solution: `class Solution:
    def getAverages(self, nums: List[int], k: int) -> List[int]:
        n = len(nums)
        avgs = [-1] * n
        window = 2 * k + 1
        if window > n:
            return avgs
        curr = sum(nums[:window])
        avgs[k] = curr // window
        for i in range(window, n):
            curr += nums[i] - nums[i - window]
            avgs[i - k] = curr // window
        return avgs`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Adobe']
},
{
  id: 'sw-24',
  title: 'Minimum Number of Flips to Make Binary String Alternating',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/',
  description: 'Given a binary string s, return the minimum number of character flips to make it alternating, using one cyclic shift and any number of flips.',
  language: 'python',
  solution: `class Solution:
    def minFlips(self, s: str) -> int:
        n = len(s)
        s = s + s
        alt1 = ''.join('01'[i % 2] for i in range(len(s)))
        alt2 = ''.join('10'[i % 2] for i in range(len(s)))
        diff1 = diff2 = 0
        result = float('inf')
        for i in range(len(s)):
            if s[i] != alt1[i]: diff1 += 1
            if s[i] != alt2[i]: diff2 += 1
            if i >= n:
                if s[i - n] != alt1[i - n]: diff1 -= 1
                if s[i - n] != alt2[i - n]: diff2 -= 1
            if i >= n - 1:
                result = min(result, diff1, diff2)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
},
{
        id: 'sw-25',
        title: 'Longest Turbulent Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-turbulent-subarray/',
        description: 'Given an integer array arr, return the length of a maximum size turbulent subarray of arr. A subarray is turbulent if the comparison sign flips between each adjacent pair of elements.',
        language: 'python',
        solution: `class Solution:
    def maxTurbulenceSize(self, arr: List[int]) -> int:
        left = result = 1
        for right in range(1, len(arr)):
            if right == 1:
                if arr[right] != arr[right - 1]:
                    result = 2
                left = right if arr[right] == arr[right - 1] else left
            else:
                if (arr[right] > arr[right-1]) == (arr[right-1] > arr[right-2]):
                    left = right
                elif arr[right] == arr[right - 1]:
                    left = right
                result = max(result, right - left + 1)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'sw-26',
        title: 'Binary Subarrays With Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/binary-subarrays-with-sum/',
        description: 'Given a binary array nums and an integer goal, return the number of non-empty subarrays with a sum equal to goal.',
        language: 'python',
        solution: `class Solution:
    def numSubarraysWithSum(self, nums: List[int], goal: int) -> int:
        def atMost(k: int) -> int:
            if k < 0: return 0
            left = curr = result = 0
            for right in range(len(nums)):
                curr += nums[right]
                while curr > k:
                    curr -= nums[left]
                    left += 1
                result += right - left + 1
            return result
        return atMost(goal) - atMost(goal - 1)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'sw-27',
        title: 'Number of Substrings Containing All Three Characters',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/',
        description: 'Given a string s consisting only of characters a, b and c, return the number of substrings containing at least one occurrence of all these characters.',
        language: 'python',
        solution: `class Solution:
    def numberOfSubstrings(self, s: str) -> int:
        count = {'a': 0, 'b': 0, 'c': 0}
        left = result = 0
        for right in range(len(s)):
            count[s[right]] += 1
            while all(count[c] > 0 for c in 'abc'):
                result += len(s) - right
                count[s[left]] -= 1
                left += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'sw-28',
        title: 'Replace the Substring for Balanced String',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/replace-the-substring-for-balanced-string/',
        description: 'Given a string s of length n containing only Q, W, E, R, find the minimum length of a substring that can be replaced to make each character appear exactly n/4 times.',
        language: 'python',
        solution: `class Solution:
    def balancedString(self, s: str) -> int:
        from collections import Counter
        count = Counter(s)
        n = len(s)
        k = n // 4
        result = n
        left = 0
        for right in range(n):
            count[s[right]] -= 1
            while left <= right and all(count[c] <= k for c in 'QWER'):
                result = min(result, right - left + 1)
                count[s[left]] += 1
                left += 1
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'sw-29',
        title: 'Subarrays with K Different Integers',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/subarrays-with-k-different-integers/',
        description: 'Given an integer array nums and an integer k, return the number of good subarrays of nums. A good array is an array where the number of different integers is exactly k.',
        language: 'python',
        solution: `class Solution:
    def subarraysWithKDistinct(self, nums: List[int], k: int) -> int:
        from collections import defaultdict
        def atMost(k: int) -> int:
            count = defaultdict(int)
            left = result = 0
            for right in range(len(nums)):
                count[nums[right]] += 1
                while len(count) > k:
                    count[nums[left]] -= 1
                    if count[nums[left]] == 0:
                        del count[nums[left]]
                    left += 1
                result += right - left + 1
            return result
        return atMost(k) - atMost(k - 1)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Airbnb']
      },
      {
        id: 'sw-30',
        title: 'Longest Substring with At Most Two Distinct Characters',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/',
        description: 'Given a string s, return the length of the longest substring that contains at most two distinct characters.',
        language: 'python',
        solution: `class Solution:
    def lengthOfLongestSubstringTwoDistinct(self, s: str) -> int:
        from collections import defaultdict
        count = defaultdict(int)
        left = result = 0
        for right in range(len(s)):
            count[s[right]] += 1
            while len(count) > 2:
                count[s[left]] -= 1
                if count[s[left]] == 0:
                    del count[s[left]]
                left += 1
            result = max(result, right - left + 1)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'sw-31',
        title: 'Longest Substring with At Most K Distinct Characters',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/',
        description: 'Given a string s and an integer k, return the length of the longest substring that contains at most k distinct characters.',
        language: 'python',
        solution: `class Solution:
    def lengthOfLongestSubstringKDistinct(self, s: str, k: int) -> int:
        from collections import defaultdict
        count = defaultdict(int)
        left = result = 0
        for right in range(len(s)):
            count[s[right]] += 1
            while len(count) > k:
                count[s[left]] -= 1
                if count[s[left]] == 0:
                    del count[s[left]]
                left += 1
            result = max(result, right - left + 1)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'sw-32',
        title: 'Maximum Erasure Value',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-erasure-value/',
        description: 'Given an array of positive integers nums, return the maximum sum of a subarray with all unique elements.',
        language: 'python',
        solution: `class Solution:
    def maximumUniqueSubarray(self, nums: List[int]) -> int:
        seen = set()
        left = curr = result = 0
        for right in range(len(nums)):
            while nums[right] in seen:
                seen.remove(nums[left])
                curr -= nums[left]
                left += 1
            seen.add(nums[right])
            curr += nums[right]
            result = max(result, curr)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'sw-33',
        title: 'Count Subarrays Where Max Element Appears at Least K Times',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/',
        description: 'Given an integer array nums and a positive integer k, return the number of subarrays where the maximum element of nums appears at least k times in that subarray.',
        language: 'python',
        solution: `class Solution:
    def countSubarrays(self, nums: List[int], k: int) -> int:
        max_val = max(nums)
        left = freq = result = 0
        for right in range(len(nums)):
            if nums[right] == max_val:
                freq += 1
            while freq >= k:
                result += len(nums) - right
                if nums[left] == max_val:
                    freq -= 1
                left += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'sw-34',
        title: 'Minimum Window Substring II (Minimum Window Containing All Characters)',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/',
        description: 'Given an integer array cards, find the minimum number of consecutive cards you have to pick up to have a pair of matching cards among the picked cards. If it is impossible, return -1.',
        language: 'python',
        solution: `class Solution:
    def minimumCardPickup(self, cards: List[int]) -> int:
        last_seen = {}
        result = float('inf')
        for i, card in enumerate(cards):
            if card in last_seen:
                result = min(result, i - last_seen[card] + 1)
            last_seen[card] = i
        return result if result != float('inf') else -1`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'sw-35',
        title: 'Minimum Difference Between Highest and Lowest of K Scores',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/',
        description: 'Given a 0-indexed integer array nums and an integer k, return the minimum difference between the highest and lowest of any k scores. You must choose exactly k students.',
        language: 'python',
        solution: `class Solution:
    def minimumDifference(self, nums: List[int], k: int) -> int:
        nums.sort()
        result = float('inf')
        for i in range(len(nums) - k + 1):
            result = min(result, nums[i + k - 1] - nums[i])
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'sw-36',
        title: 'Maximum Sum of Almost Unique Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-sum-of-almost-unique-subarray/',
        description: 'Given an integer array nums and integers m and k, return the maximum sum of a subarray of length k that contains at least m distinct elements.',
        language: 'python',
        solution: `class Solution:
    def maxSum(self, nums: List[int], m: int, k: int) -> int:
        from collections import defaultdict
        count = defaultdict(int)
        window_sum = 0
        result = 0
        for i in range(len(nums)):
            count[nums[i]] += 1
            window_sum += nums[i]
            if i >= k:
                count[nums[i - k]] -= 1
                if count[nums[i - k]] == 0:
                    del count[nums[i - k]]
                window_sum -= nums[i - k]
            if i >= k - 1 and len(count) >= m:
                result = max(result, window_sum)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'sw-37',
        title: 'Defuse the Bomb',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/defuse-the-bomb/',
        description: 'Given a circular array code and an integer k, replace every code[i] with the sum of the next k values if k > 0, previous k values if k < 0, or 0 if k == 0.',
        language: 'python',
        solution: `class Solution:
    def decrypt(self, code: List[int], k: int) -> List[int]:
        n = len(code)
        result = [0] * n
        if k == 0:
            return result
        code = code + code
        start = 1 if k > 0 else n + k
        window = sum(code[start:start + abs(k)])
        for i in range(n):
            result[i] = window
            window += code[start + abs(k) + i] - code[start + i]
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Twitter']
      },
      {
        id: 'sw-38',
        title: 'Maximum Average Subarray II',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-average-subarray-ii/',
        description: 'Given an integer array nums and an integer k, return the maximum possible average value of a subarray with length at least k.',
        language: 'python',
        solution: `class Solution:
    def findMaxAverage(self, nums: List[int], k: int) -> float:
        def canAchieve(mid: float) -> bool:
            adjusted = [x - mid for x in nums]
            window = sum(adjusted[:k])
            if window >= 0:
                return True
            min_prefix = 0
            prev_sum = 0
            for i in range(k, len(nums)):
                window += adjusted[i]
                prev_sum += adjusted[i - k]
                min_prefix = min(min_prefix, prev_sum)
                if window - min_prefix >= 0:
                    return True
            return False
        lo, hi = min(nums), max(nums)
        while hi - lo > 1e-5:
            mid = (lo + hi) / 2
            if canAchieve(mid):
                lo = mid
            else:
                hi = mid
        return lo`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'sw-39',
        title: 'Sliding Subarray Beauty',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/sliding-subarray-beauty/',
        description: 'Given an integer array nums and integers k and x, return an array of the beauty of each subarray of size k, where beauty is the xth smallest negative integer or 0 if none exists.',
        language: 'python',
        solution: `class Solution:
    def getSubarrayBeauty(self, nums: List[int], k: int, x: int) -> List[int]:
        from sortedcontainers import SortedList
        sl = SortedList()
        result = []
        for i in range(len(nums)):
            sl.add(nums[i])
            if i >= k:
                sl.remove(nums[i - k])
            if i >= k - 1:
                val = sl[x - 1]
                result.append(val if val < 0 else 0)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'sw-40',
        title: 'Number of Subarrays with Bounded Maximum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-subarrays-with-bounded-maximum/',
        description: 'Given an integer array nums and two integers left and right, return the number of contiguous non-empty subarrays such that the value of the maximum array element is in the range [left, right].',
        language: 'python',
        solution: `class Solution:
    def numSubarrayBoundedMax(self, nums: List[int], left: int, right: int) -> int:
        def countAtMost(bound: int) -> int:
            result = count = 0
            for num in nums:
                if num <= bound:
                    count += 1
                else:
                    count = 0
                result += count
            return result
        return countAtMost(right) - countAtMost(left - 1)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'sw-41',
        title: 'Longest Nice Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-nice-subarray/',
        description: 'Given an array of positive integers nums, return the length of the longest nice subarray. A subarray is nice if the bitwise AND of every pair of elements is 0.',
        language: 'python',
        solution: `class Solution:
    def longestNiceSubarray(self, nums: List[int]) -> int:
        used_bits = 0
        left = result = 0
        for right in range(len(nums)):
            while used_bits & nums[right]:
                used_bits ^= nums[left]
                left += 1
            used_bits |= nums[right]
            result = max(result, right - left + 1)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'sw-42',
        title: 'Count Subarrays With Fixed Bounds',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/count-subarrays-with-fixed-bounds/',
        description: 'Given an integer array nums and two integers minK and maxK, return the number of fixed-bound subarrays. A fixed-bound subarray has minimum equal to minK and maximum equal to maxK.',
        language: 'python',
        solution: `class Solution:
    def countSubarrays(self, nums: List[int], minK: int, maxK: int) -> int:
        result = 0
        min_pos = max_pos = bad_pos = -1
        for i, num in enumerate(nums):
            if num < minK or num > maxK:
                bad_pos = i
            if num == minK:
                min_pos = i
            if num == maxK:
                max_pos = i
            result += max(0, min(min_pos, max_pos) - bad_pos)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
      },
      {
        id: 'sw-43',
        title: 'Minimum Swaps to Group All 1s Together II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together-ii/',
        description: 'Given a circular binary array nums, return the minimum number of swaps required to group all 1s present in the array together at any location.',
        language: 'python',
        solution: `class Solution:
    def minSwaps(self, nums: List[int]) -> int:
        k = sum(nums)
        if k == 0 or k == len(nums):
            return 0
        n = len(nums)
        nums = nums + nums
        window_ones = sum(nums[:k])
        max_ones = window_ones
        for i in range(k, len(nums)):
            window_ones += nums[i] - nums[i - k]
            max_ones = max(max_ones, window_ones)
        return k - max_ones`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'sw-44',
        title: 'Take K of Each Character From Left and Right',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/take-k-of-each-character-from-left-and-right/',
        description: 'Given a string s consisting of a, b, c and an integer k, return the minimum number of minutes to take at least k of each character, taking from left or right each minute. Return -1 if impossible.',
        language: 'python',
        solution: `class Solution:
    def takeCharacters(self, s: str, k: int) -> int:
        from collections import Counter
        total = Counter(s)
        if any(total[c] < k for c in 'abc'):
            return -1
        need = {c: total[c] - k for c in 'abc'}
        window = Counter()
        left = max_len = 0
        for right in range(len(s)):
            window[s[right]] += 1
            while window[s[right]] > need[s[right]]:
                window[s[left]] -= 1
                left += 1
            max_len = max(max_len, right - left + 1)
        return len(s) - max_len`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'LinkedIn']
      },
      {
        id: 'sw-45',
        title: 'Maximum Number of Occurrences of a Substring',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-occurrences-of-a-substring/',
        description: 'Given a string s, return the maximum number of occurrences of any substring under the constraints: substring size is between minSize and maxSize, and substring has at most maxLetters distinct characters.',
        language: 'python',
        solution: `class Solution:
    def maxFreq(self, s: str, maxLetters: int, minSize: int, maxSize: int) -> int:
        from collections import Counter, defaultdict
        freq = defaultdict(int)
        for i in range(len(s) - minSize + 1):
            sub = s[i:i + minSize]
            if len(set(sub)) <= maxLetters:
                freq[sub] += 1
        return max(freq.values(), default=0)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Adobe']
      },
      {
        id: 'sw-46',
        title: 'Maximum Sum of Two Non-Overlapping Subarrays',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/',
        description: 'Given an integer array nums and two integers firstLen and secondLen, return the maximum sum of elements in two non-overlapping subarrays of lengths firstLen and secondLen.',
        language: 'python',
        solution: `class Solution:
    def maxSumTwoNoOverlap(self, nums: List[int], firstLen: int, secondLen: int) -> int:
        def solve(L: int, M: int) -> int:
            prefix = [0] * (len(nums) + 1)
            for i in range(len(nums)):
                prefix[i + 1] = prefix[i] + nums[i]
            result = max_L = 0
            for i in range(L + M, len(nums) + 1):
                max_L = max(max_L, prefix[i - M] - prefix[i - M - L])
                result = max(result, max_L + prefix[i] - prefix[i - M])
            return result
        return max(solve(firstLen, secondLen), solve(secondLen, firstLen))`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Goldman Sachs']
      },
      {
        id: 'sw-47',
        title: 'Minimum Number of K Consecutive Bit Flips',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips/',
        description: 'Given a binary array nums and an integer k, return the minimum number of k-bit flips required to make all bits 1. Return -1 if impossible.',
        language: 'python',
        solution: `class Solution:
    def minKBitFlips(self, nums: List[int], k: int) -> int:
        n = len(nums)
        flipped = [0] * n
        flips = result = 0
        for i in range(n):
            if i >= k:
                flips ^= flipped[i - k]
            if nums[i] ^ flips == 0:
                if i + k > n:
                    return -1
                flipped[i] = 1
                flips ^= 1
                result += 1
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'sw-48',
        title: 'Shortest Subarray with Sum at Least K',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/',
        description: 'Given an integer array nums and an integer k, return the length of the shortest non-empty subarray of nums with a sum of at least k. Return -1 if there is no such subarray.',
        language: 'python',
        solution: `class Solution:
    def shortestSubarray(self, nums: List[int], k: int) -> int:
        from collections import deque
        n = len(nums)
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + nums[i]
        result = float('inf')
        dq = deque()
        for i in range(n + 1):
            while dq and prefix[i] - prefix[dq[0]] >= k:
                result = min(result, i - dq.popleft())
            while dq and prefix[i] <= prefix[dq[-1]]:
                dq.pop()
            dq.append(i)
        return result if result != float('inf') else -1`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'sw-49',
        title: 'Maximum Width Ramp',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-width-ramp/',
        description: 'Given an integer array nums, return the maximum width of a ramp in nums. A ramp is a pair (i, j) where i < j and nums[i] <= nums[j]. The width is j - i.',
        language: 'python',
        solution: `class Solution:
    def maxWidthRamp(self, nums: List[int]) -> int:
        n = len(nums)
        stack = []
        for i in range(n):
            if not stack or nums[i] < nums[stack[-1]]:
                stack.append(i)
        result = 0
        for j in range(n - 1, -1, -1):
            while stack and nums[j] >= nums[stack[-1]]:
                result = max(result, j - stack.pop())
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'sw-50',
        title: 'Longest Subarray With Maximum Bitwise AND',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-subarray-with-maximum-bitwise-and/',
        description: 'Given an integer array nums, return the length of the longest subarray with maximum possible bitwise AND value.',
        language: 'python',
        solution: `class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        max_val = max(nums)
        result = curr = 0
        for num in nums:
            if num == max_val:
                curr += 1
                result = max(result, curr)
            else:
                curr = 0
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'sw-51',
        title: 'Number of Subarrays Having Even Product',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-subarrays-with-even-product/',
        description: 'Given an integer array nums, return the number of subarrays that have an even product.',
        language: 'python',
        solution: `class Solution:
    def evenProduct(self, nums: List[int]) -> int:
        result = 0
        last_even = -1
        for i in range(len(nums)):
            if nums[i] % 2 == 0:
                last_even = i
            result += last_even + 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'sw-52',
        title: 'Maximize the Confusion of an Exam',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximize-the-confusion-of-an-exam/',
        description: 'Given a string answerKey and an integer k, return the maximum number of consecutive T or F in the answer key after flipping at most k characters.',
        language: 'python',
        solution: `class Solution:
    def maxConsecutiveAnswers(self, answerKey: str, k: int) -> int:
        def maxWindow(ch: str) -> int:
            left = count = result = 0
            for right in range(len(answerKey)):
                if answerKey[right] == ch:
                    count += 1
                while count > k:
                    if answerKey[left] == ch:
                        count -= 1
                    left += 1
                result = max(result, right - left + 1)
            return result
        return max(maxWindow('T'), maxWindow('F'))`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'sw-53',
        title: 'Minimum Consecutive Cards to Pick Up',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/',
        description: 'Given an integer array cards, find the minimum number of consecutive cards you have to pick up to have a pair of matching cards. Return -1 if impossible.',
        language: 'python',
        solution: `class Solution:
    def minimumCardPickup(self, cards: List[int]) -> int:
        from collections import defaultdict
        last = defaultdict(lambda: -1)
        result = float('inf')
        for i, card in enumerate(cards):
            if last[card] != -1:
                result = min(result, i - last[card] + 1)
            last[card] = i
        return result if result != float('inf') else -1`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Uber']
      },
      {
        id: 'sw-54',
        title: 'Minimum Amount of Time to Collect Garbage',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-amount-of-time-to-collect-garbage/',
        description: 'Given a string array garbage and integer array travel, return the minimum total time to collect all garbage. Each truck collects one type: M, P, or G, and must travel sequentially.',
        language: 'python',
        solution: `class Solution:
    def garbageCollection(self, garbage: List[str], travel: List[int]) -> int:
        result = 0
        for g_type in 'MPG':
            last = 0
            for i, g in enumerate(garbage):
                if g_type in g:
                    last = i
            result += sum(len(g) for g in garbage[:last + 1] if g_type in ''.join(garbage))
            result += sum(travel[:last])
        return sum(len(g) for g in garbage) + sum(
            travel[i] for g_type in 'MPG'
            for i in range(len(garbage) - 1)
            if any(g_type in garbage[j] for j in range(i + 1, len(garbage)))
        )`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'sw-55',
        title: 'Maximum Product Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-product-subarray/',
        description: 'Given an integer array nums, find a subarray that has the largest product, and return the product.',
        language: 'python',
        solution: `class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        result = max(nums)
        curr_min = curr_max = 1
        for num in nums:
            if num == 0:
                curr_min = curr_max = 1
                continue
            candidates = (num, curr_max * num, curr_min * num)
            curr_max = max(candidates)
            curr_min = min(candidates)
            result = max(result, curr_max)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Goldman Sachs']
      },
      {
        id: 'sw-56',
        title: 'Minimum Size Subarray in Infinite Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-size-subarray-in-infinite-array/',
        description: 'Given an integer array nums and an integer target, return the minimum length subarray of the infinite repetition of nums whose sum equals target. Return -1 if impossible.',
        language: 'python',
        solution: `class Solution:
    def minSizeSubarray(self, nums: List[int], target: int) -> int:
        n = len(nums)
        total = sum(nums)
        extra = target % total
        base = (target // total) * n
        if extra == 0:
            return base
        doubled = nums + nums
        left = curr = 0
        result = float('inf')
        for right in range(len(doubled)):
            curr += doubled[right]
            while curr > extra:
                curr -= doubled[left]
                left += 1
            if curr == extra:
                result = min(result, right - left + 1)
        return base + result if result != float('inf') else -1`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'sw-57',
        title: 'Count Complete Subarrays in an Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/count-complete-subarrays-in-an-array/',
        description: 'Given an array nums, return the number of complete subarrays. A subarray is complete if the number of distinct elements equals the number of distinct elements in the whole array.',
        language: 'python',
        solution: `class Solution:
    def countCompleteSubarrays(self, nums: List[int]) -> int:
        from collections import defaultdict
        total = len(set(nums))
        count = defaultdict(int)
        left = result = 0
        for right in range(len(nums)):
            count[nums[right]] += 1
            while len(count) == total:
                result += len(nums) - right
                count[nums[left]] -= 1
                if count[nums[left]] == 0:
                    del count[nums[left]]
                left += 1
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'sw-58',
        title: 'Number of Equal Count Substrings',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-equal-count-substrings/',
        description: 'Given a string s and integer count, return the number of substrings where every character that appears does so exactly count times.',
        language: 'python',
        solution: `class Solution:
    def equalCountSubstrings(self, s: str, count: int) -> int:
        from collections import Counter
        result = 0
        for unique in range(1, 27):
            k = unique * count
            if k > len(s):
                break
            window = Counter(s[:k])
            if len(window) == unique and all(v == count for v in window.values()):
                result += 1
            for i in range(k, len(s)):
                window[s[i]] += 1
                window[s[i - k]] -= 1
                if window[s[i - k]] == 0:
                    del window[s[i - k]]
                if len(window) == unique and all(v == count for v in window.values()):
                    result += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Airbnb']
      },
      {
        id: 'sw-59',
        title: 'Longest Palindromic Substring (Expand Around Center)',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-palindromic-substring/',
        description: 'Given a string s, return the longest palindromic substring in s.',
        language: 'python',
        solution: `class Solution:
    def longestPalindrome(self, s: str) -> str:
        result = ''
        for i in range(len(s)):
            for odd, even in [(i, i), (i, i + 1)]:
                l, r = odd, even
                while l >= 0 and r < len(s) and s[l] == s[r]:
                    if r - l + 1 > len(result):
                        result = s[l:r + 1]
                    l -= 1
                    r += 1
        return result`,
        companies: ['Amazon', 'Google', 'Adobe', 'Facebook', 'Bloomberg']
      },
      {
        id: 'sw-60',
        title: 'Get Equal Substrings Within Budget',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/get-equal-substrings-within-budget/',
        description: 'Given two strings s and t of the same length and an integer maxCost, return the maximum length of a substring of s that can be changed to the same substring of t with cost at most maxCost.',
        language: 'python',
        solution: `class Solution:
    def equalSubstring(self, s: str, t: str, maxCost: int) -> int:
        left = curr_cost = result = 0
        for right in range(len(s)):
            curr_cost += abs(ord(s[right]) - ord(t[right]))
            while curr_cost > maxCost:
                curr_cost -= abs(ord(s[left]) - ord(t[left]))
                left += 1
            result = max(result, right - left + 1)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'sw-61',
        title: 'Maximum Points You Can Obtain from Cards (Variant)',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-sum-circular-subarray/',
        description: 'Given a circular integer array nums, return the maximum possible sum of a non-empty subarray of nums.',
        language: 'python',
        solution: `class Solution:
    def maxSubarraySumCircular(self, nums: List[int]) -> int:
        total = sum(nums)
        curr_max = curr_min = nums[0]
        max_sum = min_sum = nums[0]
        for num in nums[1:]:
            curr_max = max(num, curr_max + num)
            max_sum = max(max_sum, curr_max)
            curr_min = min(num, curr_min + num)
            min_sum = min(min_sum, curr_min)
        return max_sum if max_sum < 0 else max(max_sum, total - min_sum)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'sw-62',
        title: 'Constrained Subsequence Sum',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/constrained-subsequence-sum/',
        description: 'Given an integer array nums and an integer k, return the maximum sum of a non-empty subsequence such that for every two consecutive integers, their indices differ by at most k.',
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
        return max(dp)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'sw-63',
        title: 'Minimum Swaps to Make Strings Equal',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-swaps-to-make-strings-equal/',
        description: 'Given two strings s1 and s2 of equal length consisting of x and y only, return the minimum number of swaps to make them equal. Return -1 if impossible.',
        language: 'python',
        solution: `class Solution:
    def minimumSwap(self, s1: str, s2: str) -> int:
        xy = yx = 0
        for a, b in zip(s1, s2):
            if a != b:
                if a == 'x':
                    xy += 1
                else:
                    yx += 1
        if (xy + yx) % 2 != 0:
            return -1
        return xy // 2 + yx // 2 + (2 if xy % 2 else 0)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'sw-64',
        title: 'Minimum Number of Operations to Make Array Continuous',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-operations-to-make-array-continuous/',
        description: 'Given an integer array nums, return the minimum number of operations to make nums continuous. An array is continuous if all elements are distinct and max - min == n - 1.',
        language: 'python',
        solution: `class Solution:
    def minOperations(self, nums: List[int]) -> int:
        n = len(nums)
        nums = sorted(set(nums))
        result = 0
        right = 0
        for left in range(len(nums)):
            while right < len(nums) and nums[right] < nums[left] + n:
                right += 1
            result = max(result, right - left)
        return n - result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'sw-65',
        title: 'Maximum Sum of Distinct Subarrays With Length K',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/',
        description: 'Given an integer array nums and an integer k, return the maximum subarray sum of all subarrays of length k that contain only distinct elements. Return 0 if no such subarray exists.',
        language: 'python',
        solution: `class Solution:
    def maximumSubarraySum(self, nums: List[int], k: int) -> int:
        from collections import defaultdict
        count = defaultdict(int)
        window_sum = 0
        result = 0
        for i in range(len(nums)):
            count[nums[i]] += 1
            window_sum += nums[i]
            if i >= k:
                count[nums[i - k]] -= 1
                if count[nums[i - k]] == 0:
                    del count[nums[i - k]]
                window_sum -= nums[i - k]
            if i >= k - 1 and len(count) == k:
                result = max(result, window_sum)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'sw-66',
        title: 'Minimum Recolors to Get K Consecutive Black Blocks',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/',
        description: 'Given a string blocks of W and B characters and an integer k, return the minimum number of recolor operations to get k consecutive B blocks.',
        language: 'python',
        solution: `class Solution:
    def minimumRecolors(self, blocks: str, k: int) -> int:
        white = blocks[:k].count('W')
        result = white
        for i in range(k, len(blocks)):
            white += (blocks[i] == 'W') - (blocks[i - k] == 'W')
            result = min(result, white)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'sw-67',
        title: 'Longest Substring Of All Vowels in Order',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-substring-of-all-vowels-in-order/',
        description: 'Given a string word, return the length of the longest beautiful substring. A beautiful substring contains all 5 vowels in alphabetical order with each vowel appearing at least once.',
        language: 'python',
        solution: `class Solution:
    def longestBeautifulSubstring(self, word: str) -> int:
        result = length = unique = 1
        for i in range(1, len(word)):
            if word[i] >= word[i - 1]:
                length += 1
                if word[i] != word[i - 1]:
                    unique += 1
            else:
                length = unique = 1
            if unique == 5:
                result = max(result, length)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Airbnb']
      },
      {
        id: 'sw-68',
        title: 'Max Consecutive Ones',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/max-consecutive-ones/',
        description: 'Given a binary array nums, return the maximum number of consecutive 1s in the array.',
        language: 'python',
        solution: `class Solution:
    def findMaxConsecutiveOnes(self, nums: List[int]) -> int:
        result = curr = 0
        for num in nums:
            if num == 1:
                curr += 1
                result = max(result, curr)
            else:
                curr = 0
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'sw-69',
        title: 'Number of Substrings with Only 1s',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-substrings-with-only-1s/',
        description: 'Given a binary string s, return the number of substrings with all characters 1s. Since the answer may be too large, return it modulo 10^9 + 7.',
        language: 'python',
        solution: `class Solution:
    def numSub(self, s: str) -> int:
        MOD = 10**9 + 7
        result = curr = 0
        for c in s:
            if c == '1':
                curr += 1
            else:
                curr = 0
            result = (result + curr) % MOD
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'sw-70',
        title: 'Sum of Beauty of All Substrings',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/sum-of-beauty-of-all-substrings/',
        description: 'Given a string s, return the sum of beauty of all its substrings. The beauty of a string is the difference between the frequency of the most and least frequent character.',
        language: 'python',
        solution: `class Solution:
    def beautySum(self, s: str) -> int:
        from collections import defaultdict
        result = 0
        for i in range(len(s)):
            count = defaultdict(int)
            for j in range(i, len(s)):
                count[s[j]] += 1
                result += max(count.values()) - min(count.values())
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'sw-71',
        title: 'Find the K-Beauty of a Number',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-k-beauty-of-a-number/',
        description: 'Given integers num and k, return the number of k-beauty substrings of num. A k-beauty substring is a substring of length k that divides num and is not 0.',
        language: 'python',
        solution: `class Solution:
    def divisorSubstrings(self, num: int, k: int) -> int:
        s = str(num)
        result = 0
        for i in range(len(s) - k + 1):
            sub = int(s[i:i + k])
            if sub != 0 and num % sub == 0:
                result += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Twitter']
      },
      {
        id: 'sw-72',
        title: 'Minimum Number of Flips to Make Binary Grid Palindrome',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindrome/',
        description: 'Given an m x n binary grid, return the minimum number of flips to make every row and column a palindrome, and the total number of 1s divisible by 4.',
        language: 'python',
        solution: `class Solution:
    def minFlips(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        result = 0
        for i in range(m):
            for j in range(n // 2):
                if grid[i][j] != grid[i][n - j - 1]:
                    result += 1
        for j in range(n):
            for i in range(m // 2):
                if grid[i][j] != grid[m - i - 1][j]:
                    result += 1
        if m % 2 == 1 and n % 2 == 1:
            result += grid[m // 2][n // 2] % 2
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'sw-73',
        title: 'Maximum Number of Vowels in a Substring',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/',
        description: 'Given a string s and an integer k, return the maximum number of vowel letters in any substring of s with length k.',
        language: 'python',
        solution: `class Solution:
    def maxVowels(self, s: str, k: int) -> int:
        vowels = set('aeiou')
        count = sum(1 for c in s[:k] if c in vowels)
        result = count
        for i in range(k, len(s)):
            count += (s[i] in vowels) - (s[i - k] in vowels)
            result = max(result, count)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Bloomberg']
      },
      {
        id: 'sw-74',
        title: 'Subarray Sums Divisible by K',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/subarray-sums-divisible-by-k/',
        description: 'Given an integer array nums and an integer k, return the number of non-empty subarrays that have a sum divisible by k.',
        language: 'python',
        solution: `class Solution:
    def subarraysDivByK(self, nums: List[int], k: int) -> int:
        from collections import defaultdict
        count = defaultdict(int)
        count[0] = 1
        prefix = result = 0
        for num in nums:
            prefix = (prefix + num) % k
            result += count[prefix]
            count[prefix] += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Goldman Sachs']
      },
      {
        id: 'sw-75',
        title: 'Maximum Length of Repeated Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-length-of-repeated-subarray/',
        description: 'Given two integer arrays nums1 and nums2, return the maximum length of a subarray that appears in both arrays.',
        language: 'python',
        solution: `class Solution:
    def findLength(self, nums1: List[int], nums2: List[int]) -> int:
        m, n = len(nums1), len(nums2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        result = 0
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if nums1[i - 1] == nums2[j - 1]:
                    dp[i][j] = dp[i - 1][j - 1] + 1
                    result = max(result, dp[i][j])
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'sw-76',
        title: 'Longest Continuous Increasing Subsequence',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/longest-continuous-increasing-subsequence/',
        description: 'Given an unsorted array of integers nums, return the length of the longest continuous strictly increasing subsequence.',
        language: 'python',
        solution: `class Solution:
    def findLengthOfLCIS(self, nums: List[int]) -> int:
        result = curr = 1
        for i in range(1, len(nums)):
            if nums[i] > nums[i - 1]:
                curr += 1
                result = max(result, curr)
            else:
                curr = 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'sw-77',
        title: 'Number of Zero-Filled Subarrays',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-zero-filled-subarrays/',
        description: 'Given an integer array nums, return the number of subarrays filled with 0.',
        language: 'python',
        solution: `class Solution:
    def zeroFilledSubarray(self, nums: List[int]) -> int:
        result = curr = 0
        for num in nums:
            if num == 0:
                curr += 1
            else:
                curr = 0
            result += curr
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'sw-78',
        title: 'Minimum Operations to Reduce to Zero (Sliding Window)',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/',
        description: 'Given integer array nums and integer x, return the minimum number of operations to reduce x to 0, where each operation removes leftmost or rightmost element.',
        language: 'python',
        solution: `class Solution:
    def minOperations(self, nums: List[int], x: int) -> int:
        target = sum(nums) - x
        if target == 0:
            return len(nums)
        left = curr = 0
        result = -1
        for right in range(len(nums)):
            curr += nums[right]
            while curr > target and left <= right:
                curr -= nums[left]
                left += 1
            if curr == target:
                result = max(result, right - left + 1)
        return len(nums) - result if result != -1 else -1`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'sw-79',
        title: 'Maximum Score of a Good Subarray',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-score-of-a-good-subarray/',
        description: 'Given an array nums and an integer k, return the maximum score of a good subarray. A good subarray is one where i <= k <= j. The score is min(nums[i..j]) * (j - i + 1).',
        language: 'python',
        solution: `class Solution:
    def maximumScore(self, nums: List[int], k: int) -> int:
        n = len(nums)
        left = right = k
        min_val = nums[k]
        result = min_val
        while left > 0 or right < n - 1:
            if left == 0:
                right += 1
            elif right == n - 1:
                left -= 1
            elif nums[left - 1] >= nums[right + 1]:
                left -= 1
            else:
                right += 1
            min_val = min(min_val, nums[left], nums[right])
            result = max(result, min_val * (right - left + 1))
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'sw-80',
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
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'sw-81',
        title: 'Maximum Absolute Sum of Any Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/',
        description: 'Given an integer array nums, return the maximum absolute sum of any subarray of nums.',
        language: 'python',
        solution: `class Solution:
    def maxAbsoluteSum(self, nums: List[int]) -> int:
        max_sum = min_sum = 0
        curr_max = curr_min = 0
        for num in nums:
            curr_max = max(num, curr_max + num)
            curr_min = min(num, curr_min + num)
            max_sum = max(max_sum, curr_max)
            min_sum = min(min_sum, curr_min)
        return max(max_sum, abs(min_sum))`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'sw-82',
        title: 'Minimum Difference Between Largest and Smallest Value in Three Moves',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/',
        description: 'Given an integer array nums, return the minimum difference between the largest and smallest value of nums after performing at most 3 moves.',
        language: 'python',
        solution: `class Solution:
    def minDifference(self, nums: List[int]) -> int:
        if len(nums) <= 4:
            return 0
        nums.sort()
        return min(
            nums[-1] - nums[3],
            nums[-2] - nums[2],
            nums[-3] - nums[1],
            nums[-4] - nums[0]
        )`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Bloomberg']
      },
      {
        id: 'sw-83',
        title: 'Number of Arithmetic Triplets',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-arithmetic-triplets/',
        description: 'Given a strictly increasing integer array nums and a positive integer diff, return the number of unique arithmetic triplets where nums[j] - nums[i] == diff and nums[k] - nums[j] == diff.',
        language: 'python',
        solution: `class Solution:
    def arithmeticTriplets(self, nums: List[int], diff: int) -> int:
        seen = set(nums)
        result = 0
        for num in nums:
            if num + diff in seen and num + 2 * diff in seen:
                result += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'sw-84',
        title: 'Continuous Subarray Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/continuous-subarray-sum/',
        description: 'Given an integer array nums and an integer k, return true if nums has a good subarray — a subarray of length at least 2 whose sum is a multiple of k.',
        language: 'python',
        solution: `class Solution:
    def checkSubarraySum(self, nums: List[int], k: int) -> bool:
        remainder_map = {0: -1}
        prefix = 0
        for i, num in enumerate(nums):
            prefix = (prefix + num) % k
            if prefix in remainder_map:
                if i - remainder_map[prefix] >= 2:
                    return True
            else:
                remainder_map[prefix] = i
        return False`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Goldman Sachs']
      },
      {
        id: 'sw-85',
        title: 'Subarray Sum Equals K',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/',
        description: 'Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k.',
        language: 'python',
        solution: `class Solution:
    def subarraySum(self, nums: List[int], k: int) -> int:
        from collections import defaultdict
        count = defaultdict(int)
        count[0] = 1
        prefix = result = 0
        for num in nums:
            prefix += num
            result += count[prefix - k]
            count[prefix] += 1
        return result`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'sw-86',
        title: 'Longest Subarray of 1s After Deleting One Element',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/',
        description: 'Given a binary array nums, delete one element and return the size of the longest non-empty subarray containing only 1s.',
        language: 'python',
        solution: `class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        left = zeros = result = 0
        for right in range(len(nums)):
            if nums[right] == 0:
                zeros += 1
            while zeros > 1:
                if nums[left] == 0:
                    zeros -= 1
                left += 1
            result = max(result, right - left)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Uber']
      },
      {
        id: 'sw-87',
        title: 'Maximum Number of Non-Overlapping Subarrays With Sum Equals Target',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/',
        description: 'Given an array nums and an integer target, return the maximum number of non-empty non-overlapping subarrays such that the sum of values equals target.',
        language: 'python',
        solution: `class Solution:
    def maxNonOverlapping(self, nums: List[int], target: int) -> int:
        seen = {0}
        prefix = result = 0
        last_end = -1
        prefix_map = {0: -1}
        for i, num in enumerate(nums):
            prefix += num
            if prefix - target in prefix_map and prefix_map[prefix - target] >= last_end:
                result += 1
                last_end = i
                prefix_map = {prefix: i}
            else:
                prefix_map[prefix] = i
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'sw-88',
        title: 'Count Subarrays with Score Less Than K',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/count-subarrays-with-score-less-than-k/',
        description: 'Given an integer array nums and a long integer k, return the number of non-empty subarrays whose score is strictly less than k. Score is defined as sum * length.',
        language: 'python',
        solution: `class Solution:
    def countSubarrays(self, nums: List[int], k: int) -> int:
        left = curr_sum = result = 0
        for right in range(len(nums)):
            curr_sum += nums[right]
            while curr_sum * (right - left + 1) >= k:
                curr_sum -= nums[left]
                left += 1
            result += right - left + 1
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
      },
      {
        id: 'sw-89',
        title: 'Maximum Strength of a Group',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-strength-of-a-group/',
        description: 'Given an integer array nums, return the maximum strength of a non-empty group of students. Strength is the product of all elements in the selected subsequence.',
        language: 'python',
        solution: `class Solution:
    def maxStrength(self, nums: List[int]) -> int:
        if len(nums) == 1:
            return nums[0]
        nums.sort()
        result = 1
        i = 0
        while i < len(nums) - 1:
            if nums[i] < 0 and nums[i + 1] < 0:
                result *= nums[i] * nums[i + 1]
                i += 2
            else:
                i += 1
        for num in nums:
            if num > 1:
                result *= num
        return result if result != 1 else max(nums)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'sw-90',
        title: 'Maximum Tastiness of Candy Basket',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-tastiness-of-candy-basket/',
        description: 'Given an array price and integer k, return the maximum tastiness of a candy basket. Tastiness is the minimum absolute difference between prices of any two candies in the basket.',
        language: 'python',
        solution: `class Solution:
    def maximumTastiness(self, price: List[int], k: int) -> int:
        price.sort()
        def canAchieve(mid: int) -> bool:
            count = 1
            last = price[0]
            for i in range(1, len(price)):
                if price[i] - last >= mid:
                    count += 1
                    last = price[i]
                    if count >= k:
                        return True
            return False
        lo, hi = 0, price[-1] - price[0]
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if canAchieve(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'sw-91',
        title: 'Longest Even Odd Subarray With Threshold',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/longest-even-odd-subarray-with-threshold/',
        description: 'Given an integer array nums and integer threshold, return the length of the longest subarray that satisfies: starts with even number, alternates even/odd, all elements <= threshold.',
        language: 'python',
        solution: `class Solution:
    def longestAlternatingSubarray(self, nums: List[int], threshold: int) -> int:
        result = 0
        i = 0
        while i < len(nums):
            if nums[i] % 2 == 0 and nums[i] <= threshold:
                j = i + 1
                while j < len(nums) and nums[j] <= threshold and nums[j] % 2 != nums[j-1] % 2:
                    j += 1
                result = max(result, j - i)
                i = j
            else:
                i += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Samsung', 'Microsoft']
      },
      {
        id: 'sw-92',
        title: 'Maximum Sum of Subarray Less Than or Equal to K',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/',
        description: 'Given an m x n matrix and an integer k, return the max sum of a rectangle in the matrix such that its sum is no larger than k.',
        language: 'python',
        solution: `class Solution:
    def maxSumSubmatrix(self, matrix: List[List[int]], k: int) -> int:
        from sortedcontainers import SortedList
        m, n = len(matrix), len(matrix[0])
        result = float('-inf')
        for left in range(n):
            row_sum = [0] * m
            for right in range(left, n):
                for i in range(m):
                    row_sum[i] += matrix[i][right]
                sl = SortedList([0])
                prefix = 0
                for s in row_sum:
                    prefix += s
                    idx = sl.bisect_left(prefix - k)
                    if idx < len(sl):
                        result = max(result, prefix - sl[idx])
                    sl.add(prefix)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'sw-93',
        title: 'Find the Longest Semi-Repetitive Substring',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-longest-semi-repetitive-substring/',
        description: 'Given a digit string s, return the length of the longest semi-repetitive substring. A semi-repetitive substring has at most one consecutive pair of equal digits.',
        language: 'python',
        solution: `class Solution:
    def longestSemiRepetitiveSubstring(self, s: str) -> int:
        left = result = 1
        pairs = 0
        for right in range(1, len(s)):
            if s[right] == s[right - 1]:
                pairs += 1
            while pairs > 1:
                if s[left] == s[left + 1]:
                    pairs -= 1
                left += 1
            result = max(result, right - left + 1)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'sw-94',
        title: 'Minimum Window Subsequence',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-window-subsequence/',
        description: 'Given strings s1 and s2, return the minimum contiguous substring of s1 that contains s2 as a subsequence. If no such window exists, return empty string.',
        language: 'python',
        solution: `class Solution:
    def minWindow(self, s1: str, s2: str) -> str:
        result = ''
        i = 0
        while i < len(s1):
            j = 0
            while i < len(s1) and j < len(s2):
                if s1[i] == s2[j]:
                    j += 1
                i += 1
            if j == len(s2):
                end = i
                i -= 1
                j -= 1
                while j >= 0:
                    if s1[i] == s2[j]:
                        j -= 1
                    i -= 1
                i += 1
                if not result or end - i < len(result):
                    result = s1[i:end]
                i += 1
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'sw-95',
        title: 'Longest Subarray with Sum Divisible by K',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-subarray-with-sum-divisible-by-k/',
        description: 'Given an integer array nums and integer k, return the length of the longest subarray with sum divisible by k.',
        language: 'python',
        solution: `class Solution:
    def longestSubarray(self, nums: List[int], k: int) -> int:
        remainder_map = {0: -1}
        prefix = result = 0
        for i, num in enumerate(nums):
            prefix = (prefix + num) % k
            if prefix in remainder_map:
                result = max(result, i - remainder_map[prefix])
            else:
                remainder_map[prefix] = i
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Goldman Sachs']
      },
      {
        id: 'sw-96',
        title: 'Maximum Difference Between Increasing Elements',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-difference-between-increasing-elements/',
        description: 'Given an integer array nums, return the maximum difference nums[j] - nums[i] such that 0 <= i < j <= n-1 and nums[i] < nums[j]. Return -1 if no such pair exists.',
        language: 'python',
        solution: `class Solution:
    def maximumDifference(self, nums: List[int]) -> int:
        min_val = nums[0]
        result = -1
        for i in range(1, len(nums)):
            if nums[i] > min_val:
                result = max(result, nums[i] - min_val)
            else:
                min_val = nums[i]
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Twitter']
      },
      {
        id: 'sw-97',
        title: 'Count Number of Texts',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/count-number-of-texts/',
        description: 'Given a string pressedKeys of digits, return the number of possible text messages Alice could have sent. Keys 2-6 and 8 map to 3 letters, keys 7 and 9 map to 4 letters.',
        language: 'python',
        solution: `class Solution:
    def countTexts(self, pressedKeys: str) -> int:
        MOD = 10**9 + 7
        n = len(pressedKeys)
        dp = [0] * (n + 1)
        dp[0] = 1
        for i in range(1, n + 1):
            dp[i] = dp[i - 1]
            if i >= 2 and pressedKeys[i-1] == pressedKeys[i-2]:
                dp[i] = (dp[i] + dp[i-2]) % MOD
            if i >= 3 and pressedKeys[i-1] == pressedKeys[i-2] == pressedKeys[i-3]:
                dp[i] = (dp[i] + dp[i-3]) % MOD
            if i >= 4 and pressedKeys[i-1] in '79' and pressedKeys[i-1] == pressedKeys[i-2] == pressedKeys[i-3] == pressedKeys[i-4]:
                dp[i] = (dp[i] + dp[i-4]) % MOD
        return dp[n]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'sw-98',
        title: 'Maximum Profit in Job Scheduling',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-profit-in-job-scheduling/',
        description: 'Given start, end, and profit arrays for n jobs, return the maximum profit you can take such that there are no two jobs with overlapping time ranges.',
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
        id: 'sw-99',
        title: 'Maximum Beats Per Minute Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-sum-of-subarray-less-than-or-equal-to-k/',
        description: 'Given an integer array nums and integer k, return the maximum sum of a contiguous subarray whose sum is less than or equal to k.',
        language: 'python',
        solution: `class Solution:
    def maxSumSubarray(self, nums: List[int], k: int) -> int:
        from sortedcontainers import SortedList
        sl = SortedList([0])
        prefix = result = 0
        for num in nums:
            prefix += num
            idx = sl.bisect_left(prefix - k)
            if idx < len(sl):
                result = max(result, prefix - sl[idx])
            sl.add(prefix)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'sw-100',
        title: 'Maximum Number of Balls in a Box',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-balls-in-a-box/',
        description: 'Given lowLimit and highLimit, return the maximum number of balls in a box. Ball i goes into box with number equal to sum of digits of i.',
        language: 'python',
        solution: `class Solution:
    def countBalls(self, lowLimit: int, highLimit: int) -> int:
        from collections import defaultdict
        boxes = defaultdict(int)
        for i in range(lowLimit, highLimit + 1):
            boxes[sum(int(d) for d in str(i))] += 1
        return max(boxes.values())`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'sw-101',
        title: 'Minimum Adjacent Swaps for K Consecutive Ones',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-adjacent-swaps-for-k-consecutive-ones/',
        description: 'Given a binary array nums and integer k, return the minimum number of adjacent swaps to make k consecutive 1s in the array.',
        language: 'python',
        solution: `class Solution:
    def minMoves(self, nums: List[int], k: int) -> int:
        ones = [i for i, x in enumerate(nums) if x == 1]
        n = len(ones)
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + ones[i]
        result = float('inf')
        for i in range(n - k + 1):
            mid = i + k // 2
            median = ones[mid]
            left_sum = median * (mid - i) - (prefix[mid] - prefix[i])
            right_sum = (prefix[i + k] - prefix[mid + 1]) - median * (i + k - mid - 1)
            result = min(result, left_sum + right_sum)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'sw-102',
        title: 'Maximum White Tiles Covered by a Carpet',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/',
        description: 'Given a 2D array tiles of white tile ranges and integer carpetLen, return the maximum number of white tiles covered by placing one carpet of length carpetLen.',
        language: 'python',
        solution: `class Solution:
    def maximumWhiteTiles(self, tiles: List[List[int]], carpetLen: int) -> int:
        from bisect import bisect_right
        tiles.sort()
        n = len(tiles)
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + tiles[i][1] - tiles[i][0] + 1
        result = 0
        for i in range(n):
            end = tiles[i][0] + carpetLen - 1
            j = bisect_right(tiles, [end, float('inf')]) - 1
            covered = prefix[j + 1] - prefix[i]
            if tiles[j][1] > end:
                covered -= tiles[j][1] - end
            result = max(result, covered)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'sw-103',
        title: 'Number of Subarrays with GCD Equal to K',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-subarrays-with-gcd-equal-to-k/',
        description: 'Given an integer array nums and integer k, return the number of subarrays whose GCD equals k.',
        language: 'python',
        solution: `class Solution:
    def subarrayGCD(self, nums: List[int], k: int) -> int:
        from math import gcd
        result = 0
        for i in range(len(nums)):
            curr_gcd = 0
            for j in range(i, len(nums)):
                curr_gcd = gcd(curr_gcd, nums[j])
                if curr_gcd == k:
                    result += 1
                elif curr_gcd < k:
                    break
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'sw-104',
        title: 'Minimum Operations to Make All Array Elements Equal',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-operations-to-make-all-array-elements-equal/',
        description: 'Given an integer array nums and queries array, for each query find the minimum operations to make all elements equal to query value, where one operation increments or decrements an element by 1.',
        language: 'python',
        solution: `class Solution:
    def minOperations(self, nums: List[int], queries: List[int]) -> List[int]:
        from bisect import bisect_left
        nums.sort()
        n = len(nums)
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + nums[i]
        result = []
        for q in queries:
            idx = bisect_left(nums, q)
            left_cost = q * idx - prefix[idx]
            right_cost = (prefix[n] - prefix[idx]) - q * (n - idx)
            result.append(left_cost + right_cost)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'sw-105',
        title: 'Longest Subarray with Absolute Difference At Most Limit',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/',
        description: 'Given an integer array nums and an integer limit, return the size of the longest subarray such that the absolute difference between any two elements is less than or equal to limit.',
        language: 'python',
        solution: `class Solution:
    def longestSubarray(self, nums: List[int], limit: int) -> int:
        from collections import deque
        max_dq, min_dq = deque(), deque()
        left = result = 0
        for right in range(len(nums)):
            while max_dq and nums[max_dq[-1]] <= nums[right]:
                max_dq.pop()
            while min_dq and nums[min_dq[-1]] >= nums[right]:
                min_dq.pop()
            max_dq.append(right)
            min_dq.append(right)
            while nums[max_dq[0]] - nums[min_dq[0]] > limit:
                if max_dq[0] == left: max_dq.popleft()
                if min_dq[0] == left: min_dq.popleft()
                left += 1
            result = max(result, right - left + 1)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
    ],
};
