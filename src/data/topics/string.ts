import type { Topic } from '../../types';

export const stringTopic: Topic = {
    id: 'string',
    name: 'String',
    icon: '🔤',
    description: 'Problems involving string manipulation, pattern matching, and character operations.',
    color: '#4ECDC4',
    problems: [
      {
  id: 'str-1',
  title: 'Valid Anagram',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/valid-anagram/',
  description: 'Given two strings s and t, return true if t is an anagram of s, and false otherwise.',
  language: 'python',
  solution: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        from collections import Counter
        return Counter(s) == Counter(t)`,
  companies: ['Facebook', 'Amazon', 'Microsoft']
},
      {
        id: 'str-2',
        title: 'Longest Palindromic Substring',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-palindromic-substring/',
        description: 'Given a string s, return the longest palindromic substring in s.',
        language: 'python',
        solution: `class Solution:
    def longestPalindrome(self, s: str) -> str:
        result = ""
        for i in range(len(s)):
            # Odd length
            left, right = i, i
            while left >= 0 and right < len(s) and s[left] == s[right]:
                if right - left + 1 > len(result):
                    result = s[left:right+1]
                left -= 1
                right += 1
            # Even length
            left, right = i, i + 1
            while left >= 0 and right < len(s) and s[left] == s[right]:
                if right - left + 1 > len(result):
                    result = s[left:right+1]
                left -= 1
                right += 1
        return result`,
        companies: ['Amazon', 'Google', 'Adobe']
      },
      {
        id: 'str-3',
        title: 'Group Anagrams',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/group-anagrams/',
        description: 'Given an array of strings strs, group the anagrams together.',
        language: 'python',
        solution: `class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        from collections import defaultdict
        anagram_map = defaultdict(list)
        for s in strs:
            key = ''.join(sorted(s))
            anagram_map[key].append(s)
        return list(anagram_map.values())`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Facebook']
      },
      {
        id: 'str-4',
        title: 'Longest Common Prefix',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/longest-common-prefix/',
        description: 'Write a function to find the longest common prefix string amongst an array of strings.',
        language: 'python',
        solution: `class Solution:
    def longestCommonPrefix(self, strs: List[str]) -> str:
        if not strs:
            return ""
        prefix = strs[0]
        for s in strs[1:]:
            while not s.startswith(prefix):
                prefix = prefix[:-1]
                if not prefix:
                    return ""
        return prefix`,
        companies: ['Google', 'Amazon', 'Apple']
      },
      {
  id: 'str-5',
  title: 'Valid Anagram',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/valid-anagram/',
  description: 'Check if two strings are anagrams.',
  language: 'python',
  solution: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        from collections import Counter
        return Counter(s) == Counter(t)`,
        companies: ['Facebook', 'Amazon', 'Microsoft']
},

{
  id: 'str-6',
  title: 'First Unique Character in a String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/first-unique-character-in-a-string/',
  description: 'Find the first non-repeating character index.',
  language: 'python',
  solution: `class Solution:
    def firstUniqChar(self, s: str) -> int:
        from collections import Counter
        count = Counter(s)
        for i, ch in enumerate(s):
            if count[ch] == 1:
                return i
        return -1`,
        companies: ['Amazon', 'Google', 'Bloomberg']
},

{
  id: 'str-7',
  title: 'Valid Palindrome',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/valid-palindrome/',
  description: 'Check if string is palindrome ignoring non-alphanumeric.',
  language: 'python',
  solution: `class Solution:
    def isPalindrome(self, s: str) -> bool:
        filtered = [c.lower() for c in s if c.isalnum()]
        return filtered == filtered[::-1]`,
        companies: ['Facebook', 'Apple', 'Microsoft']
},

{
  id: 'str-8',
  title: 'Longest Substring Without Repeating Characters',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
  description: 'Sliding window to find longest substring with unique characters.',
  language: 'python',
  solution: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        seen = set()
        left = 0
        res = 0
        
        for right in range(len(s)):
            while s[right] in seen:
                seen.remove(s[left])
                left += 1
            seen.add(s[right])
            res = max(res, right - left + 1)
        
        return res`,
        companies: ['Amazon', 'Google', 'Facebook', 'Adobe']
},

{
  id: 'str-9',
  title: 'Group Anagrams',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/group-anagrams/',
  description: 'Group strings that are anagrams.',
  language: 'python',
  solution: `class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        from collections import defaultdict
        mp = defaultdict(list)
        
        for s in strs:
            key = tuple(sorted(s))
            mp[key].append(s)
        
        return list(mp.values())`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Facebook']
},

{
  id: 'str-10',
  title: 'Longest Palindromic Substring',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-palindromic-substring/',
  description: 'Expand around center to find longest palindrome.',
  language: 'python',
  solution: `class Solution:
    def longestPalindrome(self, s: str) -> str:
        res = ""
        
        def expand(l, r):
            while l >= 0 and r < len(s) and s[l] == s[r]:
                l -= 1
                r += 1
            return s[l+1:r]
        
        for i in range(len(s)):
            res = max(res, expand(i, i), expand(i, i+1), key=len)
        
        return res`,
        companies: ['Amazon', 'Google', 'Adobe']
},

{
  id: 'str-11',
  title: 'Minimum Window Substring',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-window-substring/',
  description: 'Find minimum substring containing all characters of target.',
  language: 'python',
  solution: `class Solution:
    def minWindow(self, s: str, t: str) -> str:
        from collections import Counter
        need = Counter(t)
        missing = len(t)
        left = start = end = 0
        
        for right, ch in enumerate(s, 1):
            if need[ch] > 0:
                missing -= 1
            need[ch] -= 1
            
            if missing == 0:
                while left < right and need[s[left]] < 0:
                    need[s[left]] += 1
                    left += 1
                if end == 0 or right - left < end - start:
                    start, end = left, right
                need[s[left]] += 1
                missing += 1
                left += 1
        
        return s[start:end]`,
        companies: ['Facebook', 'Google', 'Amazon', 'Microsoft', 'Uber']
},

{
  id: 'str-12',
  title: 'String to Integer (atoi)',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/string-to-integer-atoi/',
  description: 'Convert string to integer following rules.',
  language: 'python',
  solution: `class Solution:
    def myAtoi(self, s: str) -> int:
        s = s.strip()
        if not s:
            return 0
        
        sign = 1
        i = 0
        
        if s[0] in ['-', '+']:
            sign = -1 if s[0] == '-' else 1
            i += 1
        
        num = 0
        while i < len(s) and s[i].isdigit():
            num = num * 10 + int(s[i])
            i += 1
        
        num *= sign
        INT_MAX, INT_MIN = 2**31 - 1, -2**31
        
        return max(min(num, INT_MAX), INT_MIN)`,
        companies: ['Amazon', 'Microsoft', 'Apple', 'Bloomberg', 'Adobe']
},

{
  id: 'str-13',
  title: 'Multiply Strings',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/multiply-strings/',
  description: 'Multiply two numbers represented as strings.',
  language: 'python',
  solution: `class Solution:
    def multiply(self, num1: str, num2: str) -> str:
        if num1 == "0" or num2 == "0":
            return "0"
        
        res = [0] * (len(num1) + len(num2))
        
        for i in reversed(range(len(num1))):
            for j in reversed(range(len(num2))):
                mul = int(num1[i]) * int(num2[j])
                sum_ = mul + res[i + j + 1]
                
                res[i + j + 1] = sum_ % 10
                res[i + j] += sum_ // 10
        
        result = ''.join(map(str, res)).lstrip('0')
        return result`,
        companies: ['Facebook', 'Google', 'Microsoft', 'Twitter', 'Airbnb']
},

{
  id: 'str-14',
  title: 'Zigzag Conversion',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/zigzag-conversion/',
  description: 'Convert string into zigzag pattern.',
  language: 'python',
  solution: `class Solution:
    def convert(self, s: str, numRows: int) -> str:
        if numRows == 1:
            return s
        
        rows = [""] * numRows
        curr, step = 0, 1
        
        for char in s:
            rows[curr] += char
            if curr == 0:
                step = 1
            elif curr == numRows - 1:
                step = -1
            curr += step
        
        return "".join(rows)`,
        companies: ['Google', 'Amazon', 'Adobe', 'Bloomberg', 'Uber']
},
{
  id: 'str-15',
  title: 'Encode and Decode Strings',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/encode-and-decode-strings/',
  description: 'Design an algorithm to encode a list of strings to a single string and decode it back.',
  language: 'python',
  solution: `class Solution:
    def encode(self, strs: List[str]) -> str:
        return ''.join(f'{len(s)}#{s}' for s in strs)

    def decode(self, s: str) -> List[str]:
        res = []
        i = 0
        while i < len(s):
            j = s.index('#', i)
            length = int(s[i:j])
            res.append(s[j+1:j+1+length])
            i = j + 1 + length
        return res`,
        companies: ['Google', 'Facebook', 'Airbnb', 'LinkedIn', 'Palantir']
},
{
  id: 'str-16',
  title: 'Reverse Words in a String',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/reverse-words-in-a-string/',
  description: 'Given a string, reverse the order of words.',
  language: 'python',
  solution: `class Solution:
    def reverseWords(self, s: str) -> str:
        return ' '.join(s.split()[::-1])`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Bloomberg']
},
{
  id: 'str-17',
  title: 'Count and Say',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/count-and-say/',
  description: 'Generate the nth term of the count-and-say sequence.',
  language: 'python',
  solution: `class Solution:
    def countAndSay(self, n: int) -> str:
        result = "1"
        for _ in range(n - 1):
            curr = ""
            i = 0
            while i < len(result):
                count = 1
                while i + count < len(result) and result[i] == result[i + count]:
                    count += 1
                curr += str(count) + result[i]
                i += count
            result = curr
        return result`,
        companies: ['Amazon', 'Microsoft', 'Bloomberg', 'Google', 'Uber']
},
{
  id: 'str-18',
  title: 'Longest Repeating Character Replacement',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-repeating-character-replacement/',
  description: 'Find the longest substring with same characters after at most k replacements.',
  language: 'python',
  solution: `class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        count = {}
        left = 0
        max_freq = 0
        res = 0

        for right in range(len(s)):
            count[s[right]] = count.get(s[right], 0) + 1
            max_freq = max(max_freq, count[s[right]])

            while (right - left + 1) - max_freq > k:
                count[s[left]] -= 1
                left += 1

            res = max(res, right - left + 1)

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Snapchat']
},
{
  id: 'str-19',
  title: 'Find All Anagrams in a String',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/find-all-anagrams-in-a-string/',
  description: 'Find all starting indices of anagrams of pattern p in string s.',
  language: 'python',
  solution: `class Solution:
    def findAnagrams(self, s: str, p: str) -> List[int]:
        from collections import Counter
        p_count = Counter(p)
        s_count = Counter(s[:len(p)])
        res = []

        if s_count == p_count:
            res.append(0)

        for i in range(len(p), len(s)):
            s_count[s[i]] += 1
            s_count[s[i - len(p)]] -= 1
            if s_count[s[i - len(p)]] == 0:
                del s_count[s[i - len(p)]]
            if s_count == p_count:
                res.append(i - len(p) + 1)

        return res`,
        companies: ['Facebook', 'Google', 'Amazon', 'Samsung', 'Adobe']
},
{
  id: 'str-20',
  title: 'Palindrome Partitioning',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/palindrome-partitioning/',
  description: 'Partition a string such that every substring of the partition is a palindrome.',
  language: 'python',
  solution: `class Solution:
    def partition(self, s: str) -> List[List[str]]:
        res = []

        def isPalin(sub):
            return sub == sub[::-1]

        def backtrack(start, path):
            if start == len(s):
                res.append(path[:])
                return
            for end in range(start + 1, len(s) + 1):
                if isPalin(s[start:end]):
                    path.append(s[start:end])
                    backtrack(end, path)
                    path.pop()

        backtrack(0, [])
        return res`,
        companies: ['Google', 'Amazon', 'Microsoft', 'Apple', 'Uber']
},
{
  id: 'str-21',
  title: 'Word Break',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/word-break/',
  description: 'Determine if a string can be segmented into words from a dictionary.',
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

        return dp[len(s)]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Bloomberg']
},
{
  id: 'str-22',
  title: 'Regular Expression Matching',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/regular-expression-matching/',
  description: 'Implement regular expression matching with support for . and *.',
  language: 'python',
  solution: `class Solution:
    def isMatch(self, s: str, p: str) -> bool:
        dp = [[False] * (len(p) + 1) for _ in range(len(s) + 1)]
        dp[0][0] = True

        for j in range(1, len(p) + 1):
            if p[j-1] == '*':
                dp[0][j] = dp[0][j-2]

        for i in range(1, len(s) + 1):
            for j in range(1, len(p) + 1):
                if p[j-1] == '*':
                    dp[i][j] = dp[i][j-2]
                    if p[j-2] == '.' or p[j-2] == s[i-1]:
                        dp[i][j] = dp[i][j] or dp[i-1][j]
                elif p[j-1] == '.' or p[j-1] == s[i-1]:
                    dp[i][j] = dp[i-1][j-1]

        return dp[len(s)][len(p)]`,
        companies: ['Google', 'Facebook', 'Amazon', 'Microsoft', 'Uber']
},
{
  id: 'str-23',
  title: 'Decode Ways',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/decode-ways/',
  description: 'Count the number of ways to decode a digit string into letters.',
  language: 'python',
  solution: `class Solution:
    def numDecodings(self, s: str) -> int:
        if not s or s[0] == '0':
            return 0

        dp = [0] * (len(s) + 1)
        dp[0] = 1
        dp[1] = 1

        for i in range(2, len(s) + 1):
            one = int(s[i-1])
            two = int(s[i-2:i])

            if one >= 1:
                dp[i] += dp[i-1]
            if 10 <= two <= 26:
                dp[i] += dp[i-2]

        return dp[len(s)]`,
        companies: ['Amazon', 'Microsoft', 'Google', 'Facebook', 'Bloomberg']
},
{
  id: 'str-24',
  title: 'Scramble String',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/scramble-string/',
  description: 'Determine if one string is a scrambled version of another string.',
  language: 'python',
  solution: `class Solution:
    def isScramble(self, s1: str, s2: str) -> bool:
        from functools import lru_cache

        @lru_cache(None)
        def dp(a, b):
            if a == b:
                return True
            if sorted(a) != sorted(b):
                return False
            n = len(a)
            for i in range(1, n):
                if (dp(a[:i], b[:i]) and dp(a[i:], b[i:])) or \
                   (dp(a[:i], b[n-i:]) and dp(a[i:], b[:n-i])):
                    return True
            return False

        return dp(s1, s2)`,
        companies: ['Google', 'Amazon', 'Bloomberg', 'Uber', 'Palantir']
},
{
  id: 'str-25',
  title: 'Text Justification',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/text-justification/',
  description: 'Format text such that each line has exactly maxWidth characters and is fully justified.',
  language: 'python',
  solution: `class Solution:
    def fullJustify(self, words: List[str], maxWidth: int) -> List[str]:
        res = []
        line = []
        line_len = 0

        for word in words:
            if line_len + len(word) + len(line) > maxWidth:
                for i in range(maxWidth - line_len):
                    line[i % (len(line) - 1 or 1)] += ' '
                res.append(''.join(line))
                line = []
                line_len = 0
            line.append(word)
            line_len += len(word)

        res.append(' '.join(line).ljust(maxWidth))
        return res`,
        companies: ['Google', 'Facebook', 'Airbnb', 'LinkedIn', 'Dropbox']
},
{
  id: 'str-26',
  title: 'Longest Valid Parentheses',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/longest-valid-parentheses/',
  description: 'Find the length of the longest valid parentheses substring.',
  language: 'python',
  solution: `class Solution:
    def longestValidParentheses(self, s: str) -> int:
        stack = [-1]
        res = 0

        for i, ch in enumerate(s):
            if ch == '(':
                stack.append(i)
            else:
                stack.pop()
                if not stack:
                    stack.append(i)
                else:
                    res = max(res, i - stack[-1])

        return res`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
},
{
  id: 'str-27',
  title: 'Integer to Roman',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/integer-to-roman/',
  description: 'Convert an integer to its roman numeral representation.',
  language: 'python',
  solution: `class Solution:
    def intToRoman(self, num: int) -> str:
        val_sym = [
            (1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'),
            (100, 'C'), (90, 'XC'), (50, 'L'), (40, 'XL'),
            (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')
        ]
        res = ""

        for val, sym in val_sym:
            while num >= val:
                res += sym
                num -= val

        return res`,
        companies: ['Amazon', 'Bloomberg', 'Adobe', 'Google', 'Uber']
},
{
  id: 'str-28',
  title: 'Roman to Integer',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/roman-to-integer/',
  description: 'Convert a roman numeral string to its integer representation.',
  language: 'python',
  solution: `class Solution:
    def romanToInt(self, s: str) -> int:
        roman = {
            'I': 1, 'V': 5, 'X': 10, 'L': 50,
            'C': 100, 'D': 500, 'M': 1000
        }
        res = 0

        for i in range(len(s)):
            if i + 1 < len(s) and roman[s[i]] < roman[s[i+1]]:
                res -= roman[s[i]]
            else:
                res += roman[s[i]]

        return res`,
        companies: ['Amazon', 'Bloomberg', 'Adobe', 'Microsoft', 'Apple']
},
{
  id: 'str-29',
  title: 'Wildcard Matching',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/wildcard-matching/',
  description: 'Implement wildcard pattern matching with support for ? and *.',
  language: 'python',
  solution: `class Solution:
    def isMatch(self, s: str, p: str) -> bool:
        dp = [[False] * (len(p) + 1) for _ in range(len(s) + 1)]
        dp[0][0] = True

        for j in range(1, len(p) + 1):
            if p[j-1] == '*':
                dp[0][j] = dp[0][j-1]

        for i in range(1, len(s) + 1):
            for j in range(1, len(p) + 1):
                if p[j-1] == '*':
                    dp[i][j] = dp[i-1][j] or dp[i][j-1]
                elif p[j-1] == '?' or p[j-1] == s[i-1]:
                    dp[i][j] = dp[i-1][j-1]

        return dp[len(s)][len(p)]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
},
{
  id: 'str-30',
  title: 'Word Search',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/word-search/',
  description: 'Given a 2D board and a word, find if the word exists in the grid.',
  language: 'python',
  solution: `class Solution:
    def exist(self, board: List[List[str]], word: str) -> bool:
        rows, cols = len(board), len(board[0])

        def dfs(r, c, i):
            if i == len(word):
                return True
            if r < 0 or c < 0 or r >= rows or c >= cols or board[r][c] != word[i]:
                return False
            temp = board[r][c]
            board[r][c] = '#'
            found = (dfs(r+1, c, i+1) or dfs(r-1, c, i+1) or
                     dfs(r, c+1, i+1) or dfs(r, c-1, i+1))
            board[r][c] = temp
            return found

        for r in range(rows):
            for c in range(cols):
                if dfs(r, c, 0):
                    return True
        return False`,
  companies: ['Amazon', 'Microsoft', 'Facebook', 'Google', 'Adobe']
},
{
  id: 'str-31',
  title: 'Implement strStr()',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/',
  description: 'Return the index of the first occurrence of needle in haystack, or -1 if not found.',
  language: 'python',
  solution: `class Solution:
    def strStr(self, haystack: str, needle: str) -> int:
        if not needle:
            return 0

        n, m = len(haystack), len(needle)
        for i in range(n - m + 1):
            if haystack[i:i+m] == needle:
                return i

        return -1`,
        companies: ['Facebook', 'Amazon', 'Microsoft', 'Google', 'Apple']
},
{
  id: 'str-32',
  title: 'Longest Common Subsequence',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-common-subsequence/',
  description: 'Find the length of the longest common subsequence between two strings.',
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
  id: 'str-33',
  title: 'Edit Distance',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/edit-distance/',
  description: 'Find the minimum number of operations to convert one string to another.',
  language: 'python',
  solution: `class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        m, n = len(word1), len(word2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]

        for i in range(m + 1):
            dp[i][0] = i
        for j in range(n + 1):
            dp[0][j] = j

        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if word1[i-1] == word2[j-1]:
                    dp[i][j] = dp[i-1][j-1]
                else:
                    dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])

        return dp[m][n]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
},
{
  id: 'str-34',
  title: 'Palindrome Pairs',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/palindrome-pairs/',
  description: 'Find all pairs of indices where concatenation of two words forms a palindrome.',
  language: 'python',
  solution: `class Solution:
    def palindromePairs(self, words: List[str]) -> List[List[int]]:
        word_map = {word: i for i, word in enumerate(words)}
        res = []

        def isPalin(s):
            return s == s[::-1]

        for i, word in enumerate(words):
            for j in range(len(word) + 1):
                prefix = word[:j]
                suffix = word[j:]

                if isPalin(prefix):
                    rev_suffix = suffix[::-1]
                    if rev_suffix in word_map and word_map[rev_suffix] != i:
                        res.append([word_map[rev_suffix], i])

                if j != len(word) and isPalin(suffix):
                    rev_prefix = prefix[::-1]
                    if rev_prefix in word_map and word_map[rev_prefix] != i:
                        res.append([i, word_map[rev_prefix]])

        return res`,
        companies: ['Google', 'Amazon', 'Airbnb', 'LinkedIn', 'Palantir']
},
{
  id: 'str-35',
  title: 'Short Encoding of Words',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/short-encoding-of-words/',
  description: 'Find the length of the shortest reference string for encoding a list of words.',
  language: 'python',
  solution: `class Solution:
    def minimumLengthEncoding(self, words: List[str]) -> int:
        word_set = set(words)

        for word in words:
            for k in range(1, len(word)):
                word_set.discard(word[k:])

        return sum(len(word) + 1 for word in word_set)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
},
{
  id: 'str-36',
  title: 'Repeated DNA Sequences',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/repeated-dna-sequences/',
  description: 'Find all 10-letter-long sequences that occur more than once in a DNA string.',
  language: 'python',
  solution: `class Solution:
    def findRepeatedDnaSequences(self, s: str) -> List[str]:
        seen = set()
        repeated = set()

        for i in range(len(s) - 9):
            seq = s[i:i+10]
            if seq in seen:
                repeated.add(seq)
            seen.add(seq)

        return list(repeated)`,
        companies: ['LinkedIn', 'Google', 'Amazon', 'Microsoft', 'Bloomberg']
},
{
  id: 'str-37',
  title: 'Ransom Note',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/ransom-note/',
  description: 'Determine if a ransom note can be constructed from the letters in a magazine.',
  language: 'python',
  solution: `class Solution:
    def canConstruct(self, ransomNote: str, magazine: str) -> bool:
        from collections import Counter
        mag_count = Counter(magazine)

        for ch in ransomNote:
            if mag_count[ch] <= 0:
                return False
            mag_count[ch] -= 1

        return True`,
        companies: ['Amazon', 'Google', 'Goldman Sachs', 'Facebook', 'Apple']
},
{
  id: 'str-38',
  title: 'Isomorphic Strings',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/isomorphic-strings/',
  description: 'Determine if two strings are isomorphic, meaning characters can be mapped to each other.',
  language: 'python',
  solution: `class Solution:
    def isIsomorphic(self, s: str, t: str) -> bool:
        s_to_t = {}
        t_to_s = {}

        for cs, ct in zip(s, t):
            if cs in s_to_t and s_to_t[cs] != ct:
                return False
            if ct in t_to_s and t_to_s[ct] != cs:
                return False
            s_to_t[cs] = ct
            t_to_s[ct] = cs

        return True`,
        companies: ['LinkedIn', 'Amazon', 'Google', 'Facebook', 'Twitter']
},
{
  id: 'str-39',
  title: 'Word Pattern',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/word-pattern/',
  description: 'Determine if a string follows the same pattern as a given pattern string.',
  language: 'python',
  solution: `class Solution:
    def wordPattern(self, pattern: str, s: str) -> bool:
        words = s.split()
        if len(pattern) != len(words):
            return False

        p_to_w = {}
        w_to_p = {}

        for p, w in zip(pattern, words):
            if p in p_to_w and p_to_w[p] != w:
                return False
            if w in w_to_p and w_to_p[w] != p:
                return False
            p_to_w[p] = w
            w_to_p[w] = p

        return True`,
        companies: ['Google', 'Amazon', 'Dropbox', 'Apple', 'Bloomberg']
},
{
  id: 'str-40',
  title: 'Reverse String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/reverse-string/',
  description: 'Reverse a string in-place using two pointers.',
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
  id: 'str-41',
  title: 'Valid Parentheses',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/valid-parentheses/',
  description: 'Determine if a string of brackets is valid using a stack.',
  language: 'python',
  solution: `class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        mapping = {')': '(', '}': '{', ']': '['}

        for ch in s:
            if ch in mapping:
                top = stack.pop() if stack else '#'
                if mapping[ch] != top:
                    return False
            else:
                stack.append(ch)

        return not stack`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
},
{
  id: 'str-42',
  title: 'Longest Substring with At Most Two Distinct Characters',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/',
  description: 'Find the length of the longest substring with at most two distinct characters.',
  language: 'python',
  solution: `class Solution:
    def lengthOfLongestSubstringTwoDistinct(self, s: str) -> int:
        from collections import defaultdict
        count = defaultdict(int)
        left = 0
        res = 0

        for right in range(len(s)):
            count[s[right]] += 1

            while len(count) > 2:
                count[s[left]] -= 1
                if count[s[left]] == 0:
                    del count[s[left]]
                left += 1

            res = max(res, right - left + 1)

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
},
{
  id: 'str-43',
  title: 'Reorganize String',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/reorganize-string/',
  description: 'Rearrange characters of a string so no two adjacent characters are the same.',
  language: 'python',
  solution: `class Solution:
    def reorganizeString(self, s: str) -> str:
        from collections import Counter
        import heapq

        count = Counter(s)
        heap = [(-freq, ch) for ch, freq in count.items()]
        heapq.heapify(heap)

        res = []
        while len(heap) >= 2:
            freq1, ch1 = heapq.heappop(heap)
            freq2, ch2 = heapq.heappop(heap)
            res.extend([ch1, ch2])
            if freq1 + 1 < 0:
                heapq.heappush(heap, (freq1 + 1, ch1))
            if freq2 + 1 < 0:
                heapq.heappush(heap, (freq2 + 1, ch2))

        if heap:
            freq, ch = heapq.heappop(heap)
            if -freq > 1:
                return ""
            res.append(ch)

        return "".join(res)`,
        companies: ['Google', 'Amazon', 'Microsoft', 'Bloomberg', 'Apple']
},
{
  id: 'str-44',
  title: 'Minimum Remove to Make Valid Parentheses',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/',
  description: 'Remove minimum number of parentheses to make the string valid.',
  language: 'python',
  solution: `class Solution:
    def minRemoveToMakeValid(self, s: str) -> str:
        stack = []
        s = list(s)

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

        return ''.join(s)`,
        companies: ['Facebook', 'Amazon', 'LinkedIn', 'Google', 'Uber']
},
{
  id: 'str-45',
  title: 'Check if Two String Arrays are Equivalent',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/',
  description: 'Determine if two string arrays are equivalent when concatenated.',
  language: 'python',
  solution: `class Solution:
    def arrayStringsAreEqual(self, word1: List[str], word2: List[str]) -> bool:
        return ''.join(word1) == ''.join(word2)`,
        companies: ['Amazon', 'Google', 'Apple', 'Microsoft', 'Samsung']
},
{
  id: 'str-46',
  title: 'Maximum Number of Vowels in a Substring of Given Length',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/',
  description: 'Find the maximum number of vowels in any substring of length k.',
  language: 'python',
  solution: `class Solution:
    def maxVowels(self, s: str, k: int) -> int:
        vowels = set('aeiou')
        count = sum(1 for c in s[:k] if c in vowels)
        res = count

        for i in range(k, len(s)):
            count += (s[i] in vowels) - (s[i-k] in vowels)
            res = max(res, count)

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Adobe', 'Uber']
},
{
  id: 'str-47',
  title: 'Largest Number',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/largest-number/',
  description: 'Arrange numbers to form the largest possible number.',
  language: 'python',
  solution: `class Solution:
    def largestNumber(self, nums: List[int]) -> str:
        from functools import cmp_to_key

        def compare(a, b):
            if a + b > b + a:
                return -1
            elif a + b < b + a:
                return 1
            return 0

        nums = list(map(str, nums))
        nums.sort(key=cmp_to_key(compare))

        result = ''.join(nums)
        return '0' if result[0] == '0' else result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
},
{
  id: 'str-48',
  title: 'Detect Capital',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/detect-capital/',
  description: 'Determine if the usage of capitals in a word is correct.',
  language: 'python',
  solution: `class Solution:
    def detectCapitalUse(self, word: str) -> bool:
        return word.isupper() or word.islower() or word.istitle()`,
        companies: ['Google', 'Amazon', 'Apple', 'Microsoft', 'Twitter']
},
{
  id: 'str-49',
  title: 'Count Palindromic Substrings',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/palindromic-substrings/',
  description: 'Count the number of palindromic substrings in a given string.',
  language: 'python',
  solution: `class Solution:
    def countSubstrings(self, s: str) -> int:
        res = 0

        def expand(left, right):
            count = 0
            while left >= 0 and right < len(s) and s[left] == s[right]:
                count += 1
                left -= 1
                right += 1
            return count

        for i in range(len(s)):
            res += expand(i, i)
            res += expand(i, i + 1)

        return res`,
        companies: ['Amazon', 'Google', 'Facebook', 'LinkedIn', 'Adobe']
},
{
  id: 'str-50',
  title: 'String Compression',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/string-compression/',
  description: 'Compress a character array in-place using counts of repeated characters.',
  language: 'python',
  solution: `class Solution:
    def compress(self, chars: List[str]) -> int:
        write = 0
        i = 0

        while i < len(chars):
            ch = chars[i]
            count = 0

            while i < len(chars) and chars[i] == ch:
                count += 1
                i += 1

            chars[write] = ch
            write += 1

            if count > 1:
                for c in str(count):
                    chars[write] = c
                    write += 1

        return write`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Apple']
},
{
  id: 'str-51',
  title: 'Reverse Vowels of a String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/reverse-vowels-of-a-string/',
  description: 'Reverse only the vowels in a given string.',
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
            s[left], s[right] = s[right], s[left]
            left += 1
            right -= 1

        return ''.join(s)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Uber']
},
{
  id: 'str-52',
  title: 'Add Binary',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/add-binary/',
  description: 'Given two binary strings, return their sum as a binary string.',
  language: 'python',
  solution: `class Solution:
    def addBinary(self, a: str, b: str) -> str:
        res = []
        carry = 0
        i, j = len(a) - 1, len(b) - 1

        while i >= 0 or j >= 0 or carry:
            total = carry
            if i >= 0:
                total += int(a[i])
                i -= 1
            if j >= 0:
                total += int(b[j])
                j -= 1
            res.append(str(total % 2))
            carry = total // 2

        return ''.join(reversed(res))`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Apple']
},
{
  id: 'str-53',
  title: 'Longest Word in Dictionary',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-word-in-dictionary/',
  description: 'Find the longest word that can be built one character at a time from other words in the dictionary.',
  language: 'python',
  solution: `class Solution:
    def longestWord(self, words: List[str]) -> str:
        word_set = set(words)
        res = ""

        for word in words:
            if all(word[:k] in word_set for k in range(1, len(word))):
                if len(word) > len(res) or (len(word) == len(res) and word < res):
                    res = word

        return res`,
        companies: ['Google', 'Amazon', 'Microsoft', 'Uber', 'Snapchat']
},
{
  id: 'str-54',
  title: 'Rotate String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/rotate-string/',
  description: 'Determine if one string can become another after some number of rotations.',
  language: 'python',
  solution: `class Solution:
    def rotateString(self, s: str, goal: str) -> bool:
        if len(s) != len(goal):
            return False
        return goal in s + s`,
        companies: ['Amazon', 'Google', 'Apple', 'Facebook', 'Bloomberg']
},
{
  id: 'str-55',
  title: 'Uncommon Words from Two Sentences',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/uncommon-words-from-two-sentences/',
  description: 'Find all uncommon words from two sentences that appear exactly once in one sentence and not in the other.',
  language: 'python',
  solution: `class Solution:
    def uncommonFromSentences(self, s1: str, s2: str) -> List[str]:
        from collections import Counter
        count = Counter((s1 + ' ' + s2).split())
        return [word for word, freq in count.items() if freq == 1]`,
        companies: ['Amazon', 'Google', 'Facebook', 'Twitter', 'Apple']
},
{
  id: 'str-56',
  title: 'Count and Say',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-segments-in-a-string/',
  description: 'Count the number of segments in a string where a segment is a contiguous sequence of non-space characters.',
  language: 'python',
  solution: `class Solution:
    def countSegments(self, s: str) -> int:
        count = 0
        for i in range(len(s)):
            if s[i] != ' ' and (i == 0 or s[i-1] == ' '):
                count += 1
        return count`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Adobe']
},
{
  id: 'str-57',
  title: 'Reverse Only Letters',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/reverse-only-letters/',
  description: 'Reverse only the letters in a string, keeping non-letter characters in place.',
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
  id: 'str-58',
  title: 'To Lower Case',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/to-lower-case/',
  description: 'Convert all uppercase letters in a string to lowercase.',
  language: 'python',
  solution: `class Solution:
    def toLowerCase(self, s: str) -> str:
        res = []
        for ch in s:
            if 'A' <= ch <= 'Z':
                res.append(chr(ord(ch) + 32))
            else:
                res.append(ch)
        return ''.join(res)`,
        companies: ['Amazon', 'Google', 'Apple', 'Facebook', 'Uber']
},
{
  id: 'str-59',
  title: 'Goal Parser Interpretation',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/goal-parser-interpretation/',
  description: 'Interpret a command string where G means G, () means o, and (al) means al.',
  language: 'python',
  solution: `class Solution:
    def interpret(self, command: str) -> str:
        return command.replace('()', 'o').replace('(al)', 'al')`,
        companies: ['Amazon', 'Google', 'Apple', 'Microsoft', 'Samsung']
},
{
  id: 'str-60',
  title: 'Make The String Great',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/make-the-string-great/',
  description: 'Remove adjacent characters that are same letter but different case to make the string great.',
  language: 'python',
  solution: `class Solution:
    def makeGood(self, s: str) -> str:
        stack = []

        for ch in s:
            if stack and stack[-1] != ch and stack[-1].lower() == ch.lower():
                stack.pop()
            else:
                stack.append(ch)

        return ''.join(stack)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Adobe', 'Bloomberg']
},
{
  id: 'str-61',
  title: 'Longest Common Prefix After Merging',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/find-the-longest-common-prefix-after-merging/',
  description: 'Find the longest prefix that appears in all strings after merging operations.',
  language: 'python',
  solution: `class Solution:
    def longestCommonPrefix(self, arr1: List[int], arr2: List[int]) -> int:
        prefixes = set()

        for num in arr1:
            while num > 0:
                prefixes.add(num)
                num //= 10

        res = 0
        for num in arr2:
            while num > 0:
                if num in prefixes:
                    res = max(res, len(str(num)))
                    break
                num //= 10

        return res`,
        companies: ['Google', 'Amazon', 'Microsoft', 'Apple', 'Uber']
},
{
  id: 'str-62',
  title: 'Remove Duplicate Letters',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/remove-duplicate-letters/',
  description: 'Remove duplicate letters so that every letter appears once and the result is the smallest lexicographic order.',
  language: 'python',
  solution: `class Solution:
    def removeDuplicateLetters(self, s: str) -> str:
        from collections import Counter
        count = Counter(s)
        stack = []
        seen = set()

        for ch in s:
            count[ch] -= 1
            if ch in seen:
                continue
            while stack and ch < stack[-1] and count[stack[-1]] > 0:
                seen.remove(stack.pop())
            stack.append(ch)
            seen.add(ch)

        return ''.join(stack)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
},
{
  id: 'str-63',
  title: 'Sentence Similarity',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/sentence-similarity/',
  description: 'Determine if two sentences are similar given a list of similar word pairs.',
  language: 'python',
  solution: `class Solution:
    def areSentencesSimilar(self, sentence1: List[str], sentence2: List[str], similarPairs: List[List[str]]) -> bool:
        if len(sentence1) != len(sentence2):
            return False

        similar_set = set()
        for a, b in similarPairs:
            similar_set.add((a, b))
            similar_set.add((b, a))

        for w1, w2 in zip(sentence1, sentence2):
            if w1 != w2 and (w1, w2) not in similar_set:
                return False

        return True`,
        companies: ['Google', 'Amazon', 'Facebook', 'LinkedIn', 'Uber']
},
{
  id: 'str-64',
  title: 'Longest Turbulent Subarray',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-turbulent-subarray/',
  description: 'Find the length of the longest turbulent subarray where comparisons alternate between greater and less than.',
  language: 'python',
  solution: `class Solution:
    def maxTurbulenceSize(self, arr: List[int]) -> int:
        n = len(arr)
        if n < 2:
            return n

        res = 1
        inc = dec = 1

        for i in range(1, n):
            if arr[i] > arr[i-1]:
                inc = dec + 1
                dec = 1
            elif arr[i] < arr[i-1]:
                dec = inc + 1
                inc = 1
            else:
                inc = dec = 1
            res = max(res, inc, dec)

        return res`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Adobe']
},
{
  id: 'str-65',
  title: 'Shifting Letters',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/shifting-letters/',
  description: 'Shift each letter of a string by the sum of all shifts from its position to the end.',
  language: 'python',
  solution: `class Solution:
    def shiftingLetters(self, s: str, shifts: List[int]) -> str:
        n = len(s)
        total_shift = 0
        res = list(s)

        for i in range(n - 1, -1, -1):
            total_shift = (total_shift + shifts[i]) % 26
            res[i] = chr((ord(s[i]) - ord('a') + total_shift) % 26 + ord('a'))

        return ''.join(res)`,
        companies: ['Google', 'Amazon', 'Microsoft', 'Apple', 'Twitter']
},
{
  id: 'str-66',
  title: 'Unique Email Addresses',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/unique-email-addresses/',
  description: 'Count the number of unique email addresses after applying local name rules.',
  language: 'python',
  solution: `class Solution:
    def numUniqueEmails(self, emails: List[str]) -> int:
        unique = set()

        for email in emails:
            local, domain = email.split('@')
            local = local.split('+')[0]
            local = local.replace('.', '')
            unique.add(local + '@' + domain)

        return len(unique)`,
        companies: ['Google', 'Facebook', 'Amazon', 'Microsoft', 'Uber']
},
{
  id: 'str-67',
  title: 'License Key Formatting',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/license-key-formatting/',
  description: 'Format a license key string into groups of k characters separated by dashes.',
  language: 'python',
  solution: `class Solution:
    def licenseKeyFormatting(self, s: str, k: int) -> str:
        s = s.replace('-', '').upper()
        first = len(s) % k
        parts = []

        if first:
            parts.append(s[:first])

        for i in range(first, len(s), k):
            parts.append(s[i:i+k])

        return '-'.join(parts)`,
        companies: ['Google', 'Amazon', 'Microsoft', 'Apple', 'Bloomberg']
},
{
  id: 'str-68',
  title: 'Student Attendance Record I',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/student-attendance-record-i/',
  description: 'Determine if a student is eligible for an attendance award based on their record.',
  language: 'python',
  solution: `class Solution:
    def checkRecord(self, s: str) -> bool:
        if s.count('A') > 1:
            return False
        if 'LLL' in s:
            return False
        return True`,
        companies: ['Amazon', 'Google', 'Apple', 'Microsoft', 'Samsung']
},
{
  id: 'str-69',
  title: 'Expressive Words',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/expressive-words/',
  description: 'Count how many words can be stretched to match a given string by extending groups of characters.',
  language: 'python',
  solution: `class Solution:
    def expressiveWords(self, s: str, words: List[str]) -> int:
        def isStretchy(s, w):
            i, j = 0, 0
            while i < len(s) and j < len(w):
                if s[i] != w[j]:
                    return False
                cnt_s = 1
                cnt_w = 1
                while i + cnt_s < len(s) and s[i + cnt_s] == s[i]:
                    cnt_s += 1
                while j + cnt_w < len(w) and w[j + cnt_w] == w[j]:
                    cnt_w += 1
                if cnt_s < cnt_w or (cnt_s < 3 and cnt_s != cnt_w):
                    return False
                i += cnt_s
                j += cnt_w
            return i == len(s) and j == len(w)

        return sum(isStretchy(s, w) for w in words)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Uber', 'Airbnb']
},
{
  id: 'str-70',
  title: 'Reorder Data in Log Files',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/reorder-data-in-log-files/',
  description: 'Reorder log files so letter logs come before digit logs, with letter logs sorted lexicographically.',
  language: 'python',
  solution: `class Solution:
    def reorderLogFiles(self, logs: List[str]) -> List[str]:
        letter_logs = []
        digit_logs = []

        for log in logs:
            identifier, rest = log.split(' ', 1)
            if rest[0].isdigit():
                digit_logs.append(log)
            else:
                letter_logs.append((rest, identifier, log))

        letter_logs.sort(key=lambda x: (x[0], x[1]))

        return [log for _, _, log in letter_logs] + digit_logs`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'LinkedIn']
},
{
  id: 'str-71',
  title: 'Most Common Word',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/most-common-word/',
  description: 'Find the most frequent word in a paragraph that is not in the banned list.',
  language: 'python',
  solution: `class Solution:
    def mostCommonWord(self, paragraph: str, banned: List[str]) -> str:
        from collections import Counter
        import re

        banned_set = set(banned)
        words = re.findall(r'[a-z]+', paragraph.lower())
        count = Counter(w for w in words if w not in banned_set)

        return count.most_common(1)[0][0]`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
},
{
  id: 'str-72',
  title: 'Custom Sort String',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/custom-sort-string/',
  description: 'Sort a string based on the order of characters defined in a custom order string.',
  language: 'python',
  solution: `class Solution:
    def customSortString(self, order: str, s: str) -> str:
        from collections import Counter
        count = Counter(s)
        res = []

        for ch in order:
            if ch in count:
                res.append(ch * count[ch])
                del count[ch]

        for ch, freq in count.items():
            res.append(ch * freq)

        return ''.join(res)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Uber', 'Snapchat']
},
{
  id: 'str-73',
  title: 'Buddy Strings',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/buddy-strings/',
  description: 'Determine if two strings can be made equal by swapping exactly one pair of characters.',
  language: 'python',
  solution: `class Solution:
    def buddyStrings(self, s: str, goal: str) -> bool:
        if len(s) != len(goal):
            return False

        if s == goal:
            return len(set(s)) < len(s)

        diffs = [(a, b) for a, b in zip(s, goal) if a != b]

        return (len(diffs) == 2 and
                diffs[0][0] == diffs[1][1] and
                diffs[0][1] == diffs[1][0])`,
                companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Twitter']
},
{
  id: 'str-74',
  title: 'Longest Substring with At Most K Distinct Characters',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/',
  description: 'Find the length of the longest substring with at most k distinct characters.',
  language: 'python',
  solution: `class Solution:
    def lengthOfLongestSubstringKDistinct(self, s: str, k: int) -> int:
        from collections import defaultdict
        count = defaultdict(int)
        left = 0
        res = 0

        for right in range(len(s)):
            count[s[right]] += 1

            while len(count) > k:
                count[s[left]] -= 1
                if count[s[left]] == 0:
                    del count[s[left]]
                left += 1

            res = max(res, right - left + 1)

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
},
{
  id: 'str-75',
  title: 'Break a Palindrome',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/break-a-palindrome/',
  description: 'Replace one character in a palindrome string to make it lexicographically smallest non-palindrome.',
  language: 'python',
  solution: `class Solution:
    def breakPalindrome(self, palindrome: str) -> str:
        n = len(palindrome)
        if n == 1:
            return ""

        s = list(palindrome)

        for i in range(n // 2):
            if s[i] != 'a':
                s[i] = 'a'
                return ''.join(s)

        s[-1] = 'b'
        return ''.join(s)`,
        companies: ['Google', 'Amazon', 'Adobe', 'Bloomberg', 'Apple']
},
{
  id: 'str-76',
  title: 'Number of Good Substrings',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-good-substrings/',
  description: 'Count the number of substrings of length 3 that contain only distinct characters.',
  language: 'python',
  solution: `class Solution:
    def countGoodSubstrings(self, s: str) -> int:
        count = 0
        for i in range(len(s) - 2):
            if s[i] != s[i+1] and s[i+1] != s[i+2] and s[i] != s[i+2]:
                count += 1
        return count`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Microsoft']
},
{
  id: 'str-77',
  title: 'Maximum Repeating Substring',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-repeating-substring/',
  description: 'Find the maximum number of times a word can be concatenated to form a substring of a sequence.',
  language: 'python',
  solution: `class Solution:
    def maxRepeating(self, sequence: str, word: str) -> int:
        count = 0
        repeated = word

        while repeated in sequence:
            count += 1
            repeated += word

        return count`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Bloomberg']
},
{
  id: 'str-78',
  title: 'Truncate Sentence',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/truncate-sentence/',
  description: 'Return a sentence with only the first k words.',
  language: 'python',
  solution: `class Solution:
    def truncateSentence(self, s: str, k: int) -> str:
        return ' '.join(s.split()[:k])`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Uber']
},
{
  id: 'str-79',
  title: 'Check if the Sentence Is Pangram',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/check-if-the-sentence-is-pangram/',
  description: 'Determine if a sentence is a pangram containing every letter of the alphabet at least once.',
  language: 'python',
  solution: `class Solution:
    def checkIfPangram(self, sentence: str) -> bool:
        return len(set(sentence)) >= 26`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
},
{
  id: 'str-80',
  title: 'Sorting the Sentence',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/sorting-the-sentence/',
  description: 'Reconstruct the original sentence from shuffled words that have their position appended.',
  language: 'python',
  solution: `class Solution:
    def sortSentence(self, s: str) -> str:
        words = s.split()
        sorted_words = [''] * len(words)

        for word in words:
            sorted_words[int(word[-1]) - 1] = word[:-1]

        return ' '.join(sorted_words)`,
        companies: ['Amazon', 'Google', 'Apple', 'Microsoft', 'Samsung']
},
{
  id: 'str-81',
  title: 'Count Words With a Given Prefix',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/count-words-with-a-given-prefix/',
  description: 'Count the number of words in an array that contain a given prefix.',
  language: 'python',
  solution: `class Solution:
    def prefixCount(self, words: List[str], pref: str) -> int:
        return sum(1 for word in words if word.startswith(pref))`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Adobe']
},
{
  id: 'str-82',
  title: 'Longest Palindrome by Concatenating Two Letter Words',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/',
  description: 'Find the longest palindrome that can be formed by concatenating two letter words from an array.',
  language: 'python',
  solution: `class Solution:
    def longestPalindrome(self, words: List[str]) -> int:
        from collections import Counter
        count = Counter(words)
        res = 0
        center = False

        for word, freq in count.items():
            rev = word[::-1]
            if word == rev:
                res += (freq // 2) * 4
                if freq % 2 == 1:
                    center = True
            elif rev in count and word < rev:
                res += min(freq, count[rev]) * 4

        if center:
            res += 2

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
},
{
  id: 'str-83',
  title: 'Find the Difference',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/find-the-difference/',
  description: 'Find the letter that was added to string t which is a shuffled version of string s.',
  language: 'python',
  solution: `class Solution:
    def findTheDifference(self, s: str, t: str) -> str:
        res = 0
        for ch in s + t:
            res ^= ord(ch)
        return chr(res)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Microsoft']
},
{
  id: 'str-84',
  title: 'Minimum Number of Steps to Make Two Strings Anagram',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/',
  description: 'Find the minimum number of character replacements to make two strings anagrams of each other.',
  language: 'python',
  solution: `class Solution:
    def minSteps(self, s: str, t: str) -> int:
        from collections import Counter
        count_s = Counter(s)
        count_t = Counter(t)
        res = 0

        for ch in count_s:
            if count_s[ch] > count_t[ch]:
                res += count_s[ch] - count_t[ch]

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
},
{
  id: 'str-85',
  title: 'Largest Odd Number in String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/largest-odd-number-in-string/',
  description: 'Find the largest odd number that is a non-empty substring of a numeric string.',
  language: 'python',
  solution: `class Solution:
    def largestOddNumber(self, num: str) -> str:
        for i in range(len(num) - 1, -1, -1):
            if int(num[i]) % 2 != 0:
                return num[:i + 1]
        return ""`,
        companies: ['Amazon', 'Google', 'Apple', 'Bloomberg', 'Uber']
},
{
  id: 'str-86',
  title: 'Maximum Number of Occurrences of a Substring',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-occurrences-of-a-substring/',
  description: 'Find the maximum number of occurrences of any substring with at most maxLetters distinct characters and length between minSize and maxSize.',
  language: 'python',
  solution: `class Solution:
    def maxFreq(self, s: str, maxLetters: int, minSize: int, maxSize: int) -> int:
        from collections import Counter
        count = Counter()

        for i in range(len(s) - minSize + 1):
            sub = s[i:i + minSize]
            if len(set(sub)) <= maxLetters:
                count[sub] += 1

        return max(count.values(), default=0)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Airbnb']
},
{
  id: 'str-87',
  title: 'Sum of Unique Elements',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/sum-of-unique-elements/',
  description: 'Find the sum of all unique elements in an array that appear exactly once.',
  language: 'python',
  solution: `class Solution:
    def sumOfUnique(self, nums: List[int]) -> int:
        from collections import Counter
        count = Counter(nums)
        return sum(num for num, freq in count.items() if freq == 1)`,
        companies: ['Amazon', 'Google', 'Apple', 'Facebook', 'Samsung']
},
{
  id: 'str-88',
  title: 'Percentage of Letter in String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/percentage-of-letter-in-string/',
  description: 'Find the percentage of characters in a string that are equal to a given letter.',
  language: 'python',
  solution: `class Solution:
    def percentageLetter(self, s: str, letter: str) -> int:
        return (s.count(letter) * 100) // len(s)`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Adobe']
},
{
  id: 'str-89',
  title: 'Number of Strings That Appear as Substrings in Word',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-strings-that-appear-as-substrings-in-word/',
  description: 'Count how many strings in an array appear as substrings in a given word.',
  language: 'python',
  solution: `class Solution:
    def numOfStrings(self, patterns: List[str], word: str) -> int:
        return sum(1 for p in patterns if p in word)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
},
{
  id: 'str-90',
  title: 'Find Common Characters',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/find-common-characters/',
  description: 'Find all characters that appear in every string in the array including duplicates.',
  language: 'python',
  solution: `class Solution:
    def commonChars(self, words: List[str]) -> List[str]:
        from collections import Counter
        common = Counter(words[0])

        for word in words[1:]:
            common &= Counter(word)

        res = []
        for ch, freq in common.items():
            res.extend([ch] * freq)

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Bloomberg']
},
{
  id: 'str-91',
  title: 'Rings and Rods',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/rings-and-rods/',
  description: 'Count the number of rods that have all three colors of rings on them.',
  language: 'python',
  solution: `class Solution:
    def countPoints(self, rings: str) -> int:
        rods = defaultdict(set)

        for i in range(0, len(rings), 2):
            color = rings[i]
            rod = rings[i+1]
            rods[rod].add(color)

        return sum(1 for rod in rods if len(rods[rod]) == 3)`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Twitter']
},
{
  id: 'str-92',
  title: 'Longest Nice Substring',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/longest-nice-substring/',
  description: 'Find the longest substring where every letter appears in both uppercase and lowercase.',
  language: 'python',
  solution: `class Solution:
    def longestNiceSubstring(self, s: str) -> str:
        if len(s) < 2:
            return ""

        for i, ch in enumerate(s):
            if ch.lower() not in s or ch.upper() not in s:
                left = self.longestNiceSubstring(s[:i])
                right = self.longestNiceSubstring(s[i+1:])
                return left if len(left) >= len(right) else right

        return s`,
        companies: ['Google', 'Amazon', 'Facebook', 'Adobe', 'Airbnb']
},
{
  id: 'str-93',
  title: 'Check Whether Two Strings are Almost Equivalent',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/check-whether-two-strings-are-almost-equivalent/',
  description: 'Check if two strings are almost equivalent where each character differs by at most 3.',
  language: 'python',
  solution: `class Solution:
    def checkAlmostEquivalent(self, word1: str, word2: str) -> bool:
        from collections import Counter
        count1 = Counter(word1)
        count2 = Counter(word2)
        all_chars = set(word1 + word2)

        for ch in all_chars:
            if abs(count1[ch] - count2[ch]) > 3:
                return False

        return True`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
},
{
  id: 'str-94',
  title: 'Count Number of Texts',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/count-number-of-texts/',
  description: 'Count the total number of possible text messages from a pressed keys string.',
  language: 'python',
  solution: `class Solution:
    def countTexts(self, pressedKeys: str) -> int:
        MOD = 10**9 + 7
        n = len(pressedKeys)
        dp = [0] * (n + 1)
        dp[0] = 1

        for i in range(1, n + 1):
            dp[i] = dp[i-1]
            if i >= 2 and pressedKeys[i-1] == pressedKeys[i-2]:
                dp[i] = (dp[i] + dp[i-2]) % MOD
            if i >= 3 and pressedKeys[i-1] == pressedKeys[i-2] == pressedKeys[i-3]:
                dp[i] = (dp[i] + dp[i-3]) % MOD
            if i >= 4 and pressedKeys[i-1] in '79' and pressedKeys[i-1] == pressedKeys[i-2] == pressedKeys[i-3] == pressedKeys[i-4]:
                dp[i] = (dp[i] + dp[i-4]) % MOD

        return dp[n]`,
        companies: ['Google', 'Amazon', 'Microsoft', 'Bloomberg', 'Uber']
},
{
  id: 'str-95',
  title: 'Minimum Time to Type Word Using Special Typewriter',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-time-to-type-word-using-special-typewriter/',
  description: 'Find the minimum time to type a word using a circular typewriter starting at letter a.',
  language: 'python',
  solution: `class Solution:
    def minTimeToType(self, word: str) -> int:
        res = 0
        curr = 'a'

        for ch in word:
            diff = abs(ord(ch) - ord(curr))
            res += min(diff, 26 - diff) + 1
            curr = ch

        return res`,
        companies: ['Amazon', 'Google', 'Apple', 'Facebook', 'Adobe']
},
{
  id: 'str-96',
  title: 'Longest Substring Of All Vowels in Order',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-substring-of-all-vowels-in-order/',
  description: 'Find the longest beautiful substring where vowels appear in alphabetical order and each vowel appears at least once.',
  language: 'python',
  solution: `class Solution:
    def longestBeautifulSubstring(self, word: str) -> int:
        res = 0
        length = 1
        unique = 1

        for i in range(1, len(word)):
            if word[i] >= word[i-1]:
                length += 1
                if word[i] > word[i-1]:
                    unique += 1
            else:
                length = 1
                unique = 1

            if unique == 5:
                res = max(res, length)

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
},
{
  id: 'str-97',
  title: 'Minimum Deletions to Make Character Frequencies Unique',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/',
  description: 'Find the minimum number of character deletions to make all character frequencies unique.',
  language: 'python',
  solution: `class Solution:
    def minDeletions(self, s: str) -> int:
        from collections import Counter
        freq = sorted(Counter(s).values(), reverse=True)
        res = 0
        seen = set()

        for f in freq:
            while f > 0 and f in seen:
                f -= 1
                res += 1
            seen.add(f)

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Uber', 'Bloomberg']
},
{
  id: 'str-98',
  title: 'Minimum Changes To Make Alternating Binary String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-changes-to-make-alternating-binary-string/',
  description: 'Find the minimum number of changes to make a binary string alternating.',
  language: 'python',
  solution: `class Solution:
    def minOperations(self, s: str) -> int:
        count = 0
        for i in range(len(s)):
            if s[i] != str(i % 2):
                count += 1
        return min(count, len(s) - count)`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Samsung']
},
{
  id: 'str-99',
  title: 'Removing Stars From a String',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/removing-stars-from-a-string/',
  description: 'Remove stars and their closest non-star character to the left until no stars remain.',
  language: 'python',
  solution: `class Solution:
    def removeStars(self, s: str) -> str:
        stack = []
        for ch in s:
            if ch == '*':
                if stack:
                    stack.pop()
            else:
                stack.append(ch)
        return ''.join(stack)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
},
{
  id: 'str-100',
  title: 'Count Vowel Substrings of a String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/count-vowel-substrings-of-a-string/',
  description: 'Count the number of substrings that contain only vowels and have all five vowels present.',
  language: 'python',
  solution: `class Solution:
    def countVowelSubstrings(self, word: str) -> int:
        vowels = set('aeiou')
        res = 0

        for i in range(len(word)):
            seen = set()
            for j in range(i, len(word)):
                if word[j] not in vowels:
                    break
                seen.add(word[j])
                if len(seen) == 5:
                    res += 1

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Uber']
},
{
  id: 'str-101',
  title: 'Optimal Partition of String',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/optimal-partition-of-string/',
  description: 'Find the minimum number of substrings the string can be partitioned into such that each substring has all unique characters.',
  language: 'python',
  solution: `class Solution:
    def partitionString(self, s: str) -> int:
        seen = set()
        res = 1

        for ch in s:
            if ch in seen:
                res += 1
                seen = set()
            seen.add(ch)

        return res`,
        companies: ['Google', 'Amazon', 'Microsoft', 'Adobe', 'Twitter']
},
{
  id: 'str-102',
  title: 'Capitalize the Title',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/capitalize-the-title/',
  description: 'Capitalize words with length greater than 2 and lowercase words with length at most 2.',
  language: 'python',
  solution: `class Solution:
    def capitalizeTitle(self, title: str) -> str:
        res = []
        for word in title.split():
            if len(word) <= 2:
                res.append(word.lower())
            else:
                res.append(word.capitalize())
        return ' '.join(res)`,
        companies: ['Amazon', 'Google', 'Apple', 'Facebook', 'Samsung']
},
{
  id: 'str-103',
  title: 'Number of Valid Subarrays',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-valid-subarrays/',
  description: 'Count the number of non-empty subarrays where the leftmost element is not larger than any other element.',
  language: 'python',
  solution: `class Solution:
    def validSubarrays(self, nums: List[int]) -> int:
        stack = []
        res = 0

        for num in nums:
            while stack and stack[-1] > num:
                stack.pop()
            stack.append(num)
            res += len(stack)

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
},
{
  id: 'str-104',
  title: 'Longest Common Suffix Queries',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-common-suffix-queries/',
  description: 'Find the index of the shortest word from wordsContainer that has the longest common suffix with each word in wordsQuery.',
  language: 'python',
  solution: `class Solution:
    def stringIndices(self, wordsContainer: List[str], wordsQuery: List[str]) -> List[int]:
        trie = {}
        
        for i, word in enumerate(wordsContainer):
            node = trie
            for ch in reversed(word):
                if ch not in node:
                    node[ch] = {}
                node = node[ch]
                if 'idx' not in node or len(word) < len(wordsContainer[node['idx']]):
                    node['idx'] = i
            if 'idx' not in node or len(word) < len(wordsContainer[node['idx']]):
                node['idx'] = i

        res = []
        for word in wordsQuery:
            node = trie
            for ch in reversed(word):
                if ch not in node:
                    break
                node = node[ch]
            res.append(node.get('idx', 0))

        return res`,
        companies: ['Google', 'Amazon', 'Microsoft', 'Facebook', 'Uber']
},
{
  id: 'str-105',
  title: 'Minimum Number of Moves to Seat Everyone',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-moves-to-seat-everyone/',
  description: 'Find the minimum number of moves to seat everyone where a move shifts a person or seat by one.',
  language: 'python',
  solution: `class Solution:
    def minMovesToSeat(self, seats: List[int], students: List[int]) -> int:
        seats.sort()
        students.sort()
        return sum(abs(a - b) for a, b in zip(seats, students))`,
        companies: ['Amazon', 'Google', 'Apple', 'Microsoft', 'Bloomberg']
},
{
  id: 'str-106',
  title: 'Longest Continuous Increasing Subsequence',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/longest-continuous-increasing-subsequence/',
  description: 'Find the length of the longest continuous strictly increasing subsequence in an array.',
  language: 'python',
  solution: `class Solution:
    def findLengthOfLCIS(self, nums: List[int]) -> int:
        if not nums:
            return 0

        res = 1
        length = 1

        for i in range(1, len(nums)):
            if nums[i] > nums[i-1]:
                length += 1
                res = max(res, length)
            else:
                length = 1

        return res`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
},
{
  id: 'str-107',
  title: 'Find the Index of the First Occurrence in a String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/',
  description: 'Find the index of the first occurrence of needle in haystack using KMP algorithm.',
  language: 'python',
  solution: `class Solution:
    def strStr(self, haystack: str, needle: str) -> int:
        n, m = len(haystack), len(needle)
        if m == 0:
            return 0

        lps = [0] * m
        j = 0
        for i in range(1, m):
            while j > 0 and needle[i] != needle[j]:
                j = lps[j-1]
            if needle[i] == needle[j]:
                j += 1
            lps[i] = j

        j = 0
        for i in range(n):
            while j > 0 and haystack[i] != needle[j]:
                j = lps[j-1]
            if haystack[i] == needle[j]:
                j += 1
            if j == m:
                return i - m + 1

        return -1`,
        companies: ['Facebook', 'Amazon', 'Microsoft', 'Google', 'Apple']
},
{
  id: 'str-108',
  title: 'Maximum Score After Splitting a String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-score-after-splitting-a-string/',
  description: 'Find the maximum score after splitting a binary string into two non-empty substrings where score is count of 0s in left and 1s in right.',
  language: 'python',
  solution: `class Solution:
    def maxScore(self, s: str) -> int:
        res = 0

        for i in range(1, len(s)):
            left = s[:i].count('0')
            right = s[i:].count('1')
            res = max(res, left + right)

        return res`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Twitter']
},
{
  id: 'str-109',
  title: 'Count the Number of Consistent Strings',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/count-the-number-of-consistent-strings/',
  description: 'Count the number of consistent strings where every character appears in the allowed string.',
  language: 'python',
  solution: `class Solution:
    def countConsistentStrings(self, allowed: str, words: List[str]) -> int:
        allowed_set = set(allowed)
        return sum(1 for word in words if all(ch in allowed_set for ch in word))`,
        companies: ['Amazon', 'Google', 'Apple', 'Microsoft', 'Samsung']
},
{
  id: 'str-110',
  title: 'Determine if String Halves Are Alike',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/determine-if-string-halves-are-alike/',
  description: 'Check if the two halves of a string have the same number of vowels.',
  language: 'python',
  solution: `class Solution:
    def halvesAreAlike(self, s: str) -> bool:
        vowels = set('aeiouAEIOU')
        mid = len(s) // 2
        return sum(c in vowels for c in s[:mid]) == sum(c in vowels for c in s[mid:])`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Uber']
},
{
  id: 'str-111',
  title: 'Minimum Number of Characters to Delete to Make Fancy String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/delete-characters-to-make-fancy-string/',
  description: 'Remove minimum characters so that no three consecutive characters are the same.',
  language: 'python',
  solution: `class Solution:
    def makeFancyString(self, s: str) -> str:
        res = []

        for ch in s:
            if len(res) >= 2 and res[-1] == ch and res[-2] == ch:
                continue
            res.append(ch)

        return ''.join(res)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
},
{
  id: 'str-112',
  title: 'Number of Different Integers in a String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-different-integers-in-a-string/',
  description: 'Count the number of different integers embedded in a string after removing leading zeros.',
  language: 'python',
  solution: `class Solution:
    def numDifferentIntegers(self, word: str) -> int:
        import re
        nums = re.findall(r'\\d+', word)
        return len(set(int(n) for n in nums))`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Bloomberg']
},
{
  id: 'str-113',
  title: 'Merge Strings Alternately',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/merge-strings-alternately/',
  description: 'Merge two strings alternately character by character, appending remaining characters at the end.',
  language: 'python',
  solution: `class Solution:
    def mergeAlternately(self, word1: str, word2: str) -> str:
        res = []
        i, j = 0, 0

        while i < len(word1) and j < len(word2):
            res.append(word1[i])
            res.append(word2[j])
            i += 1
            j += 1

        res.append(word1[i:])
        res.append(word2[j:])

        return ''.join(res)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
},
{
  id: 'str-114',
  title: 'Greatest Common Divisor of Strings',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/greatest-common-divisor-of-strings/',
  description: 'Find the largest string that divides both strings evenly.',
  language: 'python',
  solution: `class Solution:
    def gcdOfStrings(self, str1: str, str2: str) -> str:
        from math import gcd
        if str1 + str2 != str2 + str1:
            return ""
        return str1[:gcd(len(str1), len(str2))]`,
        companies: ['Google', 'Amazon', 'Apple', 'Facebook', 'Twitter']
},
{
  id: 'str-115',
  title: 'Reverse Prefix of Word',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/reverse-prefix-of-word/',
  description: 'Reverse the segment of a word from index 0 up to and including the first occurrence of a given character.',
  language: 'python',
  solution: `class Solution:
    def reversePrefix(self, word: str, ch: str) -> str:
        idx = word.find(ch)
        if idx == -1:
            return word
        return word[:idx+1][::-1] + word[idx+1:]`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Samsung']
},
{
  id: 'str-116',
  title: 'Find Longest Special Substring That Occurs Thrice',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-i/',
  description: 'Find the longest special substring that occurs at least three times where a special substring contains only one distinct character.',
  language: 'python',
  solution: `class Solution:
    def maximumLength(self, s: str) -> int:
        from collections import Counter
        count = Counter()
        n = len(s)

        for i in range(n):
            ch = s[i]
            for j in range(i, n):
                if s[j] != ch:
                    break
                count[(ch, j - i + 1)] += 1

        res = -1
        for (ch, length), freq in count.items():
            if freq >= 3:
                res = max(res, length)

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
},
{
  id: 'str-117',
  title: 'Longest Even Odd Subarray With Threshold',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/longest-even-odd-subarray-with-threshold/',
  description: 'Find the length of the longest subarray where elements alternate between even and odd and are all within a threshold.',
  language: 'python',
  solution: `class Solution:
    def longestAlternatingSubarray(self, nums: List[int], threshold: int) -> int:
        res = 0
        i = 0

        while i < len(nums):
            if nums[i] % 2 == 0 and nums[i] <= threshold:
                j = i
                while j < len(nums) and nums[j] <= threshold and nums[j] % 2 == j % 2 - i % 2 + (i % 2):
                    j += 1
                    if nums[j-1] % 2 != (j - i - 1) % 2:
                        break
                length = 1
                k = i
                while k + 1 < len(nums) and nums[k+1] <= threshold and nums[k] % 2 != nums[k+1] % 2:
                    k += 1
                    length += 1
                res = max(res, length)
                i = k + 1
            else:
                i += 1

        return res`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Uber']
},
{
  id: 'str-118',
  title: 'Find the Longest Balanced Substring of a Binary String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/find-the-longest-balanced-substring-of-a-binary-string/',
  description: 'Find the longest balanced substring containing equal number of 0s followed by equal number of 1s.',
  language: 'python',
  solution: `class Solution:
    def findTheLongestBalancedSubstring(self, s: str) -> int:
        res = 0
        n = len(s)

        for i in range(n):
            if s[i] == '0':
                zeros = 0
                ones = 0
                j = i
                while j < n and s[j] == '0':
                    zeros += 1
                    j += 1
                while j < n and s[j] == '1':
                    ones += 1
                    j += 1
                res = max(res, min(zeros, ones) * 2)

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Adobe']
},
{
  id: 'str-119',
  title: 'Minimum Number of Operations to Make Array Continuous',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-operations-to-make-array-continuous/',
  description: 'Find the minimum number of operations to make an array continuous where all elements are unique and max-min equals n-1.',
  language: 'python',
  solution: `class Solution:
    def minOperations(self, nums: List[int]) -> int:
        n = len(nums)
        nums = sorted(set(nums))
        m = len(nums)
        res = 0
        j = 0

        for i in range(m):
            while j < m and nums[j] < nums[i] + n:
                j += 1
            res = max(res, j - i)

        return n - res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
},
{
  id: 'str-120',
  title: 'Minimum Window Subsequence',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-window-subsequence/',
  description: 'Find the minimum window substring of s where t is a subsequence of that window.',
  language: 'python',
  solution: `class Solution:
    def minWindow(self, s: str, t: str) -> str:
        res = ""
        i = 0

        while i < len(s):
            j = 0
            while i < len(s):
                if s[i] == t[j]:
                    j += 1
                if j == len(t):
                    break
                i += 1

            if j < len(t):
                break

            end = i
            j = len(t) - 1
            while j >= 0:
                if s[i] == t[j]:
                    j -= 1
                i -= 1

            i += 1
            window = s[i:end+1]
            if not res or len(window) < len(res):
                res = window
            i += 1

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
},
{
  id: 'str-121',
  title: 'Lexicographically Smallest String After Applying Operations',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/lexicographically-smallest-string-after-applying-operations/',
  description: 'Find the lexicographically smallest string after applying add and rotate operations any number of times.',
  language: 'python',
  solution: `class Solution:
    def findLexSmallestString(self, s: str, a: int, b: int) -> str:
        visited = set()
        queue = [s]
        res = s

        while queue:
            curr = queue.pop()
            if curr in visited:
                continue
            visited.add(curr)
            res = min(res, curr)

            # Apply add operation to odd indices
            added = list(curr)
            for i in range(1, len(curr), 2):
                added[i] = str((int(added[i]) + a) % 10)
            queue.append(''.join(added))

            # Apply rotate operation
            rotated = curr[-b:] + curr[:-b]
            queue.append(rotated)

        return res`,
        companies: ['Google', 'Amazon', 'Microsoft', 'Apple', 'Twitter']
},
{
  id: 'str-122',
  title: 'Sum of Scores of Built Strings',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/sum-of-scores-of-built-strings/',
  description: 'Find the sum of Z-scores of all suffixes of a string using the Z-algorithm.',
  language: 'python',
  solution: `class Solution:
    def sumScores(self, s: str) -> int:
        n = len(s)
        z = [0] * n
        z[0] = n
        l, r = 0, 0

        for i in range(1, n):
            if i < r:
                z[i] = min(r - i, z[i - l])
            while i + z[i] < n and s[z[i]] == s[i + z[i]]:
                z[i] += 1
            if i + z[i] > r:
                l, r = i, i + z[i]

        return sum(z)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
},
{
  id: 'str-123',
  title: 'Shortest Palindrome',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/shortest-palindrome/',
  description: 'Find the shortest palindrome by adding characters in front of a given string.',
  language: 'python',
  solution: `class Solution:
    def shortestPalindrome(self, s: str) -> str:
        rev = s[::-1]
        combined = s + '#' + rev
        n = len(combined)
        kmp = [0] * n
        j = 0

        for i in range(1, n):
            while j > 0 and combined[i] != combined[j]:
                j = kmp[j-1]
            if combined[i] == combined[j]:
                j += 1
            kmp[i] = j

        longest_palindrome_prefix = kmp[-1]
        suffix = s[longest_palindrome_prefix:][::-1]
        return suffix + s`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
},
{
  id: 'str-124',
  title: 'Repeated Substring Pattern',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/repeated-substring-pattern/',
  description: 'Determine if a string can be constructed by repeating a substring of itself.',
  language: 'python',
  solution: `class Solution:
    def repeatedSubstringPattern(self, s: str) -> bool:
        doubled = s + s
        trimmed = doubled[1:-1]
        return s in trimmed`,
        companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Adobe']
},
{
  id: 'str-125',
  title: 'Check if Two Strings Are Equivalent After Swaps',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/',
  description: 'Check if two string arrays are equivalent by comparing their concatenated results.',
  language: 'python',
  solution: `class Solution:
    def arrayStringsAreEqual(self, word1: List[str], word2: List[str]) -> bool:
        return ''.join(word1) == ''.join(word2)`,
        companies: ['Amazon', 'Google', 'Apple', 'Facebook', 'Samsung']
},
{
  id: 'str-126',
  title: 'Count Substrings Starting and Ending with Given Character',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/count-substrings-starting-and-ending-with-given-character/',
  description: 'Count the number of substrings that start and end with a given character.',
  language: 'python',
  solution: `class Solution:
    def countSubstrings(self, s: str, c: str) -> int:
        count = s.count(c)
        return count * (count + 1) // 2`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
},
{
  id: 'str-127',
  title: 'Minimum Length of String After Deleting Similar Ends',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-length-of-string-after-deleting-similar-ends/',
  description: 'Find the minimum length of a string after repeatedly deleting equal characters from both ends.',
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
        companies: ['Amazon', 'Google', 'Facebook', 'Adobe', 'Bloomberg']
},
{
  id: 'str-128',
  title: 'Take K of Each Character From Left and Right',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/take-k-of-each-character-from-left-and-right/',
  description: 'Find the minimum number of minutes to take at least k of each character from left and right ends of a string.',
  language: 'python',
  solution: `class Solution:
    def takeCharacters(self, s: str, k: int) -> int:
        from collections import Counter
        count = Counter(s)

        if any(count[c] < k for c in 'abc'):
            return -1

        res = float('inf')
        window = Counter()
        left = 0

        for right in range(len(s)):
            window[s[right]] += 1
            while any(count[c] - window[c] < k for c in 'abc'):
                window[s[left]] -= 1
                left += 1
            res = min(res, len(s) - (right - left + 1))

        return res`,
        companies: ['Google', 'Amazon', 'Microsoft', 'Facebook', 'Airbnb']
},
{
  id: 'str-129',
  title: 'Minimum Add to Make Parentheses Valid',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/',
  description: 'Find the minimum number of parentheses to add to make a string of parentheses valid.',
  language: 'python',
  solution: `class Solution:
    def minAddToMakeValid(self, s: str) -> int:
        open_count = 0
        close_count = 0

        for ch in s:
            if ch == '(':
                open_count += 1
            elif ch == ')':
                if open_count > 0:
                    open_count -= 1
                else:
                    close_count += 1

        return open_count + close_count`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
},
{
  id: 'str-130',
  title: 'Score of Parentheses',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/score-of-parentheses/',
  description: 'Calculate the score of a balanced parentheses string based on specific scoring rules.',
  language: 'python',
  solution: `class Solution:
    def scoreOfParentheses(self, s: str) -> int:
        stack = [0]

        for ch in s:
            if ch == '(':
                stack.append(0)
            else:
                v = stack.pop()
                stack[-1] += max(2 * v, 1)

        return stack[0]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'LinkedIn']
},
{
  id: 'str-131',
  title: 'Decode String',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/decode-string/',
  description: 'Decode an encoded string where k[encoded_string] means the encoded_string is repeated k times.',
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

        return curr_str`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
},
{
  id: 'str-132',
  title: 'Number of Atoms',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-atoms/',
  description: 'Parse a chemical formula and return the count of each atom in sorted order.',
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
                mult = int(formula[start:i] or 1)
                top = stack.pop()
                for atom, cnt in top.items():
                    stack[-1][atom] += cnt * mult
            elif formula[i].isupper():
                start = i
                i += 1
                while i < n and formula[i].islower():
                    i += 1
                atom = formula[start:i]
                start = i
                while i < n and formula[i].isdigit():
                    i += 1
                cnt = int(formula[start:i] or 1)
                stack[-1][atom] += cnt

        return ''.join(atom + (str(cnt) if cnt > 1 else '')
                      for atom, cnt in sorted(stack[0].items()))`,
                      companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
},
{
  id: 'str-133',
  title: 'Valid Parenthesis String',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/valid-parenthesis-string/',
  description: 'Check if a parenthesis string is valid where asterisk can be empty, open or close parenthesis.',
  language: 'python',
  solution: `class Solution:
    def checkValidString(self, s: str) -> bool:
        min_open = 0
        max_open = 0

        for ch in s:
            if ch == '(':
                min_open += 1
                max_open += 1
            elif ch == ')':
                min_open -= 1
                max_open -= 1
            else:
                min_open -= 1
                max_open += 1

            if max_open < 0:
                return False
            min_open = max(min_open, 0)

        return min_open == 0`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
},
{
  id: 'str-134',
  title: 'Minimum Score After Removals on a Tree',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/',
  description: 'Find the maximum nesting depth of valid parentheses in a string.',
  language: 'python',
  solution: `class Solution:
    def maxDepth(self, s: str) -> int:
        res = 0
        depth = 0

        for ch in s:
            if ch == '(':
                depth += 1
                res = max(res, depth)
            elif ch == ')':
                depth -= 1

        return res`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Bloomberg']
},
{
  id: 'str-135',
  title: 'Longest Happy Prefix',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/longest-happy-prefix/',
  description: 'Find the longest prefix of a string that is also a suffix using KMP failure function.',
  language: 'python',
  solution: `class Solution:
    def longestPrefix(self, s: str) -> str:
        n = len(s)
        kmp = [0] * n
        j = 0

        for i in range(1, n):
            while j > 0 and s[i] != s[j]:
                j = kmp[j-1]
            if s[i] == s[j]:
                j += 1
            kmp[i] = j

        return s[:kmp[-1]]`,
        companies: ['Google', 'Amazon', 'Microsoft', 'Facebook', 'Adobe']
},
{
  id: 'str-136',
  title: 'Distinct Echo Substrings',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/distinct-echo-substrings/',
  description: 'Count the number of distinct substrings that can be written as a concatenation of two identical strings.',
  language: 'python',
  solution: `class Solution:
    def distinctEchoSubstrings(self, text: str) -> int:
        n = len(text)
        seen = set()

        for length in range(1, n // 2 + 1):
            count = 0
            for i in range(n - length):
                if text[i] == text[i + length]:
                    count += 1
                else:
                    count = 0
                if count == length:
                    seen.add(text[i + 1 - length: i + 1])
                    count -= 1

        return len(seen)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
},
{
  id: 'str-137',
  title: 'Minimum Number of Swaps to Make the String Balanced',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/',
  description: 'Find the minimum number of swaps to make a bracket string balanced.',
  language: 'python',
  solution: `class Solution:
    def minSwaps(self, s: str) -> int:
        unmatched = 0
        max_unmatched = 0

        for ch in s:
            if ch == '[':
                unmatched += 1
            else:
                unmatched -= 1
            max_unmatched = max(max_unmatched, -unmatched)

        return (max_unmatched + 1) // 2`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
},
{
  id: 'str-138',
  title: 'Crawler Log Folder',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/crawler-log-folder/',
  description: 'Find the minimum number of operations to go back to the main folder after a series of folder operations.',
  language: 'python',
  solution: `class Solution:
    def minOperations(self, logs: List[str]) -> int:
        depth = 0

        for log in logs:
            if log == '../':
                depth = max(0, depth - 1)
            elif log == './':
                continue
            else:
                depth += 1

        return depth`,
        companies: ['Amazon', 'Google', 'Apple', 'Microsoft', 'Samsung']
},
{
  id: 'str-139',
  title: 'Simplify Path',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/simplify-path/',
  description: 'Simplify a Unix style absolute path by resolving . and .. and multiple slashes.',
  language: 'python',
  solution: `class Solution:
    def simplifyPath(self, path: str) -> str:
        stack = []

        for part in path.split('/'):
            if part == '..':
                if stack:
                    stack.pop()
            elif part and part != '.':
                stack.append(part)

        return '/' + '/'.join(stack)`
},
{
  id: 'str-140',
  title: 'Thousand Separator',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/thousand-separator/',
  description: 'Add a dot as a thousand separator to an integer and return it as a string.',
  language: 'python',
  solution: `class Solution:
    def thousandSeparator(self, n: int) -> str:
        s = str(n)
        res = []

        for i, ch in enumerate(reversed(s)):
            if i > 0 and i % 3 == 0:
                res.append('.')
            res.append(ch)

        return ''.join(reversed(res))`
},
{
  id: 'str-141',
  title: 'Reformat The String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/reformat-the-string/',
  description: 'Reformat a string so that no two adjacent characters are of the same type by alternating digits and letters.',
  language: 'python',
  solution: `class Solution:
    def reformat(self, s: str) -> str:
        digits = [c for c in s if c.isdigit()]
        letters = [c for c in s if c.isalpha()]

        if abs(len(digits) - len(letters)) > 1:
            return ""

        if len(digits) < len(letters):
            digits, letters = letters, digits

        res = []
        for i in range(len(letters)):
            res.append(digits[i])
            res.append(letters[i])

        if len(digits) > len(letters):
            res.append(digits[-1])

        return ''.join(res)`
},
{
  id: 'str-142',
  title: 'Splitting a String Into Descending Consecutive Values',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/splitting-a-string-into-descending-consecutive-values/',
  description: 'Check if a string can be split into at least 3 parts with consecutive descending values.',
  language: 'python',
  solution: `class Solution:
    def splitString(self, s: str) -> bool:
        def backtrack(idx, prev, count):
            if idx == len(s):
                return count >= 3
            num = 0
            for i in range(idx, len(s)):
                num = num * 10 + int(s[i])
                if prev == -1 or num == prev - 1:
                    if backtrack(i + 1, num, count + 1):
                        return True
                if prev != -1 and num >= prev:
                    break
            return False

        return backtrack(0, -1, 0)`
},
{
  id: 'str-143',
  title: 'Check if a Parentheses String Can Be Valid',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/check-if-a-parentheses-string-can-be-valid/',
  description: 'Check if a parentheses string can be valid by changing locked positions.',
  language: 'python',
  solution: `class Solution:
    def canBeValid(self, s: str, locked: str) -> bool:
        if len(s) % 2 == 1:
            return False

        open_count = 0
        wild_count = 0

        for i in range(len(s)):
            if locked[i] == '0':
                wild_count += 1
            elif s[i] == '(':
                open_count += 1
            else:
                if open_count > 0:
                    open_count -= 1
                elif wild_count > 0:
                    wild_count -= 1
                else:
                    return False

        balance = 0
        for i in range(len(s) - 1, -1, -1):
            if locked[i] == '0':
                balance -= 1
            elif s[i] == ')':
                balance += 1
            else:
                balance -= 1
            if balance < 0:
                return False

        return True`
},
{
  id: 'str-144',
  title: 'Minimum Cost to Convert String I',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-to-convert-string-i/',
  description: 'Find the minimum cost to convert a source string to a target string using given character conversions.',
  language: 'python',
  solution: `class Solution:
    def minimumCost(self, source: str, target: str, original: List[str], changed: List[str], cost: List[int]) -> int:
        INF = float('inf')
        dist = [[INF] * 26 for _ in range(26)]

        for i in range(26):
            dist[i][i] = 0

        for o, c, w in zip(original, changed, cost):
            u, v = ord(o) - ord('a'), ord(c) - ord('a')
            dist[u][v] = min(dist[u][v], w)

        for k in range(26):
            for i in range(26):
                for j in range(26):
                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])

        res = 0
        for s, t in zip(source, target):
            u, v = ord(s) - ord('a'), ord(t) - ord('a')
            if dist[u][v] == INF:
                return -1
            res += dist[u][v]

        return res`
},
{
  id: 'str-145',
  title: 'Count Palindromic Subsequences',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/count-palindromic-subsequences/',
  description: 'Count the number of distinct palindromic subsequences of length 5 in a given string.',
  language: 'python',
  solution: `class Solution:
    def countPalindromes(self, s: str) -> int:
        MOD = 10**9 + 7
        n = len(s)
        res = 0

        for c1 in '0123456789':
            for c2 in '0123456789':
                pattern = c1 + c2 + '*' + c2 + c1
                pre = [0] * (n + 1)
                pre2 = [0] * (n + 1)
                suf = [0] * (n + 2)
                suf2 = [0] * (n + 2)

                cnt = 0
                for i in range(n):
                    if s[i] == c1:
                        cnt += 1
                    pre[i+1] = pre[i]
                    pre2[i+1] = pre2[i]
                    if s[i] == c2:
                        pre2[i+1] = (pre2[i] + cnt) % MOD
                    else:
                        pre2[i+1] = pre2[i]
                    if s[i] == c1:
                        pre[i+1] = (pre[i] + 1) % MOD

                cnt = 0
                for i in range(n-1, -1, -1):
                    if s[i] == c1:
                        cnt += 1
                    suf[i] = suf[i+1]
                    suf2[i] = suf2[i+1]
                    if s[i] == c2:
                        suf2[i] = (suf2[i+1] + cnt) % MOD
                    if s[i] == c1:
                        suf[i] = (suf[i+1] + 1) % MOD

                for i in range(2, n-2):
                    res = (res + pre2[i] * suf2[i+1]) % MOD

        return res`
},
{
  id: 'str-146',
  title: 'Find Beautiful Indices in the Given Array I',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-i/',
  description: 'Find all beautiful indices where pattern a starts and pattern b starts within distance k.',
  language: 'python',
  solution: `class Solution:
    def beautifulIndices(self, s: str, a: str, b: str, k: int) -> List[int]:
        def kmp(text, pattern):
            n, m = len(text), len(pattern)
            lps = [0] * m
            j = 0
            for i in range(1, m):
                while j > 0 and pattern[i] != pattern[j]:
                    j = lps[j-1]
                if pattern[i] == pattern[j]:
                    j += 1
                lps[i] = j
            matches = []
            j = 0
            for i in range(n):
                while j > 0 and text[i] != pattern[j]:
                    j = lps[j-1]
                if text[i] == pattern[j]:
                    j += 1
                if j == m:
                    matches.append(i - m + 1)
                    j = lps[j-1]
            return matches

        a_indices = kmp(s, a)
        b_indices = kmp(s, b)
        res = []
        j = 0

        for i in a_indices:
            while j < len(b_indices) and b_indices[j] < i - k:
                j += 1
            if j < len(b_indices) and abs(b_indices[j] - i) <= k:
                res.append(i)

        return res`
},
{
  id: 'str-147',
  title: 'Longest Subsequence Repeated k Times',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/longest-subsequence-repeated-k-times/',
  description: 'Find the longest subsequence that when repeated k times is still a subsequence of the given string.',
  language: 'python',
  solution: `class Solution:
    def longestSubsequenceRepeatedK(self, s: str, k: int) -> str:
        from collections import Counter
        from itertools import product

        freq = Counter(s)
        chars = sorted([c for c in freq if freq[c] >= k], reverse=True)

        def isSubseq(sub, s, k):
            count = 0
            i = 0
            for ch in s:
                if ch == sub[i % len(sub)]:
                    i += 1
                if i == len(sub) * k:
                    return True
            return False

        res = ""
        queue = [""]

        while queue:
            curr = queue.pop(0)
            for ch in chars:
                candidate = curr + ch
                if isSubseq(candidate, s, k):
                    if len(candidate) > len(res) or (len(candidate) == len(res) and candidate > res):
                        res = candidate
                    queue.append(candidate)

        return res`
},
{
  id: 'str-148',
  title: 'Append Characters to String to Make Subsequence',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/append-characters-to-string-to-make-subsequence/',
  description: 'Find the minimum number of characters to append to string s so that string t becomes a subsequence of s.',
  language: 'python',
  solution: `class Solution:
    def appendCharacters(self, s: str, t: str) -> int:
        i = 0
        j = 0

        while i < len(s) and j < len(t):
            if s[i] == t[j]:
                j += 1
            i += 1

        return len(t) - j`
},
{
  id: 'str-149',
  title: 'Count Substrings Without Repeating Character',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/count-substrings-without-repeating-character/',
  description: 'Count the number of substrings that contain no duplicate characters using sliding window.',
  language: 'python',
  solution: `class Solution:
    def numberOfSpecialSubstrings(self, s: str) -> int:
        from collections import defaultdict
        count = defaultdict(int)
        left = 0
        res = 0

        for right in range(len(s)):
            count[s[right]] += 1

            while count[s[right]] > 1:
                count[s[left]] -= 1
                left += 1

            res += right - left + 1

        return res`
},
{
  id: 'str-150',
  title: 'Longest Ideal Subsequence',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-ideal-subsequence/',
  description: 'Find the longest ideal subsequence where adjacent characters differ by at most k in alphabet order.',
  language: 'python',
  solution: `class Solution:
    def longestIdealString(self, s: str, k: int) -> int:
        dp = [0] * 26

        for ch in s:
            i = ord(ch) - ord('a')
            best = 0
            for j in range(max(0, i - k), min(25, i + k) + 1):
                best = max(best, dp[j])
            dp[i] = best + 1

        return max(dp)`
},
{
  id: 'str-151',
  title: 'Check if String Is a Prefix of Array',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/',
  description: 'Check if a string is a prefix of an array by concatenating words in order.',
  language: 'python',
  solution: `class Solution:
    def isPrefixString(self, s: str, words: List[str]) -> bool:
        curr = ""
        for word in words:
            curr += word
            if curr == s:
                return True
            if len(curr) >= len(s):
                break
        return False`
},
{
  id: 'str-152',
  title: 'Longest Word With All Prefixes',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-word-with-all-prefixes/',
  description: 'Find the longest word in an array where every prefix of the word is also in the array.',
  language: 'python',
  solution: `class Solution:
    def longestWord(self, words: List[str]) -> str:
        word_set = set(words)
        res = ""

        for word in words:
            if all(word[:i] in word_set for i in range(1, len(word))):
                if len(word) > len(res) or (len(word) == len(res) and word < res):
                    res = word

        return res`
},
{
  id: 'str-153',
  title: 'Number of Ways to Split a String',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-ways-to-split-a-string/',
  description: 'Count the number of ways to split a binary string into three parts with equal number of ones.',
  language: 'python',
  solution: `class Solution:
    def numWays(self, s: str) -> int:
        MOD = 10**9 + 7
        ones = s.count('1')

        if ones % 3 != 0:
            return 0

        if ones == 0:
            n = len(s)
            return (n - 1) * (n - 2) // 2 % MOD

        target = ones // 3
        count = 0
        first_end = second_start = second_end = third_start = 0

        cnt = 0
        for i, ch in enumerate(s):
            if ch == '1':
                cnt += 1
            if cnt == target:
                first_end = i
            if cnt == target + 1:
                second_start = i
                break

        cnt = 0
        for i, ch in enumerate(s):
            if ch == '1':
                cnt += 1
            if cnt == 2 * target:
                second_end = i
            if cnt == 2 * target + 1:
                third_start = i
                break

        return (second_start - first_end) * (third_start - second_end) % MOD`
},
{
  id: 'str-154',
  title: 'Minimum Cuts to Divide a Circle',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-cuts-to-divide-a-circle/',
  description: 'Find the minimum number of cuts needed to divide a circle into n equal slices.',
  language: 'python',
  solution: `class Solution:
    def numberOfCuts(self, n: int) -> int:
        if n == 1:
            return 0
        if n % 2 == 0:
            return n // 2
        return n`
},
{
  id: 'str-155',
  title: 'Parentheses in Expression',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/check-if-there-is-a-valid-parenthesization/',
  description: 'Determine the minimum number of parentheses needed to make an expression valid.',
  language: 'python',
  solution: `class Solution:
    def checkValidString(self, s: str) -> bool:
        lo = hi = 0

        for ch in s:
            if ch == '(':
                lo += 1
                hi += 1
            elif ch == ')':
                lo -= 1
                hi -= 1
            else:
                lo -= 1
                hi += 1

            if hi < 0:
                return False
            lo = max(lo, 0)

        return lo == 0`
},
{
  id: 'str-156',
  title: 'Sum of Beauty of All Substrings',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/sum-of-beauty-of-all-substrings/',
  description: 'Find the sum of beauty of all substrings where beauty is the difference between max and min frequency of characters.',
  language: 'python',
  solution: `class Solution:
    def beautySum(self, s: str) -> int:
        from collections import Counter
        res = 0

        for i in range(len(s)):
            count = Counter()
            for j in range(i, len(s)):
                count[s[j]] += 1
                res += max(count.values()) - min(count.values())

        return res`
},
{
  id: 'str-157',
  title: 'Maximum Product of Word Lengths',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-product-of-word-lengths/',
  description: 'Find the maximum product of lengths of two words that share no common letters.',
  language: 'python',
  solution: `class Solution:
    def maxProduct(self, words: List[str]) -> int:
        masks = []
        for word in words:
            mask = 0
            for ch in word:
                mask |= 1 << (ord(ch) - ord('a'))
            masks.append(mask)

        res = 0
        for i in range(len(words)):
            for j in range(i + 1, len(words)):
                if masks[i] & masks[j] == 0:
                    res = max(res, len(words[i]) * len(words[j]))

        return res`
},
{
  id: 'str-158',
  title: 'Zigzag String Partition',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/string-without-aaa-or-bbb/',
  description: 'Construct a string without three consecutive same characters given counts of a and b.',
  language: 'python',
  solution: `class Solution:
    def strWithout3a3b(self, a: int, b: int) -> str:
        res = []

        while a > 0 or b > 0:
            if a > b:
                res.append('a')
                a -= 1
                if a > 0:
                    res.append('a')
                    a -= 1
                if b > 0:
                    res.append('b')
                    b -= 1
            elif b > a:
                res.append('b')
                b -= 1
                if b > 0:
                    res.append('b')
                    b -= 1
                if a > 0:
                    res.append('a')
                    a -= 1
            else:
                res.append('a')
                a -= 1
                if b > 0:
                    res.append('b')
                    b -= 1

        return ''.join(res)`
},
{
  id: 'str-159',
  title: 'Concatenated Words',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/concatenated-words/',
  description: 'Find all words that can be formed by concatenating at least two shorter words from the same array.',
  language: 'python',
  solution: `class Solution:
    def findAllConcatenatedWordsInADict(self, words: List[str]) -> List[str]:
        word_set = set(words)

        def canForm(word):
            if not word:
                return False
            dp = [False] * (len(word) + 1)
            dp[0] = True
            for i in range(1, len(word) + 1):
                for j in range(i):
                    if dp[j] and word[j:i] in word_set and (j > 0 or i < len(word)):
                        dp[i] = True
                        break
            return dp[len(word)]

        return [word for word in words if canForm(word)]`
},
{
  id: 'str-160',
  title: 'Longest Substring with Equal Number of 0s and 1s',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/contiguous-array/',
  description: 'Find the maximum length subarray with equal number of 0s and 1s using prefix sum and hashmap.',
  language: 'python',
  solution: `class Solution:
    def findMaxLength(self, nums: List[int]) -> int:
        prefix = {0: -1}
        count = 0
        res = 0

        for i, num in enumerate(nums):
            count += 1 if num == 1 else -1

            if count in prefix:
                res = max(res, i - prefix[count])
            else:
                prefix[count] = i

        return res`
},
{
  id: 'str-161',
  title: 'Check if All Characters Have Equal Number of Occurrences',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/check-if-all-characters-have-equal-number-of-occurrences/',
  description: 'Check if all characters in a string appear the same number of times.',
  language: 'python',
  solution: `class Solution:
    def areOccurrencesEqual(self, s: str) -> bool:
        from collections import Counter
        count = Counter(s)
        return len(set(count.values())) == 1`
},
{
  id: 'str-162',
  title: 'Minimum Deletions to Make String Balanced',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-deletions-to-make-string-balanced/',
  description: 'Find the minimum number of deletions to make a string balanced where all as come before all bs.',
  language: 'python',
  solution: `class Solution:
    def minimumDeletions(self, s: str) -> int:
        b_count = 0
        res = 0

        for ch in s:
            if ch == 'b':
                b_count += 1
            else:
                res = min(res + 1, b_count)

        return res`
},
{
  id: 'str-163',
  title: 'Minimum Time Difference',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-time-difference/',
  description: 'Find the minimum time difference between any two time points in a list of 24-hour clock times.',
  language: 'python',
  solution: `class Solution:
    def findMinDifference(self, timePoints: List[str]) -> int:
        minutes = []

        for time in timePoints:
            h, m = map(int, time.split(':'))
            minutes.append(h * 60 + m)

        minutes.sort()
        res = float('inf')

        for i in range(1, len(minutes)):
            res = min(res, minutes[i] - minutes[i-1])

        res = min(res, 1440 - minutes[-1] + minutes[0])

        return res`
},
{
  id: 'str-164',
  title: 'Rearrange Characters to Make Target String',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/rearrange-characters-to-make-target-string/',
  description: 'Find the maximum number of copies of target that can be formed using characters from s.',
  language: 'python',
  solution: `class Solution:
    def rearrangeCharacters(self, s: str, target: str) -> int:
        from collections import Counter
        s_count = Counter(s)
        t_count = Counter(target)

        return min(s_count[ch] // t_count[ch] for ch in t_count)`
},
{
  id: 'str-165',
  title: 'Longest Subarray of 1s After Deleting One Element',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/',
  description: 'Find the longest subarray of 1s after deleting exactly one element from a binary array.',
  language: 'python',
  solution: `class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        left = 0
        zeros = 0
        res = 0

        for right in range(len(nums)):
            if nums[right] == 0:
                zeros += 1

            while zeros > 1:
                if nums[left] == 0:
                    zeros -= 1
                left += 1

            res = max(res, right - left)

        return res`
},
{
  id: 'str-166',
  title: 'Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/',
  description: 'Count subarrays of size k whose average is greater than or equal to a given threshold.',
  language: 'python',
  solution: `class Solution:
    def numOfSubarrays(self, arr: List[int], k: int, threshold: int) -> int:
        res = 0
        window_sum = sum(arr[:k])

        if window_sum >= k * threshold:
            res += 1

        for i in range(k, len(arr)):
            window_sum += arr[i] - arr[i - k]
            if window_sum >= k * threshold:
                res += 1

        return res`
},
{
  id: 'str-167',
  title: 'Minimum Consecutive Cards to Pick Up',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/',
  description: 'Find the minimum number of consecutive cards to pick up that contains at least one matching pair.',
  language: 'python',
  solution: `class Solution:
    def minimumCardPickup(self, cards: List[int]) -> int:
        last_seen = {}
        res = float('inf')

        for i, card in enumerate(cards):
            if card in last_seen:
                res = min(res, i - last_seen[card] + 1)
            last_seen[card] = i

        return res if res != float('inf') else -1`
},
{
  id: 'str-168',
  title: 'Maximum Erasure Value',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-erasure-value/',
  description: 'Find the maximum sum of a subarray with all unique elements using sliding window.',
  language: 'python',
  solution: `class Solution:
    def maximumUniqueSubarray(self, nums: List[int]) -> int:
        seen = set()
        left = 0
        curr_sum = 0
        res = 0

        for right in range(len(nums)):
            while nums[right] in seen:
                seen.remove(nums[left])
                curr_sum -= nums[left]
                left += 1
            seen.add(nums[right])
            curr_sum += nums[right]
            res = max(res, curr_sum)

        return res`
},
{
  id: 'str-169',
  title: 'Frequency of the Most Frequent Element',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/frequency-of-the-most-frequent-element/',
  description: 'Find the maximum frequency of any element after performing at most k increment operations.',
  language: 'python',
  solution: `class Solution:
    def maxFrequency(self, nums: List[int], k: int) -> int:
        nums.sort()
        left = 0
        curr_sum = 0
        res = 0

        for right in range(len(nums)):
            curr_sum += nums[right]

            while nums[right] * (right - left + 1) - curr_sum > k:
                curr_sum -= nums[left]
                left += 1

            res = max(res, right - left + 1)

        return res`
},
{
  id: 'str-170',
  title: 'Substrings of Size Three with Distinct Characters',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/',
  description: 'Count the number of substrings of size three with all distinct characters.',
  language: 'python',
  solution: `class Solution:
    def countGoodSubstrings(self, s: str) -> int:
        res = 0
        for i in range(len(s) - 2):
            if len(set(s[i:i+3])) == 3:
                res += 1
        return res`
},
{
  id: 'str-171',
  title: 'Longest Turbulent Subarray',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-turbulent-subarray/',
  description: 'Find the length of the longest turbulent subarray where comparisons strictly alternate.',
  language: 'python',
  solution: `class Solution:
    def maxTurbulenceSize(self, arr: List[int]) -> int:
        left = 0
        res = 1

        for right in range(1, len(arr)):
            if right >= 2:
                if (arr[right-2] < arr[right-1] and arr[right-1] > arr[right]) or \
                   (arr[right-2] > arr[right-1] and arr[right-1] < arr[right]):
                    continue
                elif arr[right-1] == arr[right]:
                    left = right
                else:
                    left = right - 1
            elif arr[right] == arr[right-1]:
                left = right

            res = max(res, right - left + 1)

        return res`
},
{
  id: 'str-172',
  title: 'Minimum Size Subarray Sum',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-size-subarray-sum/',
  description: 'Find the minimum length subarray whose sum is greater than or equal to target.',
  language: 'python',
  solution: `class Solution:
    def minSubArrayLen(self, target: int, nums: List[int]) -> int:
        left = 0
        curr_sum = 0
        res = float('inf')

        for right in range(len(nums)):
            curr_sum += nums[right]

            while curr_sum >= target:
                res = min(res, right - left + 1)
                curr_sum -= nums[left]
                left += 1

        return res if res != float('inf') else 0`
},
{
  id: 'str-173',
  title: 'Maximum Points You Can Obtain from Cards',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/',
  description: 'Find the maximum score by picking exactly k cards from either end of the array.',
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
  id: 'str-174',
  title: 'Number of Equal Count Substrings',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-equal-count-substrings/',
  description: 'Count substrings where every character that appears does so exactly count times.',
  language: 'python',
  solution: `class Solution:
    def equalCountSubstrings(self, s: str, count: int) -> int:
        from collections import Counter
        res = 0

        for unique in range(1, 27):
            k = unique * count
            if k > len(s):
                break
            window = Counter(s[:k])
            if sum(v == count for v in window.values()) == unique:
                res += 1
            for i in range(k, len(s)):
                window[s[i]] += 1
                window[s[i - k]] -= 1
                if window[s[i - k]] == 0:
                    del window[s[i - k]]
                if sum(v == count for v in window.values()) == unique:
                    res += 1

        return res`
},
{
  id: 'str-175',
  title: 'Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/',
  description: 'Find the longest subarray where the absolute difference between max and min is at most limit.',
  language: 'python',
  solution: `class Solution:
    def longestSubarray(self, nums: List[int], limit: int) -> int:
        from collections import deque
        max_dq = deque()
        min_dq = deque()
        left = 0
        res = 0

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

            res = max(res, right - left + 1)

        return res`
},
{
  id: 'str-176',
  title: 'Max Consecutive Ones III',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/max-consecutive-ones-iii/',
  description: 'Find the maximum number of consecutive 1s after flipping at most k zeros.',
  language: 'python',
  solution: `class Solution:
    def longestOnes(self, nums: List[int], k: int) -> int:
        left = 0
        zeros = 0
        res = 0

        for right in range(len(nums)):
            if nums[right] == 0:
                zeros += 1

            while zeros > k:
                if nums[left] == 0:
                    zeros -= 1
                left += 1

            res = max(res, right - left + 1)

        return res`
},
{
  id: 'str-177',
  title: 'Permutation in String',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/permutation-in-string/',
  description: 'Check if any permutation of string s1 is a substring of string s2 using sliding window.',
  language: 'python',
  solution: `class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        from collections import Counter
        if len(s1) > len(s2):
            return False

        s1_count = Counter(s1)
        window = Counter(s2[:len(s1)])

        if s1_count == window:
            return True

        for i in range(len(s1), len(s2)):
            window[s2[i]] += 1
            window[s2[i - len(s1)]] -= 1
            if window[s2[i - len(s1)]] == 0:
                del window[s2[i - len(s1)]]
            if window == s1_count:
                return True

        return False`
},
{
  id: 'str-178',
  title: 'Fruit Into Baskets',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/fruit-into-baskets/',
  description: 'Find the maximum number of fruits you can pick using two baskets where each basket holds one type of fruit.',
  language: 'python',
  solution: `class Solution:
    def totalFruit(self, fruits: List[int]) -> int:
        from collections import defaultdict
        basket = defaultdict(int)
        left = 0
        res = 0

        for right in range(len(fruits)):
            basket[fruits[right]] += 1

            while len(basket) > 2:
                basket[fruits[left]] -= 1
                if basket[fruits[left]] == 0:
                    del basket[fruits[left]]
                left += 1

            res = max(res, right - left + 1)

        return res`
},
{
  id: 'str-179',
  title: 'Subarrays with K Different Integers',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/subarrays-with-k-different-integers/',
  description: 'Count the number of subarrays with exactly k different integers.',
  language: 'python',
  solution: `class Solution:
    def subarraysWithKDistinct(self, nums: List[int], k: int) -> int:
        from collections import defaultdict

        def atMostK(k):
            count = defaultdict(int)
            left = 0
            res = 0
            for right in range(len(nums)):
                count[nums[right]] += 1
                while len(count) > k:
                    count[nums[left]] -= 1
                    if count[nums[left]] == 0:
                        del count[nums[left]]
                    left += 1
                res += right - left + 1
            return res

        return atMostK(k) - atMostK(k - 1)`
},
{
  id: 'str-180',
  title: 'Count Number of Nice Subarrays',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/count-number-of-nice-subarrays/',
  description: 'Count the number of subarrays with exactly k odd numbers.',
  language: 'python',
  solution: `class Solution:
    def numberOfSubarrays(self, nums: List[int], k: int) -> int:
        def atMostK(k):
            left = 0
            res = 0
            odd_count = 0
            for right in range(len(nums)):
                if nums[right] % 2 == 1:
                    odd_count += 1
                while odd_count > k:
                    if nums[left] % 2 == 1:
                        odd_count -= 1
                    left += 1
                res += right - left + 1
            return res

        return atMostK(k) - atMostK(k - 1)`
},
{
  id: 'str-181',
  title: 'Binary Subarrays With Sum',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/binary-subarrays-with-sum/',
  description: 'Count the number of non-empty subarrays with a sum equal to goal.',
  language: 'python',
  solution: `class Solution:
    def numSubarraysWithSum(self, nums: List[int], goal: int) -> int:
        def atMostK(k):
            if k < 0:
                return 0
            left = 0
            curr_sum = 0
            res = 0
            for right in range(len(nums)):
                curr_sum += nums[right]
                while curr_sum > k:
                    curr_sum -= nums[left]
                    left += 1
                res += right - left + 1
            return res

        return atMostK(goal) - atMostK(goal - 1)`
},
{
  id: 'str-182',
  title: 'Number of Substrings Containing All Three Characters',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/',
  description: 'Count the number of substrings containing at least one occurrence of all three characters a, b and c.',
  language: 'python',
  solution: `class Solution:
    def numberOfSubstrings(self, s: str) -> int:
        last = {'a': -1, 'b': -1, 'c': -1}
        res = 0

        for i, ch in enumerate(s):
            last[ch] = i
            res += 1 + min(last.values())

        return res`
},
{
  id: 'str-183',
  title: 'Grumpy Bookstore Owner',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/grumpy-bookstore-owner/',
  description: 'Find the maximum number of satisfied customers using a secret technique for a window of minutes.',
  language: 'python',
  solution: `class Solution:
    def maxSatisfied(self, customers: List[int], grumpy: List[int], minutes: int) -> int:
        base = sum(c for c, g in zip(customers, grumpy) if g == 0)
        extra = sum(customers[:minutes][i] * grumpy[:minutes][i] for i in range(minutes))
        max_extra = extra

        for i in range(minutes, len(customers)):
            extra += customers[i] * grumpy[i]
            extra -= customers[i - minutes] * grumpy[i - minutes]
            max_extra = max(max_extra, extra)

        return base + max_extra`
},
{
  id: 'str-184',
  title: 'Maximum Average Subarray I',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-average-subarray-i/',
  description: 'Find the contiguous subarray of length k with the maximum average value.',
  language: 'python',
  solution: `class Solution:
    def findMaxAverage(self, nums: List[int], k: int) -> float:
        window_sum = sum(nums[:k])
        max_sum = window_sum

        for i in range(k, len(nums)):
            window_sum += nums[i] - nums[i - k]
            max_sum = max(max_sum, window_sum)

        return max_sum / k`
},
{
  id: 'str-185',
  title: 'Maximum Sum of Two Non-Overlapping Subarrays',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/',
  description: 'Find the maximum sum of two non-overlapping subarrays with lengths firstLen and secondLen.',
  language: 'python',
  solution: `class Solution:
    def maxSumTwoNoOverlap(self, nums: List[int], firstLen: int, secondLen: int) -> int:
        def helper(L, M):
            prefix = [0] * (len(nums) + 1)
            for i in range(len(nums)):
                prefix[i+1] = prefix[i] + nums[i]

            res = 0
            max_L = 0

            for i in range(L + M, len(nums) + 1):
                max_L = max(max_L, prefix[i-M] - prefix[i-M-L])
                res = max(res, max_L + prefix[i] - prefix[i-M])

            return res

        return max(helper(firstLen, secondLen), helper(secondLen, firstLen))`
},
{
  id: 'str-186',
  title: 'K Radius Subarray Averages',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/k-radius-subarray-averages/',
  description: 'Find the k-radius averages for each index in an array where average is calculated from k elements on each side.',
  language: 'python',
  solution: `class Solution:
    def getAverages(self, nums: List[int], k: int) -> List[int]:
        n = len(nums)
        res = [-1] * n
        window = 2 * k + 1

        if window > n:
            return res

        curr_sum = sum(nums[:window])
        res[k] = curr_sum // window

        for i in range(window, n):
            curr_sum += nums[i] - nums[i - window]
            res[i - k] = curr_sum // window

        return res`
},
{
  id: 'str-187',
  title: 'Diet Plan Performance',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/diet-plan-performance/',
  description: 'Calculate the diet plan performance score based on sliding window sums compared to lower and upper thresholds.',
  language: 'python',
  solution: `class Solution:
    def dietPlanPerformance(self, calories: List[int], k: int, lower: int, upper: int) -> int:
        window_sum = sum(calories[:k])
        res = 0

        if window_sum < lower:
            res -= 1
        elif window_sum > upper:
            res += 1

        for i in range(k, len(calories)):
            window_sum += calories[i] - calories[i - k]
            if window_sum < lower:
                res -= 1
            elif window_sum > upper:
                res += 1

        return res`
},
{
  id: 'str-188',
  title: 'Maximum Number of Vowels in a Substring of Given Length',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/',
  description: 'Find the maximum number of vowels in any substring of length k using sliding window.',
  language: 'python',
  solution: `class Solution:
    def maxVowels(self, s: str, k: int) -> int:
        vowels = set('aeiou')
        window = sum(1 for c in s[:k] if c in vowels)
        res = window

        for i in range(k, len(s)):
            window += (s[i] in vowels) - (s[i - k] in vowels)
            res = max(res, window)
            if res == k:
                break

        return res`
},
{
  id: 'str-189',
  title: 'Sliding Window Maximum',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/sliding-window-maximum/',
  description: 'Find the maximum value in each sliding window of size k using a monotonic deque.',
  language: 'python',
  solution: `class Solution:
    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:
        from collections import deque
        dq = deque()
        res = []

        for i in range(len(nums)):
            while dq and dq[0] < i - k + 1:
                dq.popleft()

            while dq and nums[dq[-1]] < nums[i]:
                dq.pop()

            dq.append(i)

            if i >= k - 1:
                res.append(nums[dq[0]])

        return res`
},
{
  id: 'str-190',
  title: 'Longest Subarray With Maximum Bitwise AND',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/longest-subarray-with-maximum-bitwise-and/',
  description: 'Find the length of the longest subarray with the maximum possible bitwise AND value.',
  language: 'python',
  solution: `class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        max_val = max(nums)
        res = 0
        curr = 0

        for num in nums:
            if num == max_val:
                curr += 1
                res = max(res, curr)
            else:
                curr = 0

        return res`
}


    ]
};
