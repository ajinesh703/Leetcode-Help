import type { Topic } from '../../types';

export const heapTopic: Topic = {
    id: 'heap',
    name: 'Heap / Priority Queue',
    icon: '⛰️',
    description: 'Problems using min/max heaps for efficient priority-based operations.',
    color: '#FF8C42',
    problems: [
      {
        id: 'heap-1',
        title: 'Kth Largest Element in an Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
        description: 'Given an integer array nums and an integer k, return the kth largest element in the array.',
        language: 'python',
        solution: `class Solution:
    def findKthLargest(self, nums: List[int], k: int) -> int:
        import heapq
        return heapq.nlargest(k, nums)[-1]`
      },
      {
        id: 'heap-2',
        title: 'Find Median from Data Stream',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/find-median-from-data-stream/',
        description: 'Design a data structure that supports adding integers and finding the median of all elements.',
        language: 'python',
        solution: `class MedianFinder:
    def __init__(self):
        import heapq
        self.small = []  # max heap (inverted)
        self.large = []  # min heap
    
    def addNum(self, num: int) -> None:
        import heapq
        heapq.heappush(self.small, -num)
        heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))
    
    def findMedian(self) -> float:
        if len(self.small) > len(self.large):
            return -self.small[0]
        return (-self.small[0] + self.large[0]) / 2.0`
      },
      {
        id: 'heap-3',
        title: 'Merge K Sorted Lists',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/merge-k-sorted-lists/',
        description: 'You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list.',
        language: 'python',
        solution: `class Solution:
    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:
        import heapq
        heap = []
        for i, l in enumerate(lists):
            if l:
                heapq.heappush(heap, (l.val, i, l))
        dummy = ListNode(0)
        current = dummy
        while heap:
            val, i, node = heapq.heappop(heap)
            current.next = node
            current = current.next
            if node.next:
                heapq.heappush(heap, (node.next.val, i, node.next))
        return dummy.next`
      },
      {
  id: 'heap-4',
  title: 'Top K Frequent Elements',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-elements/',
  description: 'Given an integer array nums and an integer k, return the k most frequent elements.',
  language: 'python',
  solution: `class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        import heapq
        from collections import Counter
        count = Counter(nums)
        return heapq.nlargest(k, count.keys(), key=lambda x: count[x])`
},
{
  id: 'heap-5',
  title: 'K Closest Points to Origin',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/k-closest-points-to-origin/',
  description: 'Given an array of points, return the k closest points to the origin (0, 0).',
  language: 'python',
  solution: `class Solution:
    def kClosest(self, points: List[List[int]], k: int) -> List[List[int]]:
        import heapq
        heap = []
        for x, y in points:
            dist = x*x + y*y
            heapq.heappush(heap, (dist, x, y))
        return [[x, y] for dist, x, y in heapq.nsmallest(k, heap)]`
},
{
  id: 'heap-6',
  title: 'Task Scheduler',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/task-scheduler/',
  description: 'Given a list of tasks and a cooldown n, return the minimum number of intervals needed to finish all tasks.',
  language: 'python',
  solution: `class Solution:
    def leastInterval(self, tasks: List[str], n: int) -> int:
        import heapq
        from collections import Counter, deque
        count = Counter(tasks)
        maxHeap = [-cnt for cnt in count.values()]
        heapq.heapify(maxHeap)
        time = 0
        queue = deque()  # [-cnt, availableAt]
        while maxHeap or queue:
            time += 1
            if maxHeap:
                cnt = 1 + heapq.heappop(maxHeap)
                if cnt:
                    queue.append([cnt, time + n])
            if queue and queue[0][1] == time:
                heapq.heappush(maxHeap, queue.popleft()[0])
        return time`
},
{
  id: 'heap-7',
  title: 'Find K Pairs with Smallest Sums',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/find-k-pairs-with-smallest-sums/',
  description: 'Given two sorted arrays nums1 and nums2, return the k pairs (u, v) with the smallest sums.',
  language: 'python',
  solution: `class Solution:
    def kSmallestPairs(self, nums1: List[int], nums2: List[int], k: int) -> List[List[int]]:
        import heapq
        if not nums1 or not nums2:
            return []
        heap = [(nums1[i] + nums2[0], i, 0) for i in range(min(k, len(nums1)))]
        heapq.heapify(heap)
        result = []
        while heap and len(result) < k:
            s, i, j = heapq.heappop(heap)
            result.append([nums1[i], nums2[j]])
            if j + 1 < len(nums2):
                heapq.heappush(heap, (nums1[i] + nums2[j+1], i, j+1))
        return result`
},
{
  id: 'heap-8',
  title: 'Reorganize String',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/reorganize-string/',
  description: 'Rearrange characters of string s so that no two adjacent characters are the same. Return empty string if impossible.',
  language: 'python',
  solution: `class Solution:
    def reorganizeString(self, s: str) -> str:
        import heapq
        from collections import Counter
        count = Counter(s)
        maxHeap = [(-cnt, ch) for ch, cnt in count.items()]
        heapq.heapify(maxHeap)
        result = []
        prev = None
        while maxHeap or prev:
            if prev and not maxHeap:
                return ""
            cnt, ch = heapq.heappop(maxHeap)
            result.append(ch)
            if prev:
                heapq.heappush(maxHeap, prev)
                prev = None
            if cnt + 1 != 0:
                prev = (cnt + 1, ch)
        return "".join(result)`
},

{
  id: 'heap-9',
  title: 'Find K Pairs with Smallest Sums',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/find-k-pairs-with-smallest-sums/',
  description: 'Given two integer arrays nums1 and nums2 sorted in ascending order and an integer k, return the k pairs (u, v) with the smallest sums.',
  language: 'python',
  solution: `class Solution:
    def kSmallestPairs(self, nums1: List[int], nums2: List[int], k: int) -> List[List[int]]:
        import heapq
        heap = [(nums1[i] + nums2[0], i, 0) for i in range(min(k, len(nums1)))]
        heapq.heapify(heap)
        result = []
        while heap and len(result) < k:
            val, i, j = heapq.heappop(heap)
            result.append([nums1[i], nums2[j]])
            if j + 1 < len(nums2):
                heapq.heappush(heap, (nums1[i] + nums2[j + 1], i, j + 1))
        return result`
},

{
  id: 'heap-10',
  title: 'Smallest Range Covering Elements from K Lists',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/',
  description: 'Given k sorted lists of integers, find the smallest range that includes at least one number from each list.',
  language: 'python',
  solution: `class Solution:
    def smallestRange(self, nums: List[List[int]]) -> List[int]:
        import heapq
        heap = [(row[0], i, 0) for i, row in enumerate(nums)]
        heapq.heapify(heap)
        curMax = max(row[0] for row in nums)
        resLeft, resRight = -10**5, 10**5
        while heap:
            curMin, i, j = heapq.heappop(heap)
            if curMax - curMin < resRight - resLeft:
                resLeft, resRight = curMin, curMax
            if j + 1 == len(nums[i]):
                break
            nextVal = nums[i][j + 1]
            heapq.heappush(heap, (nextVal, i, j + 1))
            curMax = max(curMax, nextVal)
        return [resLeft, resRight]`
},

{
  id: 'heap-11',
  title: 'IPO',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/ipo/',
  description: 'Given k projects you can complete and initial capital w, maximize capital by picking at most k projects. Each project has a profit and minimum capital requirement.',
  language: 'python',
  solution: `class Solution:
    def findMaximizedCapital(self, k: int, w: int, profits: List[int], capital: List[int]) -> int:
        import heapq
        minCapital = [(c, p) for c, p in zip(capital, profits)]
        heapq.heapify(minCapital)
        maxProfit = []
        for _ in range(k):
            while minCapital and minCapital[0][0] <= w:
                c, p = heapq.heappop(minCapital)
                heapq.heappush(maxProfit, -p)
            if not maxProfit:
                break
            w += -heapq.heappop(maxProfit)
        return w`
},

{
  id: 'heap-12',
  title: 'Design Twitter',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/design-twitter/',
  description: 'Design a simplified Twitter where users can post tweets, follow/unfollow others, and see the 10 most recent tweets in their news feed.',
  language: 'python',
  solution: `class Twitter:
    def __init__(self):
        import heapq
        from collections import defaultdict
        self.count = 0
        self.tweetMap = defaultdict(list)
        self.followMap = defaultdict(set)

    def postTweet(self, userId: int, tweetId: int) -> None:
        self.tweetMap[userId].append((self.count, tweetId))
        self.count -= 1

    def getNewsFeed(self, userId: int) -> List[int]:
        import heapq
        result = []
        heap = []
        self.followMap[userId].add(userId)
        for followeeId in self.followMap[userId]:
            if followeeId in self.tweetMap:
                idx = len(self.tweetMap[followeeId]) - 1
                cnt, tweetId = self.tweetMap[followeeId][idx]
                heap.append((cnt, tweetId, followeeId, idx - 1))
        heapq.heapify(heap)
        while heap and len(result) < 10:
            cnt, tweetId, followeeId, idx = heapq.heappop(heap)
            result.append(tweetId)
            if idx >= 0:
                cnt, tweetId = self.tweetMap[followeeId][idx]
                heapq.heappush(heap, (cnt, tweetId, followeeId, idx - 1))
        return result

    def follow(self, followerId: int, followeeId: int) -> None:
        self.followMap[followerId].add(followeeId)

    def unfollow(self, followerId: int, followeeId: int) -> None:
        if followeeId in self.followMap[followerId]:
            self.followMap[followerId].remove(followeeId)`
},

{
  id: 'heap-13',
  title: 'Seat Reservation Manager',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/seat-reservation-manager/',
  description: 'Design a seat reservation manager that manages n seats numbered 1 to n. Support reserving the smallest available seat and unreserving a specific seat.',
  language: 'python',
  solution: `class SeatManager:
    def __init__(self, n: int):
        import heapq
        self.available = list(range(1, n + 1))
        heapq.heapify(self.available)

    def reserve(self) -> int:
        import heapq
        return heapq.heappop(self.available)

    def unreserve(self, seatNumber: int) -> None:
        import heapq
        heapq.heappush(self.available, seatNumber)`
},
{
  id: 'heap-14',
  title: 'Kth Largest Element in a Stream',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/',
  description: 'Design a class to find the kth largest element in a stream. Note that it is the kth largest element in the sorted order, not the kth distinct element.',
  language: 'python',
  solution: `class KthLargest:
    def __init__(self, k: int, nums: List[int]):
        import heapq
        self.k = k
        self.heap = nums
        heapq.heapify(self.heap)
        while len(self.heap) > k:
            heapq.heappop(self.heap)

    def add(self, val: int) -> int:
        import heapq
        heapq.heappush(self.heap, val)
        if len(self.heap) > self.k:
            heapq.heappop(self.heap)
        return self.heap[0]`
},

{
  id: 'heap-15',
  title: 'Last Stone Weight',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/last-stone-weight/',
  description: 'Given an array of stones where stones[i] is the weight of the ith stone, smash the two heaviest stones each turn. Return the weight of the last remaining stone or 0.',
  language: 'python',
  solution: `class Solution:
    def lastStoneWeight(self, stones: List[int]) -> int:
        import heapq
        heap = [-s for s in stones]
        heapq.heapify(heap)
        while len(heap) > 1:
            first = heapq.heappop(heap)
            second = heapq.heappop(heap)
            if first != second:
                heapq.heappush(heap, first - second)
        return -heap[0] if heap else 0`
},

{
  id: 'heap-16',
  title: 'K Closest Points to Origin',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/k-closest-points-to-origin/',
  description: 'Given an array of points on the X-Y plane and an integer k, return the k closest points to the origin (0, 0).',
  language: 'python',
  solution: `class Solution:
    def kClosest(self, points: List[List[int]], k: int) -> List[List[int]]:
        import heapq
        heap = []
        for x, y in points:
            dist = x**2 + y**2
            heapq.heappush(heap, (dist, x, y))
        result = []
        for _ in range(k):
            dist, x, y = heapq.heappop(heap)
            result.append([x, y])
        return result`
},

{
  id: 'heap-17',
  title: 'Task Scheduler',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/task-scheduler/',
  description: 'Given a list of tasks and a cooldown interval n, return the minimum number of intervals needed to finish all tasks with the same task needing n intervals of cooldown.',
  language: 'python',
  solution: `class Solution:
    def leastInterval(self, tasks: List[str], n: int) -> int:
        import heapq
        from collections import Counter, deque
        count = Counter(tasks)
        maxHeap = [-cnt for cnt in count.values()]
        heapq.heapify(maxHeap)
        time = 0
        queue = deque()
        while maxHeap or queue:
            time += 1
            if maxHeap:
                cnt = heapq.heappop(maxHeap) + 1
                if cnt:
                    queue.append((cnt, time + n))
            if queue and queue[0][1] == time:
                heapq.heappush(maxHeap, queue.popleft()[0])
        return time`
},

{
  id: 'heap-18',
  title: 'Find Median from Data Stream',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/find-median-from-data-stream/',
  description: 'Design a data structure that supports adding integers from a data stream and finding the median of all elements so far.',
  language: 'python',
  solution: `class MedianFinder:
    def __init__(self):
        import heapq
        self.small = []  # max heap (negated)
        self.large = []  # min heap

    def addNum(self, num: int) -> None:
        import heapq
        heapq.heappush(self.small, -num)
        if self.small and self.large and (-self.small[0] > self.large[0]):
            val = -heapq.heappop(self.small)
            heapq.heappush(self.large, val)
        if len(self.small) > len(self.large) + 1:
            val = -heapq.heappop(self.small)
            heapq.heappush(self.large, val)
        if len(self.large) > len(self.small):
            val = heapq.heappop(self.large)
            heapq.heappush(self.small, -val)

    def findMedian(self) -> float:
        if len(self.small) > len(self.large):
            return -self.small[0]
        return (-self.small[0] + self.large[0]) / 2`
},

{
  id: 'heap-19',
  title: 'Merge K Sorted Lists',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/merge-k-sorted-lists/',
  description: 'Given an array of k linked-lists, each sorted in ascending order, merge all the linked-lists into one sorted linked-list and return it.',
  language: 'python',
  solution: `class Solution:
    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:
        import heapq
        heap = []
        for i, node in enumerate(lists):
            if node:
                heapq.heappush(heap, (node.val, i, node))
        dummy = ListNode(0)
        curr = dummy
        while heap:
            val, i, node = heapq.heappop(heap)
            curr.next = node
            curr = curr.next
            if node.next:
                heapq.heappush(heap, (node.next.val, i, node.next))
        return dummy.next`
},

{
  id: 'heap-20',
  title: 'Single-Threaded CPU',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/single-threaded-cpu/',
  description: 'Given tasks with enqueue times and processing times, simulate a single-threaded CPU that picks the available task with shortest processing time. Return the order tasks are processed.',
  language: 'python',
  solution: `class Solution:
    def getOrder(self, tasks: List[List[int]]) -> List[int]:
        import heapq
        indexed = sorted([(t[0], t[1], i) for i, t in enumerate(tasks)])
        heap = []
        result = []
        time = 0
        idx = 0
        while len(result) < len(tasks):
            while idx < len(indexed) and indexed[idx][0] <= time:
                enqueue, process, i = indexed[idx]
                heapq.heappush(heap, (process, i))
                idx += 1
            if heap:
                process, i = heapq.heappop(heap)
                time += process
                result.append(i)
            elif idx < len(indexed):
                time = indexed[idx][0]
        return result`
},

{
  id: 'heap-21',
  title: 'Minimum Cost to Connect Sticks',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-to-connect-sticks/',
  description: 'Given n sticks, combine any two sticks into one at a cost equal to their sum. Return the minimum cost to connect all sticks into one.',
  language: 'python',
  solution: `class Solution:
    def connectSticks(self, sticks: List[int]) -> int:
        import heapq
        heapq.heapify(sticks)
        total_cost = 0
        while len(sticks) > 1:
            first = heapq.heappop(sticks)
            second = heapq.heappop(sticks)
            cost = first + second
            total_cost += cost
            heapq.heappush(sticks, cost)
        return total_cost`
},

{
  id: 'heap-22',
  title: 'Maximum Subsequence Score',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-subsequence-score/',
  description: 'Given two integer arrays nums1 and nums2 of equal length and an integer k, pick k indices to maximize the sum of selected nums1 elements multiplied by the minimum of selected nums2 elements.',
  language: 'python',
  solution: `class Solution:
    def maxScore(self, nums1: List[int], nums2: List[int], k: int) -> int:
        import heapq
        pairs = sorted(zip(nums1, nums2), key=lambda p: -p[1])
        minHeap = []
        result = 0
        total = 0
        for n1, n2 in pairs:
            heapq.heappush(minHeap, n1)
            total += n1
            if len(minHeap) > k:
                total -= heapq.heappop(minHeap)
            if len(minHeap) == k:
                result = max(result, total * n2)
        return result`
},

{
  id: 'heap-23',
  title: 'Total Cost to Hire K Workers',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/total-cost-to-hire-k-workers/',
  description: 'Given a costs array and integers k and candidates, hire k workers with minimum total cost by always picking the cheapest from the first or last candidates workers.',
  language: 'python',
  solution: `class Solution:
    def totalCost(self, costs: List[int], k: int, candidates: int) -> int:
        import heapq
        heap = []
        left, right = 0, len(costs) - 1
        for i in range(candidates):
            if left <= right:
                heapq.heappush(heap, (costs[left], left))
                left += 1
        for i in range(right, max(right - candidates, left - 1), -1):
            if left <= i:
                heapq.heappush(heap, (costs[i], i))
                right -= 1
        total = 0
        for _ in range(k):
            cost, idx = heapq.heappop(heap)
            total += cost
            if left <= right:
                if idx < left:
                    heapq.heappush(heap, (costs[left], left))
                    left += 1
                else:
                    heapq.heappush(heap, (costs[right], right))
                    right -= 1
        return total`
},

{
  id: 'heap-24',
  title: 'Kth Largest Element in an Array',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
  description: 'Find the kth largest element using a min-heap of size k.',
  language: 'python',
  solution: `class Solution:
    def findKthLargest(self, nums: List[int], k: int) -> int:
        import heapq
        heap = []
        for num in nums:
            heapq.heappush(heap, num)
            if len(heap) > k:
                heapq.heappop(heap)
        return heap[0]`
},

{
  id: 'heap-25',
  title: 'Top K Frequent Elements',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-elements/',
  description: 'Return k most frequent elements using heap.',
  language: 'python',
  solution: `class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        from collections import Counter
        import heapq
        count = Counter(nums)
        return heapq.nlargest(k, count.keys(), key=count.get)`
},

{
  id: 'heap-26',
  title: 'Find Median from Data Stream',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/find-median-from-data-stream/',
  description: 'Maintain two heaps to get median in O(log n).',
  language: 'python',
  solution: `import heapq

class MedianFinder:

    def __init__(self):
        self.small = []
        self.large = []

    def addNum(self, num: int) -> None:
        heapq.heappush(self.small, -num)
        heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def findMedian(self) -> float:
        if len(self.small) > len(self.large):
            return -self.small[0]
        return (-self.small[0] + self.large[0]) / 2`
},

{
  id: 'heap-27',
  title: 'Last Stone Weight',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/last-stone-weight/',
  description: 'Use max heap to simulate smashing stones.',
  language: 'python',
  solution: `class Solution:
    def lastStoneWeight(self, stones: List[int]) -> int:
        import heapq
        stones = [-s for s in stones]
        heapq.heapify(stones)
        while len(stones) > 1:
            a = -heapq.heappop(stones)
            b = -heapq.heappop(stones)
            if a != b:
                heapq.heappush(stones, -(a - b))
        return -stones[0] if stones else 0`
},

{
  id: 'heap-28',
  title: 'K Closest Points to Origin',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/k-closest-points-to-origin/',
  description: 'Use heap based on distance.',
  language: 'python',
  solution: `class Solution:
    def kClosest(self, points: List[List[int]], k: int) -> List[List[int]]:
        import heapq
        heap = []
        for x, y in points:
            dist = x*x + y*y
            heapq.heappush(heap, (dist, x, y))
        return [[x, y] for (_, x, y) in heapq.nsmallest(k, heap)]`
},

{
  id: 'heap-29',
  title: 'Task Scheduler',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/task-scheduler/',
  description: 'Schedule tasks with cooling time using max heap.',
  language: 'python',
  solution: `class Solution:
    def leastInterval(self, tasks: List[str], n: int) -> int:
        from collections import Counter
        import heapq
        count = Counter(tasks)
        heap = [-c for c in count.values()]
        heapq.heapify(heap)
        time = 0
        queue = []
        
        while heap or queue:
            time += 1
            if heap:
                cnt = heapq.heappop(heap) + 1
                if cnt:
                    queue.append((cnt, time + n))
            if queue and queue[0][1] == time:
                heapq.heappush(heap, queue.pop(0)[0])
        return time`
},

{
  id: 'heap-30',
  title: 'Merge K Sorted Lists',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/merge-k-sorted-lists/',
  description: 'Merge k sorted linked lists using heap.',
  language: 'python',
  solution: `class Solution:
    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:
        import heapq
        heap = []
        for i, node in enumerate(lists):
            if node:
                heapq.heappush(heap, (node.val, i, node))
        
        dummy = ListNode(0)
        curr = dummy
        
        while heap:
            val, i, node = heapq.heappop(heap)
            curr.next = node
            curr = curr.next
            if node.next:
                heapq.heappush(heap, (node.next.val, i, node.next))
        
        return dummy.next`
},

{
  id: 'heap-31',
  title: 'Smallest Number in Infinite Set',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/smallest-number-in-infinite-set/',
  description: 'Use min heap to track added-back elements.',
  language: 'python',
  solution: `import heapq

class SmallestInfiniteSet:

    def __init__(self):
        self.curr = 1
        self.heap = set()
        self.minHeap = []

    def popSmallest(self) -> int:
        if self.minHeap:
            val = heapq.heappop(self.minHeap)
            self.heap.remove(val)
            return val
        self.curr += 1
        return self.curr - 1

    def addBack(self, num: int) -> None:
        if num < self.curr and num not in self.heap:
            heapq.heappush(self.minHeap, num)
            self.heap.add(num)`
},

{
  id: 'heap-32',
  title: 'Reorganize String',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/reorganize-string/',
  description: 'Rearrange string so no adjacent chars are same using heap.',
  language: 'python',
  solution: `class Solution:
    def reorganizeString(self, s: str) -> str:
        from collections import Counter
        import heapq
        
        count = Counter(s)
        heap = [(-freq, char) for char, freq in count.items()]
        heapq.heapify(heap)
        
        prev = (0, '')
        result = []
        
        while heap:
            freq, char = heapq.heappop(heap)
            result.append(char)
            
            if prev[0] < 0:
                heapq.heappush(heap, prev)
            
            freq += 1
            prev = (freq, char)
        
        res = ''.join(result)
        return res if len(res) == len(s) else ""`
},

{
  id: 'heap-33',
  title: 'Ugly Number II',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/ugly-number-ii/',
  description: 'Generate nth ugly number using heap.',
  language: 'python',
  solution: `class Solution:
    def nthUglyNumber(self, n: int) -> int:
        import heapq
        
        heap = [1]
        seen = {1}
        
        for _ in range(n):
            val = heapq.heappop(heap)
            for mul in [2, 3, 5]:
                nxt = val * mul
                if nxt not in seen:
                    seen.add(nxt)
                    heapq.heappush(heap, nxt)
        
        return val`
},

{
  id: 'heap-34',
  title: 'Furthest Building You Can Reach',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/furthest-building-you-can-reach/',
  description: 'Use min-heap to optimally use bricks and ladders.',
  language: 'python',
  solution: `class Solution:
    def furthestBuilding(self, heights: List[int], bricks: int, ladders: int) -> int:
        import heapq
        heap = []
        
        for i in range(len(heights) - 1):
            diff = heights[i+1] - heights[i]
            if diff > 0:
                heapq.heappush(heap, diff)
                if len(heap) > ladders:
                    bricks -= heapq.heappop(heap)
                if bricks < 0:
                    return i
        return len(heights) - 1`
},

{
  id: 'heap-35',
  title: 'Minimum Cost to Connect Sticks',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-to-connect-sticks/',
  description: 'Combine smallest sticks first using min-heap.',
  language: 'python',
  solution: `class Solution:
    def connectSticks(self, sticks: List[int]) -> int:
        import heapq
        heapq.heapify(sticks)
        cost = 0
        
        while len(sticks) > 1:
            a = heapq.heappop(sticks)
            b = heapq.heappop(sticks)
            total = a + b
            cost += total
            heapq.heappush(sticks, total)
        
        return cost`
},

{
  id: 'heap-36',
  title: 'Maximum Frequency Stack',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-frequency-stack/',
  description: 'Simulate stack with frequency using heap.',
  language: 'python',
  solution: `import heapq

class FreqStack:

    def __init__(self):
        self.freq = {}
        self.heap = []
        self.time = 0

    def push(self, val: int) -> None:
        self.freq[val] = self.freq.get(val, 0) + 1
        heapq.heappush(self.heap, (-self.freq[val], -self.time, val))
        self.time += 1

    def pop(self) -> int:
        freq, time, val = heapq.heappop(self.heap)
        self.freq[val] -= 1
        return val`
},

{
  id: 'heap-37',
  title: 'K Pairs with Smallest Sums',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/find-k-pairs-with-smallest-sums/',
  description: 'Use heap to track smallest sum pairs.',
  language: 'python',
  solution: `class Solution:
    def kSmallestPairs(self, nums1: List[int], nums2: List[int], k: int) -> List[List[int]]:
        import heapq
        heap = []
        
        for i in range(min(k, len(nums1))):
            heapq.heappush(heap, (nums1[i] + nums2[0], i, 0))
        
        result = []
        
        while heap and len(result) < k:
            total, i, j = heapq.heappop(heap)
            result.append([nums1[i], nums2[j]])
            
            if j + 1 < len(nums2):
                heapq.heappush(heap, (nums1[i] + nums2[j+1], i, j+1))
        
        return result`
},

{
  id: 'heap-38',
  title: 'Sort Characters By Frequency',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/sort-characters-by-frequency/',
  description: 'Sort characters using max heap by frequency.',
  language: 'python',
  solution: `class Solution:
    def frequencySort(self, s: str) -> str:
        from collections import Counter
        import heapq
        
        count = Counter(s)
        heap = [(-freq, char) for char, freq in count.items()]
        heapq.heapify(heap)
        
        result = []
        while heap:
            freq, char = heapq.heappop(heap)
            result.append(char * (-freq))
        
        return ''.join(result)`
},

{
  id: 'heap-39',
  title: 'Minimum Number of Refueling Stops',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-refueling-stops/',
  description: 'Use max heap to greedily refuel.',
  language: 'python',
  solution: `class Solution:
    def minRefuelStops(self, target: int, startFuel: int, stations: List[List[int]]) -> int:
        import heapq
        heap = []
        stations.append([target, 0])
        fuel = startFuel
        prev = 0
        res = 0
        
        for location, capacity in stations:
            fuel -= location - prev
            while heap and fuel < 0:
                fuel += -heapq.heappop(heap)
                res += 1
            if fuel < 0:
                return -1
            heapq.heappush(heap, -capacity)
            prev = location
        
        return res`
},

{
  id: 'heap-40',
  title: 'Sliding Window Maximum',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/sliding-window-maximum/',
  description: 'Use heap to track maximum in window.',
  language: 'python',
  solution: `class Solution:
    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:
        import heapq
        heap = []
        result = []
        
        for i in range(len(nums)):
            heapq.heappush(heap, (-nums[i], i))
            
            while heap[0][1] <= i - k:
                heapq.heappop(heap)
            
            if i >= k - 1:
                result.append(-heap[0][0])
        
        return result`
}

]

    
};
