"""Usage: python add_companies.py src/data/topics/hash-map.ts"""
import re
import sys

NAMES = {"A": "Amazon", "G": "Google", "M": "Microsoft", "F": "Meta",
         "P": "Apple", "B": "Bloomberg", "D": "Adobe", "U": "Uber"}

DATA = """
Two Sum=AGMFP
LRU Cache=AMFGB
Top K Frequent Elements=AFGU
Valid Parentheses=AMFGB
Best Time to Buy and Sell Stock=AMFGB
Maximum Subarray=AMGP
Climbing Stairs=AGDP
Product of Array Except Self=AFMP
Merge Two Sorted Lists=AMFP
Number of Islands=AGMFB
Binary Search=GMA
Reverse Linked List=AMPF
Longest Substring Without Repeating Characters=AGMBD
3Sum=AFMG
Word Search=AMB
Coin Change=AGMU
Rotate Image=AMP
Lowest Common Ancestor of a Binary Search Tree=AFM
Find Minimum in Rotated Sorted Array=AM
Container With Most Water=AGFB
Subsets=FAB
Linked List Cycle=AMB
Jump Game=AGM
Daily Temperatures=AGF
Longest Common Subsequence=AG
Course Schedule=AMGU
House Robber=AGM
Spiral Matrix=AMPG
Trapping Rain Water=AGMFB
Serialize and Deserialize Binary Tree=AFGMU
Median of Two Sorted Arrays=AGMP
Palindrome Linked List=AFM
Maximum Product Subarray=AGM
Generate Parentheses=AGFU
Decode Ways=FAM
Pacific Atlantic Water Flow=GA
Contains Duplicate=APD
Valid Anagram=ABU
Group Anagrams=AFGU
Longest Consecutive Sequence=GAF
Subarray Sum Equals K=FGA
First Unique Character in a String=ABM
Isomorphic Strings=AG
Ransom Note=AM
Intersection of Two Arrays=FA
Minimum Window Substring=FAGU
Happy Number=GAP
Majority Element=AGD
Single Number=AGP
Contains Duplicate II=AG
Word Pattern=GA
4Sum II=AG
Find All Anagrams in a String=FA
Contiguous Array=FA
Jewels and Stones=AG
Subarray Sums Divisible by K=AG
Find the Difference=GA
Longest Palindrome=AG
Sort Characters By Frequency=AGB
Unique Number of Occurrences=AG
Number of Good Pairs=AGD
Find Common Characters=AG
Design HashMap=AMG
Insert Delete GetRandom O(1)=AFGU
Copy List with Random Pointer=AFMB
Max Number of K-Sum Pairs=AG
Intersection of Two Arrays II=AGF
Find All Numbers Disappeared in an Array=GA
Keyboard Row=GA
Minimum Index Sum of Two Lists=A
Degree of an Array=AG
Most Common Word=A
Uncommon Words from Two Sentences=AG
Find Players With Zero or One Losses=AG
Determine if Two Strings Are Close=AG
Equal Row and Column Pairs=AG
Brick Wall=FA
Repeated DNA Sequences=AG
Top K Frequent Words=ABU
Longest Harmonious Subsequence=AG
Valid Sudoku=AMPU
Roman to Integer=AMPB
Maximum Number of Balloons=AG
Find Lucky Integer in an Array=A
Distribute Candies=A
Check if the Sentence Is Pangram=AG
Destination City=AG
Path Crossing=AG
Continuous Subarray Sum=FA
Longest Repeating Character Replacement=GA
Permutation in String=AMF
Missing Number=AMG
Find the Duplicate Number=AGM
Number of Arithmetic Triplets=A
Count Number of Pairs With Absolute Difference K=A
Sum of Unique Elements=A
Kth Distinct String in an Array=A
Count Common Words With One Occurrence=A
Find the Difference of Two Arrays=AG
Rings and Rods=A
Decode the Message=A
Unique Morse Code Words=GA
Subdomain Visit Count=GA
Encode and Decode TinyURL=AGU
Find and Replace Pattern=GA
Custom Sort String=FA
Rabbits in Forest=GA
Fruit Into Baskets=GA
Maximum Erasure Value=A
Number of Matching Subsequences=GA
Time Based Key-Value Store=GAU
Tuple with Same Product=A
Count Nice Pairs in an Array=A
Binary Subarrays With Sum=AG
Subarrays with K Different Integers=AG
LFU Cache=AGM
"""

COMPANIES = {title: [NAMES[c] for c in codes]
             for title, codes in (line.split("=") for line in DATA.split("\n") if line)}


def add_companies(text):
    nl = "\r\n" if "\r\n" in text else "\n"
    missing = []

    def insert(match):
        indent, title = match.group(1), match.group(3)
        entry = re.split(r"(?m)^[ \t]*id:", text[match.end():], maxsplit=1)[0]
        if re.search(r"(?m)^[ \t]*companies:", entry):
            return match.group(0)
        if title not in COMPANIES:
            missing.append(title)
            return match.group(0)
        tags = ", ".join(f"'{c}'" for c in COMPANIES[title])
        return f"{match.group(0)}{nl}{indent}companies: [{tags}],"

    pattern = r"""(?m)^([ \t]*)title:\s*(['"])(.*?)\2,"""
    return re.sub(pattern, insert, text), missing


if __name__ == "__main__":
    path = sys.argv[1]
    with open(path, encoding="utf-8", newline="") as f:
        original = f.read()
    updated, missing = add_companies(original)
    with open(path, "w", encoding="utf-8", newline="") as f:
        f.write(updated)
    print("Added:", updated.count("companies:") - original.count("companies:"))
    print("Not found:", [t for t in missing if t != "Hash Map"])