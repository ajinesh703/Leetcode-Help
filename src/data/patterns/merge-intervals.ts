import type { Pattern } from '../../types';

export const mergeIntervalsPattern: Pattern = {
    id: 'merge-intervals',
    name: 'Merge Intervals',
    icon: '🔗',
    description: 'Sort intervals and merge overlapping ones to simplify range-based problems.',
    color: '#A8E6CF',
    problems: [
      {
        id: 'mi-1',
        title: 'Merge Intervals',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/merge-intervals/',
        description: 'Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals.',
        language: 'python',
        solution: `class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        intervals.sort(key=lambda x: x[0])
        merged = [intervals[0]]
        for start, end in intervals[1:]:
            if start <= merged[-1][1]:
                merged[-1][1] = max(merged[-1][1], end)
            else:
                merged.append([start, end])
        return merged`,
        companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'mi-2',
        title: 'Insert Interval',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/insert-interval/',
        description: 'Insert a new interval into a sorted list of non-overlapping intervals and merge if necessary.',
        language: 'python',
        solution: `class Solution:
    def insert(self, intervals: List[List[int]], newInterval: List[int]) -> List[List[int]]:
        result = []
        for i, interval in enumerate(intervals):
            if newInterval[1] < interval[0]:
                result.append(newInterval)
                return result + intervals[i:]
            elif newInterval[0] > interval[1]:
                result.append(interval)
            else:
                newInterval = [
                    min(newInterval[0], interval[0]),
                    max(newInterval[1], interval[1])
                ]
        result.append(newInterval)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'mi-3',
        title: 'Non-overlapping Intervals',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/non-overlapping-intervals/',
        description: 'Given an array of intervals, return the minimum number of intervals you need to remove to make the rest non-overlapping.',
        language: 'python',
        solution: `class Solution:
    def eraseOverlapIntervals(self, intervals: List[List[int]]) -> int:
        intervals.sort(key=lambda x: x[1])
        count = 0
        end = float('-inf')
        for start, finish in intervals:
            if start >= end:
                end = finish
            else:
                count += 1
        return count`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'mi-4',
        title: 'Meeting Rooms',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/meeting-rooms/',
        description: 'Given an array of meeting time intervals where intervals[i] = [starti, endi], determine if a person could attend all meetings.',
        language: 'python',
        solution: `class Solution:
    def canAttendMeetings(self, intervals: List[List[int]]) -> bool:
        intervals.sort(key=lambda x: x[0])
        for i in range(1, len(intervals)):
            if intervals[i][0] < intervals[i - 1][1]:
                return False
        return True`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'mi-5',
        title: 'Meeting Rooms II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/meeting-rooms-ii/',
        description: 'Given an array of meeting time intervals, return the minimum number of conference rooms required.',
        language: 'python',
        solution: `class Solution:
    def minMeetingRooms(self, intervals: List[List[int]]) -> int:
        import heapq
        intervals.sort(key=lambda x: x[0])
        heap = []
        for start, end in intervals:
            if heap and heap[0] <= start:
                heapq.heapreplace(heap, end)
            else:
                heapq.heappush(heap, end)
        return len(heap)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Airbnb']
      },
      {
        id: 'mi-6',
        title: 'Minimum Number of Arrows to Burst Balloons',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/',
        description: 'Given an array of balloon intervals on the x-axis, return the minimum number of arrows needed to burst all balloons.',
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
        id: 'mi-7',
        title: 'Data Stream as Disjoint Intervals',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/data-stream-as-disjoint-intervals/',
        description: 'Design a data structure that maintains a list of disjoint intervals and supports adding new values and retrieving all intervals.',
        language: 'python',
        solution: `class SummaryRanges:
    def __init__(self):
        self.intervals = []

    def addNum(self, value: int) -> None:
        new = [value, value]
        merged = []
        inserted = False
        for interval in self.intervals:
            if interval[1] + 1 < new[0]:
                merged.append(interval)
            elif interval[0] - 1 > new[1]:
                if not inserted:
                    merged.append(new)
                    inserted = True
                merged.append(interval)
            else:
                new[0] = min(new[0], interval[0])
                new[1] = max(new[1], interval[1])
        if not inserted:
            merged.append(new)
        self.intervals = merged

    def getIntervals(self) -> List[List[int]]:
        return self.intervals`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'mi-8',
        title: 'Remove Covered Intervals',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/remove-covered-intervals/',
        description: 'Given an array of intervals, return the number of intervals that are not covered by any other interval.',
        language: 'python',
        solution: `class Solution:
    def removeCoveredIntervals(self, intervals: List[List[int]]) -> int:
        intervals.sort(key=lambda x: (x[0], -x[1]))
        count = 0
        max_end = 0
        for start, end in intervals:
            if end > max_end:
                count += 1
                max_end = end
        return count`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'mi-9',
        title: 'Interval List Intersections',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/interval-list-intersections/',
        description: 'Given two lists of closed intervals, each list of intervals is pairwise disjoint and sorted. Return the intersection of these two interval lists.',
        language: 'python',
        solution: `class Solution:
    def intervalIntersection(
        self,
        firstList: List[List[int]],
        secondList: List[List[int]]
    ) -> List[List[int]]:
        result = []
        i, j = 0, 0
        while i < len(firstList) and j < len(secondList):
            lo = max(firstList[i][0], secondList[j][0])
            hi = min(firstList[i][1], secondList[j][1])
            if lo <= hi:
                result.append([lo, hi])
            if firstList[i][1] < secondList[j][1]:
                i += 1
            else:
                j += 1
        return result`,
        companies: ['Facebook', 'Amazon', 'Google', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'mi-10',
        title: 'Count of Range Sum',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/count-of-range-sum/',
        description: 'Given an integer array nums and two integers lower and upper, return the number of range sums that lie in [lower, upper] inclusive.',
        language: 'python',
        solution: `class Solution:
    def countRangeSum(self, nums: List[int], lower: int, upper: int) -> int:
        from sortedcontainers import SortedList
        sl = SortedList([0])
        prefix = 0
        count = 0
        for num in nums:
            prefix += num
            count += sl.bisect_right(prefix - lower) - sl.bisect_left(prefix - upper)
            sl.add(prefix)
        return count`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Goldman Sachs']
      },
      {
        id: 'mi-11',
        title: 'My Calendar I',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/my-calendar-i/',
        description: 'Implement a calendar that does not allow double booking. Given start and end times, return true if the event can be added without causing a double booking.',
        language: 'python',
        solution: `class MyCalendar:
    def __init__(self):
        self.calendar = []

    def book(self, start: int, end: int) -> bool:
        for s, e in self.calendar:
            if start < e and end > s:
                return False
        self.calendar.append((start, end))
        return True`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'mi-12',
        title: 'My Calendar II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/my-calendar-ii/',
        description: 'Implement a calendar that allows double booking but not triple booking. Return true if the event can be added without causing a triple booking.',
        language: 'python',
        solution: `class MyCalendarTwo:
    def __init__(self):
        self.bookings = []
        self.overlaps = []

    def book(self, start: int, end: int) -> bool:
        for s, e in self.overlaps:
            if start < e and end > s:
                return False
        for s, e in self.bookings:
            if start < e and end > s:
                self.overlaps.append((max(start, s), min(end, e)))
        self.bookings.append((start, end))
        return True`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'mi-13',
        title: 'Range Module',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/range-module/',
        description: 'Design a module that tracks ranges of numbers. Implement addRange, queryRange, and removeRange operations on half-open intervals.',
        language: 'python',
        solution: `class RangeModule:
    def __init__(self):
        self.ranges = []

    def addRange(self, left: int, right: int) -> None:
        merged = []
        inserted = False
        for l, r in self.ranges:
            if r < left:
                merged.append((l, r))
            elif l > right:
                if not inserted:
                    merged.append((left, right))
                    inserted = True
                merged.append((l, r))
            else:
                left = min(left, l)
                right = max(right, r)
        if not inserted:
            merged.append((left, right))
        self.ranges = merged

    def queryRange(self, left: int, right: int) -> bool:
        for l, r in self.ranges:
            if l <= left and right <= r:
                return True
        return False

    def removeRange(self, left: int, right: int) -> None:
        updated = []
        for l, r in self.ranges:
            if r <= left or l >= right:
                updated.append((l, r))
            else:
                if l < left:
                    updated.append((l, left))
                if r > right:
                    updated.append((right, r))
        self.ranges = updated`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'LinkedIn']
      },
      {
        id: 'mi-14',
        title: 'Partition Labels',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/partition-labels/',
        description: 'Given a string s, partition it into as many parts as possible so that each letter appears in at most one part. Return a list of integers representing the size of these parts.',
        language: 'python',
        solution: `class Solution:
    def partitionLabels(self, s: str) -> List[int]:
        last = {c: i for i, c in enumerate(s)}
        result = []
        start = end = 0
        for i, c in enumerate(s):
            end = max(end, last[c])
            if i == end:
                result.append(end - start + 1)
                start = i + 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'mi-15',
        title: 'Employee Free Time',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/employee-free-time/',
        description: 'Given a list of schedules of employees, return a list of finite intervals representing the common free time for all employees, sorted.',
        language: 'python',
        solution: `class Solution:
    def employeeFreeTime(self, schedule: List[List[Interval]]) -> List[Interval]:
        intervals = sorted(
            [iv for emp in schedule for iv in emp],
            key=lambda x: x.start
        )
        result = []
        prev_end = intervals[0].end
        for iv in intervals[1:]:
            if iv.start > prev_end:
                result.append(Interval(prev_end, iv.start))
            prev_end = max(prev_end, iv.end)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'mi-16',
        title: 'Minimum Interval to Include Each Query',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-interval-to-include-each-query/',
        description: 'Given a 2D array intervals and an integer array queries, for each query return the size of the smallest interval that contains the query point. Return -1 if no such interval exists.',
        language: 'python',
        solution: `class Solution:
    def minInterval(self, intervals: List[List[int]], queries: List[int]) -> List[int]:
        import heapq
        intervals.sort()
        result = {}
        heap = []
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
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'mi-17',
        title: 'Car Pooling',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/car-pooling/',
        description: 'Given a trips array where trips[i] = [numPassengers, from, to] and an integer capacity, return true if it is possible to pick up and drop off all passengers without exceeding vehicle capacity.',
        language: 'python',
        solution: `class Solution:
    def carPooling(self, trips: List[List[int]], capacity: int) -> bool:
        events = []
        for num, start, end in trips:
            events.append((start, num))
            events.append((end, -num))
        events.sort()
        curr = 0
        for _, change in events:
            curr += change
            if curr > capacity:
                return False
        return True`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Lyft']
      },
      {
        id: 'mi-18',
        title: 'Count Days Without Meetings',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/count-days-without-meetings/',
        description: 'Given an integer days and a 2D array meetings where meetings[i] = [start, end], return the count of days when no meetings are scheduled.',
        language: 'python',
        solution: `class Solution:
    def countDays(self, days: int, meetings: List[List[int]]) -> int:
        meetings.sort()
        free = 0
        prev_end = 0
        for start, end in meetings:
            if start > prev_end + 1:
                free += start - prev_end - 1
            prev_end = max(prev_end, end)
        free += days - prev_end
        return free`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'mi-19',
        title: 'Divide Intervals Into Minimum Number of Groups',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/',
        description: 'Given a 2D integer array intervals where intervals[i] = [left, right], divide the intervals into one or more groups such that each interval is in exactly one group and no two intervals in the same group intersect. Return the minimum number of groups needed.',
        language: 'python',
        solution: `class Solution:
    def minGroups(self, intervals: List[List[int]]) -> int:
        import heapq
        intervals.sort()
        heap = []
        for start, end in intervals:
            if heap and heap[0] < start:
                heapq.heapreplace(heap, end)
            else:
                heapq.heappush(heap, end)
        return len(heap)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'mi-20',
        title: 'Maximum Number of Events That Can Be Attended',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/',
        description: 'Given an array of events where events[i] = [startDay, endDay], attend as many events as possible. You can attend one event per day and each event can only be attended on one day within its range.',
        language: 'python',
        solution: `class Solution:
    def maxEvents(self, events: List[List[int]]) -> int:
        import heapq
        events.sort()
        heap = []
        result = 0
        i = 0
        n = len(events)
        day = events[0][0]
        while heap or i < n:
            if not heap:
                day = events[i][0]
            while i < n and events[i][0] <= day:
                heapq.heappush(heap, events[i][1])
                i += 1
            while heap and heap[0] < day:
                heapq.heappop(heap)
            if heap:
                heapq.heappop(heap)
                result += 1
                day += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'mi-21',
        title: 'Points That Intersect With Cars',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/points-that-intersect-with-cars/',
        description: 'Given a 2D integer array nums where nums[i] = [starti, endi] represents a car parked on a number line, return the number of integer points covered by at least one car.',
        language: 'python',
        solution: `class Solution:
    def numberOfPoints(self, nums: List[List[int]]) -> int:
        covered = set()
        for start, end in nums:
            for point in range(start, end + 1):
                covered.add(point)
        return len(covered)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'mi-22',
        title: 'Amount of New Area Painted Each Day',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/amount-of-new-area-painted-each-day/',
        description: 'Given a 2D array paint where paint[i] = [start, end] represents painting a wall segment on day i, return an array where worklog[i] is the amount of new area painted on day i.',
        language: 'python',
        solution: `class Solution:
    def amountPainted(self, paint: List[List[int]]) -> List[int]:
        painted = {}
        result = []
        for start, end in paint:
            new_area = 0
            cur = start
            while cur < end:
                if cur in painted:
                    cur = painted[cur]
                else:
                    new_area += 1
                    painted[cur] = cur + 1
                    cur += 1
            result.append(new_area)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'mi-23',
        title: 'Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/',
        description: 'Given an array of integers nums and an integer limit, return the size of the longest subarray such that the absolute difference between any two elements is less than or equal to limit.',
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
      {
        id: 'mi-24',
        title: 'Minimum Number of Arrows to Burst Balloons II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/',
        description: 'Given balloon intervals on a 2D plane, return the minimum number of arrows shot vertically to burst all balloons. An arrow shot at x bursts all balloons where start <= x <= end.',
        language: 'python',
        solution: `class Solution:
    def findMinArrowShots(self, points: List[List[int]]) -> int:
        points.sort(key=lambda x: x[1])
        arrows = 1
        curr_end = points[0][1]
        for start, end in points[1:]:
            if start > curr_end:
                arrows += 1
                curr_end = end
        return arrows`,
      },
      {
        id: 'mi-25',
        title: 'Task Scheduler',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/task-scheduler/',
        description: 'Given a list of tasks and a cooldown period n, return the minimum number of intervals the CPU will take to finish all tasks. Between two same tasks there must be at least n intervals.',
        language: 'python',
        solution: `class Solution:
    def leastInterval(self, tasks: List[str], n: int) -> int:
        from collections import Counter
        count = Counter(tasks)
        max_freq = max(count.values())
        max_count = sum(1 for v in count.values() if v == max_freq)
        result = (max_freq - 1) * (n + 1) + max_count
        return max(result, len(tasks))`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'mi-26',
        title: 'Maximum Profit in Job Scheduling',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-profit-in-job-scheduling/',
        description: 'Given start, end, and profit arrays for n jobs, return the maximum profit you can take such that there are no two jobs with overlapping time ranges.',
        language: 'python',
        solution: `class Solution:
    def jobScheduling(self, startTime: List[int], endTime: List[int], profit: List[int]) -> int:
        from bisect import bisect_left
        jobs = sorted(zip(startTime, endTime, profit), key=lambda x: x[1])
        dp = [[0, 0]]
        for s, e, p in jobs:
            idx = bisect_left(dp, [s + 1]) - 1
            if dp[idx][1] + p > dp[-1][1]:
                dp.append([e, dp[idx][1] + p])
        return dp[-1][1]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Airbnb', 'Uber']
      },
      
    {
      id: 'mi-27',
      title: 'Number of Flowers in Full Bloom',
      difficulty: 'Medium',
      leetcodeUrl: 'https://leetcode.com/problems/number-of-flowers-in-full-bloom/',
      description: 'Given a 2D array flowers where flowers[i] = [start, end] means the i-th flower blooms from start to end inclusive, and an array people where people[i] is the arrival time of the i-th person, return an array where answer[i] is the number of flowers in full bloom when the i-th person arrives.',
      language: 'python',
      solution: `class Solution:
    def fullBloomFlowers(
        self,
        flowers: List[List[int]],
        people: List[int]
    ) -> List[int]:
        from bisect import bisect_right, bisect_left
        starts = sorted(f[0] for f in flowers)
        ends   = sorted(f[1] for f in flowers)
        result = []
        for t in people:
            bloomed = bisect_right(starts, t)
            wilted  = bisect_left(ends, t)
            result.append(bloomed - wilted)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'LinkedIn']
    },
    {
  id: 'mi-28',
  title: 'Meeting Scheduler',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/meeting-scheduler/',
  description: 'Given the availability time slots arrays slots1 and slots2 of two people and a meeting duration, return the earliest time slot that works for both of them and is of duration dur. If there is no common available slot, return an empty array.',
  language: 'python',
  solution: `class Solution:
    def minAvailableDuration(
        self,
        slots1: List[List[int]],
        slots2: List[List[int]],
        duration: int
    ) -> List[int]:
        slots1.sort()
        slots2.sort()
        i, j = 0, 0
        while i < len(slots1) and j < len(slots2):
            lo = max(slots1[i][0], slots2[j][0])
            hi = min(slots1[i][1], slots2[j][1])
            if hi - lo >= duration:
                return [lo, lo + duration]
            if slots1[i][1] < slots2[j][1]:
                i += 1
            else:
                j += 1
        return []`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']

    
},
{
        id: 'mi-29',
        title: 'Describe the Painting',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/describe-the-painting/',
        description: 'Given a 2D array segments where segments[i] = [left, right, color], each segment paints the half-open interval [left, right) with color. Return a 2D array describing the painting after all segments have been applied.',
        language: 'python',
        solution: `class Solution:
    def splitPainting(self, segments: List[List[int]]) -> List[List[int]]:
        from collections import defaultdict
        from sortedcontainers import SortedList
        diff = defaultdict(int)
        endpoints = set()
        for l, r, c in segments:
            diff[l] += c
            diff[r] -= c
            endpoints.add(l)
            endpoints.add(r)
        result = []
        curr_color = 0
        prev = -1
        for point in sorted(endpoints):
            if curr_color != 0 and prev != -1:
                result.append([prev, point, curr_color])
            curr_color += diff[point]
            prev = point
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'mi-30',
        title: 'Minimum Cost to Cut a Stick',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-to-cut-a-stick/',
        description: 'Given a wooden stick of length n and an array cuts, return the minimum total cost to perform all the cuts. The cost of a cut is the length of the stick being cut.',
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
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Goldman Sachs']
      },
      {
        id: 'mi-31',
        title: 'Stamping The Sequence',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/stamping-the-sequence/',
        description: 'Given a stamp string and a target string, return the sequence of stamp positions to turn a string of question marks into the target. Return an empty array if it is not possible.',
        language: 'python',
        solution: `class Solution:
    def movesToStamp(self, stamp: str, target: str) -> List[int]:
        m, n = len(stamp), len(target)
        target = list(target)
        result = []
        total_replaced = 0

        def try_stamp(pos):
            replaced = 0
            for i in range(m):
                if target[pos + i] == '?':
                    continue
                if target[pos + i] != stamp[i]:
                    return 0
                replaced += 1
            for i in range(m):
                target[pos + i] = '?'
            return replaced

        while total_replaced < n:
            made_progress = False
            for i in range(n - m + 1):
                replaced = try_stamp(i)
                if replaced:
                    total_replaced += replaced
                    result.append(i)
                    made_progress = True
            if not made_progress:
                return []

        return result[::-1]`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'mi-32',
        title: 'Determine if Two Events Have Conflict',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/determine-if-two-events-have-conflict/',
        description: 'Given two events represented as strings in "HH:MM" format, return true if they conflict. Two events conflict if they overlap in time.',
        language: 'python',
        solution: `class Solution:
    def haveConflict(self, event1: List[str], event2: List[str]) -> bool:
        return event1[0] <= event2[1] and event2[0] <= event1[1]`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Adobe']
      },

      {
        id: 'mi-33',
        title: 'Check if All the Integers in a Range Are Covered',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/',
        description: 'Given a 2D integer array ranges and two integers left and right, return true if every integer in the inclusive range [left, right] is covered by at least one interval in ranges.',
        language: 'python',
        solution: `class Solution:
    def isCovered(self, ranges: List[List[int]], left: int, right: int) -> bool:
        covered = set()
        for start, end in ranges:
            for i in range(start, end + 1):
                covered.add(i)
        return all(i in covered for i in range(left, right + 1))`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'mi-34',
        title: 'Count Integers in Intervals',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/count-integers-in-intervals/',
        description: 'Design a data structure that supports adding intervals and counting the number of integers present in at least one interval.',
        language: 'python',
        solution: `class CountIntervals:
    def __init__(self):
        self.intervals = []
        self.count = 0

    def add(self, left: int, right: int) -> None:
        new_intervals = []
        for l, r in self.intervals:
            if r < left:
                new_intervals.append((l, r))
            elif l > right:
                new_intervals.append((l, r))
            else:
                self.count -= r - l + 1
                left = min(left, l)
                right = max(right, r)
        new_intervals.append((left, right))
        self.count += right - left + 1
        self.intervals = new_intervals

    def count(self) -> int:
        return self.count`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'mi-35',
        title: 'My Calendar III',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/my-calendar-iii/',
        description: 'Implement a calendar that returns the maximum k-booking when a new event is added. A k-booking happens when k events have some non-empty intersection.',
        language: 'python',
        solution: `class MyCalendarThree:
    def __init__(self):
        from sortedcontainers import SortedDict
        self.diff = SortedDict()

    def book(self, start: int, end: int) -> int:
        self.diff[start] = self.diff.get(start, 0) + 1
        self.diff[end] = self.diff.get(end, 0) - 1
        result = curr = 0
        for val in self.diff.values():
            curr += val
            result = max(result, curr)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'mi-36',
        title: 'Average of Levels in Binary Tree',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/average-of-levels-in-binary-tree/',
        description: 'Given the root of a binary tree, return the average value of the nodes on each level in the form of an array.',
        language: 'python',
        solution: `class Solution:
    def averageOfLevels(self, root: Optional[TreeNode]) -> List[float]:
        from collections import deque
        if not root:
            return []
        result = []
        queue = deque([root])
        while queue:
            level_sum = 0
            level_size = len(queue)
            for _ in range(level_size):
                node = queue.popleft()
                level_sum += node.val
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
            result.append(level_sum / level_size)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'mi-37',
        title: 'Time Based Key-Value Store',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/time-based-key-value-store/',
        description: 'Design a time-based key-value store that stores multiple values for the same key at different timestamps and retrieves the value at a given timestamp.',
        language: 'python',
        solution: `class TimeMap:
    def __init__(self):
        from collections import defaultdict
        self.store = defaultdict(list)

    def set(self, key: str, value: str, timestamp: int) -> None:
        self.store[key].append((timestamp, value))

    def get(self, key: str, timestamp: int) -> str:
        from bisect import bisect_right
        pairs = self.store[key]
        idx = bisect_right(pairs, (timestamp, chr(127))) - 1
        return pairs[idx][1] if idx >= 0 else ""`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'mi-38',
        title: 'Longest Uploaded Prefix',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-uploaded-prefix/',
        description: 'Design a system that tracks uploaded video parts and returns the longest uploaded prefix after each upload. A prefix [1, 2, ..., n] is complete if all parts have been uploaded.',
        language: 'python',
        solution: `class LUPrefix:
    def __init__(self, n: int):
        self.uploaded = set()
        self.longest = 0

    def upload(self, video: int) -> None:
        self.uploaded.add(video)
        while self.longest + 1 in self.uploaded:
            self.longest += 1

    def longest(self) -> int:
        return self.longest`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Airbnb']
      },
      {
        id: 'mi-39',
        title: 'Find Right Interval',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-right-interval/',
        description: 'Given an array of intervals, for each interval find the minimum start point of another interval such that the start point is greater than or equal to the end point of the given interval. Return -1 if no such interval exists.',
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
        companies: ['Google', 'Amazon', 'Facebook', 'Goldman Sachs', 'Adobe']
      },
      {
        id: 'mi-40',
        title: 'Falling Squares',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/falling-squares/',
        description: 'Given a list of positions where squares fall on an infinite number line, return a list of heights after each square falls. Each square lands on top of other squares or the ground.',
        language: 'python',
        solution: `class Solution:
    def fallingSquares(self, positions: List[List[int]]) -> List[int]:
        intervals = []
        result = []
        max_height = 0
        for left, size in positions:
            right = left + size
            height = size
            for l, r, h in intervals:
                if left < r and right > l:
                    height = max(height, h + size)
            intervals.append((left, right, height))
            max_height = max(max_height, height)
            result.append(max_height)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'mi-41',
        title: 'Shortest Job First Scheduling',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/single-threaded-cpu/',
        description: 'Given a 2D array tasks where tasks[i] = [enqueueTime, processingTime], simulate a single-threaded CPU that always picks the task with the shortest processing time. Return the order in which the tasks are processed.',
        language: 'python',
        solution: `class Solution:
    def getOrder(self, tasks: List[List[int]]) -> List[int]:
        import heapq
        indexed = sorted((t[0], t[1], i) for i, t in enumerate(tasks))
        heap = []
        result = []
        time = 0
        i = 0
        n = len(tasks)
        while len(result) < n:
            while i < n and indexed[i][0] <= time:
                heapq.heappush(heap, (indexed[i][1], indexed[i][2]))
                i += 1
            if not heap:
                time = indexed[i][0]
                continue
            proc, idx = heapq.heappop(heap)
            time += proc
            result.append(idx)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'mi-42',
        title: 'Number of Visible People in a Queue',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-visible-people-in-a-queue/',
        description: 'Given an array heights of distinct integers representing people in a queue, return an array where answer[i] is the number of people the ith person can see to their right.',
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
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'mi-43',
        title: 'Minimum Number of Taps to Open to Water a Garden',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/',
        description: 'Given a garden of length n and an array ranges where ranges[i] is the range of the ith tap, return the minimum number of taps to water the whole garden. Return -1 if it is impossible.',
        language: 'python',
        solution: `class Solution:
    def minTaps(self, n: int, ranges: List[int]) -> int:
        intervals = []
        for i, r in enumerate(ranges):
            if r > 0:
                intervals.append((max(0, i - r), min(n, i + r)))
        intervals.sort()
        taps = end = max_end = 0
        i = 0
        while end < n:
            while i < len(intervals) and intervals[i][0] <= end:
                max_end = max(max_end, intervals[i][1])
                i += 1
            if max_end == end:
                return -1
            taps += 1
            end = max_end
        return taps`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'mi-44',
        title: 'Jump Game II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/jump-game-ii/',
        description: 'Given an array of non-negative integers nums where each element represents the maximum jump length, return the minimum number of jumps to reach the last index.',
        language: 'python',
        solution: `class Solution:
    def jump(self, nums: List[int]) -> int:
        jumps = curr_end = curr_far = 0
        for i in range(len(nums) - 1):
            curr_far = max(curr_far, i + nums[i])
            if i == curr_end:
                jumps += 1
                curr_end = curr_far
        return jumps`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'mi-45',
        title: 'Video Stitching',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/video-stitching/',
        description: 'Given a series of video clips and an integer time, return the minimum number of clips needed to cover the entire video from 0 to time. Return -1 if it is impossible.',
        language: 'python',
        solution: `class Solution:
    def videoStitching(self, clips: List[List[int]], time: int) -> int:
        clips.sort()
        count = end = max_end = 0
        i = 0
        while end < time:
            while i < len(clips) and clips[i][0] <= end:
                max_end = max(max_end, clips[i][1])
                i += 1
            if max_end == end:
                return -1
            count += 1
            end = max_end
        return count`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'mi-46',
        title: 'Remove Interval',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/remove-interval/',
        description: 'Given a sorted list of disjoint intervals and a toBeRemoved interval, return the set of real numbers with the toBeRemoved interval deleted from the intervals list.',
        language: 'python',
        solution: `class Solution:
    def removeInterval(self, intervals: List[List[int]], toBeRemoved: List[int]) -> List[List[int]]:
        result = []
        rm_start, rm_end = toBeRemoved
        for start, end in intervals:
            if end <= rm_start or start >= rm_end:
                result.append([start, end])
            else:
                if start < rm_start:
                    result.append([start, rm_start])
                if end > rm_end:
                    result.append([rm_end, end])
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
      },
      {
        id: 'mi-47',
        title: 'Longest Palindromic Subsequence',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-palindromic-subsequence/',
        description: 'Given a string s, find the longest palindromic subsequence length. A subsequence is a sequence derived from the original by deleting some characters without changing the relative order.',
        language: 'python',
        solution: `class Solution:
    def longestPalindromeSubseq(self, s: str) -> int:
        n = len(s)
        dp = [[0] * n for _ in range(n)]
        for i in range(n):
            dp[i][i] = 1
        for length in range(2, n + 1):
            for i in range(n - length + 1):
                j = i + length - 1
                if s[i] == s[j]:
                    dp[i][j] = dp[i+1][j-1] + 2
                else:
                    dp[i][j] = max(dp[i+1][j], dp[i][j-1])
        return dp[0][n-1]`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'mi-48',
        title: 'Minimum Cost to Make Array Equal',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-to-make-array-equal/',
        description: 'Given two integer arrays nums and cost, return the minimum total cost to make all elements of nums equal. The cost to change nums[i] by 1 is cost[i].',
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
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'LinkedIn']
      },
      {
        id: 'mi-49',
        title: 'Widest Vertical Area Between Two Points Containing No Points',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/widest-vertical-area-between-two-points-containing-no-points/',
        description: 'Given a 2D array points where points[i] = [xi, yi], return the widest vertical area between two points such that no points are inside the area.',
        language: 'python',
        solution: `class Solution:
    def maxWidthOfVerticalArea(self, points: List[List[int]]) -> int:
        xs = sorted(p[0] for p in points)
        result = 0
        for i in range(1, len(xs)):
            result = max(result, xs[i] - xs[i - 1])
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Goldman Sachs']
      },
      {
        id: 'mi-50',
        title: 'Gaps Between Ones in Binary',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/binary-gap/',
        description: 'Given a positive integer n, return the longest distance between any two adjacent 1s in the binary representation of n. If there are no two adjacent 1s, return 0.',
        language: 'python',
        solution: `class Solution:
    def binaryGap(self, n: int) -> int:
        result = 0
        last = -1
        pos = 0
        while n:
            if n & 1:
                if last != -1:
                    result = max(result, pos - last)
                last = pos
            n >>= 1
            pos += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'mi-51',
        title: 'Maximum Sum Obtained of Any Permutation',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-sum-obtained-of-any-permutation/',
        description: 'Given an array nums and a 2D array requests where requests[i] = [starti, endi], return the maximum total sum of all requests. You can permute nums in any order.',
        language: 'python',
        solution: `class Solution:
    def maxSumRangeQuery(self, nums: List[int], requests: List[List[int]]) -> int:
        MOD = 10**9 + 7
        n = len(nums)
        freq = [0] * (n + 1)
        for start, end in requests:
            freq[start] += 1
            freq[end + 1] -= 1
        for i in range(1, n):
            freq[i] += freq[i - 1]
        freq = freq[:n]
        nums.sort(reverse=True)
        freq.sort(reverse=True)
        return sum(a * b for a, b in zip(nums, freq)) % MOD`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'mi-52',
        title: 'Corporate Flight Bookings',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/corporate-flight-bookings/',
        description: 'Given a 2D array bookings where bookings[i] = [first, last, seats] represents a booking of seats seats for all flights from first to last, return an array answer of length n where answer[i] is the total number of seats booked for flight i.',
        language: 'python',
        solution: `class Solution:
    def corpFlightBookings(self, bookings: List[List[int]], n: int) -> List[int]:
        diff = [0] * (n + 1)
        for first, last, seats in bookings:
            diff[first - 1] += seats
            diff[last] -= seats
        result = []
        curr = 0
        for i in range(n):
            curr += diff[i]
            result.append(curr)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'mi-53',
        title: 'Get Equal Substrings Within Budget',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/get-equal-substrings-within-budget/',
        description: 'Given two strings s and t of the same length and integer maxCost, return the maximum length of a substring of s that can be changed to be the same as the corresponding substring of t with a cost of at most maxCost.',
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
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'mi-54',
        title: 'Intersection of Three Sorted Arrays',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/intersection-of-three-sorted-arrays/',
        description: 'Given three integer arrays arr1, arr2, and arr3 sorted in strictly increasing order, return a sorted array of only the integers that appeared in all three arrays.',
        language: 'python',
        solution: `class Solution:
    def arraysIntersection(self, arr1: List[int], arr2: List[int], arr3: List[int]) -> List[int]:
        i = j = k = 0
        result = []
        while i < len(arr1) and j < len(arr2) and k < len(arr3):
            if arr1[i] == arr2[j] == arr3[k]:
                result.append(arr1[i])
                i += 1
                j += 1
                k += 1
            else:
                min_val = min(arr1[i], arr2[j], arr3[k])
                if arr1[i] == min_val: i += 1
                if arr2[j] == min_val: j += 1
                if arr3[k] == min_val: k += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'mi-55',
        title: 'Number of Flowers in Full Bloom II',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-flowers-in-full-bloom/',
        description: 'Given a 2D array flowers and an array persons representing arrival times, return how many flowers are blooming for each person. Use difference array technique for optimal performance.',
        language: 'python',
        solution: `class Solution:
    def fullBloomFlowers(self, flowers: List[List[int]], people: List[int]) -> List[int]:
        from sortedcontainers import SortedList
        starts = SortedList(f[0] for f in flowers)
        ends = SortedList(f[1] for f in flowers)
        result = []
        for p in people:
            bloomed = starts.bisect_right(p)
            wilted = ends.bisect_left(p)
            result.append(bloomed - wilted)
        return result`,
      },
      {
        id: 'mi-56',
        title: 'Minimum Interval to Include Each Query II',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-interval-to-include-each-query/',
        description: 'Given intervals and queries, for each query find the size of the smallest interval containing the query point. Use offline processing with sorting for optimal performance.',
        language: 'python',
        solution: `class Solution:
    def minInterval(self, intervals: List[List[int]], queries: List[int]) -> List[int]:
        import heapq
        intervals.sort()
        sorted_queries = sorted(enumerate(queries), key=lambda x: x[1])
        result = [-1] * len(queries)
        heap = []
        i = 0
        for idx, q in sorted_queries:
            while i < len(intervals) and intervals[i][0] <= q:
                l, r = intervals[i]
                heapq.heappush(heap, (r - l + 1, r))
                i += 1
            while heap and heap[0][1] < q:
                heapq.heappop(heap)
            if heap:
                result[idx] = heap[0][0]
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'LinkedIn']
      },
      {
        id: 'mi-57',
        title: 'Summary Ranges',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/summary-ranges/',
        description: 'Given a sorted unique integer array nums, return the smallest sorted list of ranges that cover all the numbers in the array exactly.',
        language: 'python',
        solution: `class Solution:
    def summaryRanges(self, nums: List[int]) -> List[str]:
        result = []
        i = 0
        while i < len(nums):
            start = nums[i]
            while i + 1 < len(nums) and nums[i + 1] == nums[i] + 1:
                i += 1
            if nums[i] == start:
                result.append(str(start))
            else:
                result.append(f"{start}->{nums[i]}")
            i += 1
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'mi-58',
        title: 'Shifting Letters II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/shifting-letters-ii/',
        description: 'Given a string s and a 2D array shifts where shifts[i] = [start, end, direction], apply all shifts to s and return the resulting string. Direction 1 means forward shift and 0 means backward shift.',
        language: 'python',
        solution: `class Solution:
    def shiftingLetters(self, s: str, shifts: List[List[int]]) -> str:
        n = len(s)
        diff = [0] * (n + 1)
        for start, end, direction in shifts:
            if direction == 1:
                diff[start] += 1
                diff[end + 1] -= 1
            else:
                diff[start] -= 1
                diff[end + 1] += 1
        result = []
        curr = 0
        for i in range(n):
            curr += diff[i]
            shift = curr % 26
            new_char = chr((ord(s[i]) - ord('a') + shift) % 26 + ord('a'))
            result.append(new_char)
        return ''.join(result)`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Samsung']
      },
      {
        id: 'mi-59',
        title: 'Minimum Number of Operations to Make Array Continuous',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-operations-to-make-array-continuous/',
        description: 'Given an integer array nums, return the minimum number of operations to make nums continuous. An array is continuous if all elements are distinct and the difference between max and min equals n-1.',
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
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Goldman Sachs']
      },
      {
        id: 'mi-60',
        title: 'Range Addition',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/range-addition/',
        description: 'Given an integer length and a 2D array updates where updates[i] = [startIndex, endIndex, inc], apply all updates to an array of zeros and return the resulting array.',
        language: 'python',
        solution: `class Solution:
    def getModifiedArray(self, length: int, updates: List[List[int]]) -> List[int]:
        diff = [0] * (length + 1)
        for start, end, inc in updates:
            diff[start] += inc
            diff[end + 1] -= inc
        result = []
        curr = 0
        for i in range(length):
            curr += diff[i]
            result.append(curr)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Goldman Sachs']
      },
      {
        id: 'mi-61',
        title: 'Number of Smooth Descent Periods of a Stock',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-smooth-descent-periods-of-a-stock/',
        description: 'Given an integer array prices representing daily stock prices, return the number of smooth descent periods. A smooth descent period is a contiguous subarray where each day the price decreases by exactly 1.',
        language: 'python',
        solution: `class Solution:
    def getDescentPeriods(self, prices: List[int]) -> int:
        result = curr = 1
        for i in range(1, len(prices)):
            if prices[i] == prices[i - 1] - 1:
                curr += 1
            else:
                curr = 1
            result += curr
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'mi-62',
        title: 'Minimum Number of Frogs Croaking',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-frogs-croaking/',
        description: 'Given a string croakOfFrogs representing a combination of croaks from multiple frogs, return the minimum number of frogs needed. Return -1 if the string is invalid.',
        language: 'python',
        solution: `class Solution:
    def minNumberOfFrogs(self, croakOfFrogs: str) -> int:
        c = r = o = a = k = 0
        result = 0
        for ch in croakOfFrogs:
            if ch == 'c':
                c += 1
            elif ch == 'r':
                r += 1
            elif ch == 'o':
                o += 1
            elif ch == 'a':
                a += 1
            elif ch == 'k':
                k += 1
            if not (c >= r >= o >= a >= k):
                return -1
            result = max(result, c - k)
        return result if c == r == o == a == k else -1`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Uber']
      },
      {
        id: 'mi-63',
        title: 'Minimum Cost to Hire K Workers',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-to-hire-k-workers/',
        description: 'Given quality and wage arrays and integer k, return the minimum cost to hire exactly k workers. Each worker must be paid at least their minimum wage and proportional to their quality ratio.',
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
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'mi-64',
        title: 'Largest Rectangle in Histogram',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
        description: 'Given an array of integers heights representing the histogram bar heights, return the area of the largest rectangle in the histogram.',
        language: 'python',
        solution: `class Solution:
    def largestRectangleArea(self, heights: List[int]) -> int:
        stack = []
        result = 0
        for i, h in enumerate(heights + [0]):
            start = i
            while stack and stack[-1][1] > h:
                idx, height = stack.pop()
                result = max(result, height * (i - idx))
                start = idx
            stack.append((start, h))
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'mi-65',
        title: 'Maximum Width Ramp',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-width-ramp/',
        description: 'Given an integer array nums, return the maximum width of a ramp. A ramp is a pair (i, j) where i < j and nums[i] <= nums[j]. The width is j - i.',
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
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'mi-66',
        title: 'Minimum Number of Removals to Make Mountain Array',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/',
        description: 'Given an integer array nums, return the minimum number of elements to remove to make nums a mountain array. A mountain array increases then decreases with at least one element on each side of the peak.',
        language: 'python',
        solution: `class Solution:
    def minimumMountainRemovals(self, nums: List[int]) -> int:
        from bisect import bisect_left
        n = len(nums)
        def lis(arr):
            tails = []
            dp = []
            for num in arr:
                idx = bisect_left(tails, num)
                if idx == len(tails):
                    tails.append(num)
                else:
                    tails[idx] = num
                dp.append(idx + 1)
            return dp
        left = lis(nums)
        right = lis(nums[::-1])[::-1]
        result = 0
        for i in range(1, n - 1):
            if left[i] > 1 and right[i] > 1:
                result = max(result, left[i] + right[i] - 1)
        return n - result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'mi-67',
        title: 'Count Ways to Group Overlapping Ranges',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/count-ways-to-group-overlapping-ranges/',
        description: 'Given a 2D array ranges where ranges[i] = [start, end], return the number of ways to split ranges into two groups such that no two overlapping ranges are in different groups. Return the answer modulo 10^9 + 7.',
        language: 'python',
        solution: `class Solution:
    def countWays(self, ranges: List[List[int]]) -> int:
        MOD = 10**9 + 7
        ranges.sort()
        groups = 0
        max_end = -1
        for start, end in ranges:
            if start > max_end:
                groups += 1
            max_end = max(max_end, end)
        return pow(2, groups, MOD)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'mi-68',
        title: 'Maximum Earnings From Taxi',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-earnings-from-taxi/',
        description: 'Given n points on a number line and a 2D array rides where rides[i] = [start, end, tip], return the maximum earnings you can make by picking up and dropping off riders optimally.',
        language: 'python',
        solution: `class Solution:
    def maxTaxiEarnings(self, n: int, rides: List[List[int]]) -> int:
        from bisect import bisect_right
        rides.sort(key=lambda x: x[1])
        dp = [[0, 0]]
        for start, end, tip in rides:
            earn = end - start + tip
            idx = bisect_right(dp, [start, float('inf')]) - 1
            if dp[idx][1] + earn > dp[-1][1]:
                dp.append([end, dp[idx][1] + earn])
        return dp[-1][1]`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'mi-69',
        title: 'Minimum Time to Complete All Tasks',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-time-to-complete-all-tasks/',
        description: 'Given a 2D array tasks where tasks[i] = [start, end, duration], return the minimum time the computer should be turned on to complete all tasks. Each task needs duration consecutive or non-consecutive seconds within [start, end].',
        language: 'python',
        solution: `class Solution:
    def findMinimumTime(self, tasks: List[List[int]]) -> int:
        tasks.sort(key=lambda x: x[1])
        run = [False] * (tasks[-1][1] + 1)
        for start, end, duration in tasks:
            duration -= sum(run[start:end + 1])
            i = end
            while duration > 0:
                if not run[i]:
                    run[i] = True
                    duration -= 1
                i -= 1
        return sum(run)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Goldman Sachs']
      },
      {
        id: 'mi-70',
        title: 'Minimum Moves to Pick K Ones',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-moves-to-pick-k-ones/',
        description: 'Given a binary array nums, an integer k, and an integer maxChanges, return the minimum number of moves to pick k ones. In one move you can pick an adjacent 1, or use a change to convert a 0 to 1 then pick it.',
        language: 'python',
        solution: `class Solution:
    def minimumMoves(self, nums: List[int], k: int, maxChanges: int) -> int:
        ones = [i for i, x in enumerate(nums) if x == 1]
        n = len(ones)
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + ones[i]

        result = float('inf')
        for i in range(n + 1):
            take = min(k, min(3, (ones[i] - ones[i-1] <= 2) if i > 0 else 0))
            use_changes = max(0, k - take)
            if use_changes > maxChanges:
                continue
            moves = use_changes * 2
            remain = k - use_changes
            if remain == 0:
                result = min(result, moves)
                continue
            lo, hi = i, i + remain - 1
            if hi >= n:
                continue
            mid = (lo + hi) // 2
            left_sum = ones[mid] * (mid - lo) - (prefix[mid] - prefix[lo])
            right_sum = (prefix[hi + 1] - prefix[mid + 1]) - ones[mid] * (hi - mid)
            result = min(result, moves + left_sum + right_sum)
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'mi-71',
        title: 'Minimum Swaps to Group All Ones Together',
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
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'mi-72',
        title: 'Find the Longest Equal Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-longest-equal-subarray/',
        description: 'Given an integer array nums and integer k, return the length of the longest equal subarray after deleting at most k elements. An equal subarray has all elements equal.',
        language: 'python',
        solution: `class Solution:
    def longestEqualSubarray(self, nums: List[int], k: int) -> int:
        from collections import defaultdict
        count = defaultdict(int)
        left = result = 0
        for right in range(len(nums)):
            count[nums[right]] += 1
            while (right - left + 1) - max(count.values()) > k:
                count[nums[left]] -= 1
                left += 1
            result = max(result, max(count.values()))
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'mi-73',
        title: 'Minimum Operations to Make a Subsequence',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-operations-to-make-a-subsequence/',
        description: 'Given an array target and an array arr, return the minimum number of operations to make target a subsequence of arr. In one operation you can insert any element at any position in arr.',
        language: 'python',
        solution: `class Solution:
    def minOperations(self, target: List[int], arr: List[int]) -> int:
        from bisect import bisect_left
        pos = {v: i for i, v in enumerate(target)}
        filtered = [pos[x] for x in arr if x in pos]
        tails = []
        for num in filtered:
            idx = bisect_left(tails, num)
            if idx == len(tails):
                tails.append(num)
            else:
                tails[idx] = num
        return len(target) - len(tails)`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'mi-74',
        title: 'Maximum Number of Non-Overlapping Palindrome Substrings',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-non-overlapping-palindrome-substrings/',
        description: 'Given a string s and integer k, return the maximum number of non-overlapping palindrome substrings of length at least k that you can select from s.',
        language: 'python',
        solution: `class Solution:
    def maxPalindromes(self, s: str, k: int) -> int:
        n = len(s)
        result = 0
        i = 0
        while i < n:
            found = False
            for length in [k, k + 1]:
                if i + length > n:
                    break
                sub = s[i:i + length]
                if sub == sub[::-1]:
                    result += 1
                    i += length
                    found = True
                    break
            if not found:
                i += 1
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'mi-75',
        title: 'Minimum Number of Arrows to Burst Balloons III',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/',
        description: 'Given balloon intervals on a 2D plane where balloons[i] = [x_start, x_end], find the minimum number of arrows to burst all balloons using a sweep line approach.',
        language: 'python',
        solution: `class Solution:
    def findMinArrowShots(self, points: List[List[int]]) -> int:
        if not points:
            return 0
        points.sort(key=lambda x: x[0])
        arrows = 1
        curr_end = points[0][1]
        for start, end in points[1:]:
            if start > curr_end:
                arrows += 1
                curr_end = end
            else:
                curr_end = min(curr_end, end)
        return arrows`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Palantir']
      },
      {
        id: 'mi-76',
        title: 'Minimum Deletions to Make Character Frequencies Unique',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/',
        description: 'Given a string s, return the minimum number of characters to delete to make the frequency of each character unique.',
        language: 'python',
        solution: `class Solution:
    def minDeletions(self, s: str) -> int:
        from collections import Counter
        freq = sorted(Counter(s).values(), reverse=True)
        result = 0
        used = set()
        for f in freq:
            while f > 0 and f in used:
                f -= 1
                result += 1
            used.add(f)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'mi-77',
        title: 'Minimum Interval to Include Each Query III',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-interval-to-include-each-query/',
        description: 'Given intervals and queries, for each query return the size of the smallest interval containing the query. Use event-based sweep line approach for optimal O(n log n) solution.',
        language: 'python',
        solution: `class Solution:
    def minInterval(self, intervals: List[List[int]], queries: List[int]) -> List[int]:
        import heapq
        events = []
        for l, r in intervals:
            events.append((l, 'start', r - l + 1, r))
            events.append((r, 'end', r - l + 1, r))
        sorted_q = sorted(enumerate(queries), key=lambda x: x[1])
        result = [-1] * len(queries)
        heap = []
        i = 0
        intervals.sort()
        j = 0
        for idx, q in sorted_q:
            while j < len(intervals) and intervals[j][0] <= q:
                l, r = intervals[j]
                heapq.heappush(heap, (r - l + 1, r))
                j += 1
            while heap and heap[0][1] < q:
                heapq.heappop(heap)
            if heap:
                result[idx] = heap[0][0]
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'mi-78',
        title: 'Longest Subarray of 1s After Deleting One Element',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/',
        description: 'Given a binary array nums, delete exactly one element and return the size of the longest non-empty subarray containing only 1s. Return 0 if no such subarray exists.',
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
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'mi-79',
        title: 'Maximum Sum of an Hourglass',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-sum-of-an-hourglass/',
        description: 'Given an m x n integer matrix grid, return the maximum sum of the elements of an hourglass. An hourglass consists of a top row of 3, a middle element, and a bottom row of 3.',
        language: 'python',
        solution: `class Solution:
    def maxSum(self, grid: List[List[int]]) -> int:
        rows, cols = len(grid), len(grid[0])
        result = 0
        for r in range(rows - 2):
            for c in range(cols - 2):
                total = (grid[r][c] + grid[r][c+1] + grid[r][c+2] +
                         grid[r+1][c+1] +
                         grid[r+2][c] + grid[r+2][c+1] + grid[r+2][c+2])
                result = max(result, total)
        return result`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
  id: 'mi-80',
  title: 'Car Pooling',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/car-pooling/',
  description: 'Determine if all passengers can be picked up and dropped off given the car capacity.',
  language: 'python',
  solution: `class Solution:
    def carPooling(self, trips: List[List[int]], capacity: int) -> bool:
        stops = [0] * 1001
        for num, start, end in trips:
            stops[start] += num
            stops[end] -= num
        curr = 0
        for passengers in stops:
            curr += passengers
            if curr > capacity:
                return False
        return True`,
  companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Airbnb']
},
{
  id: 'mi-81',
  title: 'Non-overlapping Intervals',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/non-overlapping-intervals/',
  description: 'Find the minimum number of intervals to remove to make the rest non-overlapping.',
  language: 'python',
  solution: `class Solution:
    def eraseOverlapIntervals(self, intervals: List[List[int]]) -> int:
        intervals.sort(key=lambda x: x[1])
        count = 0
        end = float('-inf')
        for start, finish in intervals:
            if start >= end:
                end = finish
            else:
                count += 1
        return count`,
  companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Uber']
},
{
  id: 'mi-82',
  title: 'Car Pooling',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/car-pooling/',
  description: 'Determine if all passengers can be picked up and dropped off given the car capacity.',
  language: 'python',
  solution: `class Solution:
    def carPooling(self, trips: List[List[int]], capacity: int) -> bool:
        stops = [0] * 1001
        for num, start, end in trips:
            stops[start] += num
            stops[end] -= num
        curr = 0
        for passengers in stops:
            curr += passengers
            if curr > capacity:
                return False
        return True`,
  companies: ['Google', 'Amazon', 'Facebook', 'Apple', 'Airbnb']
},
{
  id: 'mi-83',
  title: 'Meeting Rooms',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/meeting-rooms/',
  description: 'Determine if a person could attend all meetings given an array of meeting time intervals.',
  language: 'python',
  solution: `class Solution:
    def canAttendMeetings(self, intervals: List[List[int]]) -> bool:
        intervals.sort()
        for i in range(1, len(intervals)):
            if intervals[i][0] < intervals[i-1][1]:
                return False
        return True`,
  companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Bloomberg']
},
{
  id: 'mi-84',
  title: 'Meeting Rooms II',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/meeting-rooms-ii/',
  description: 'Find the minimum number of conference rooms required for all meetings.',
  language: 'python',
  solution: `class Solution:
    def minMeetingRooms(self, intervals: List[List[int]]) -> int:
        import heapq
        intervals.sort()
        heap = []
        for start, end in intervals:
            if heap and heap[0] <= start:
                heapq.heapreplace(heap, end)
            else:
                heapq.heappush(heap, end)
        return len(heap)`,
  companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Lyft']
},
{
  id: 'mi-85',
  title: 'Interval List Intersections',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/interval-list-intersections/',
  description: 'Find the intersection of two lists of closed intervals.',
  language: 'python',
  solution: `class Solution:
    def intervalIntersection(self, firstList: List[List[int]], secondList: List[List[int]]) -> List[List[int]]:
        res = []
        i = j = 0
        while i < len(firstList) and j < len(secondList):
            lo = max(firstList[i][0], secondList[j][0])
            hi = min(firstList[i][1], secondList[j][1])
            if lo <= hi:
                res.append([lo, hi])
            if firstList[i][1] < secondList[j][1]:
                i += 1
            else:
                j += 1
        return res`,
  companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Palantir']
},
{
  id: 'mi-86',
  title: 'Remove Covered Intervals',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/remove-covered-intervals/',
  description: 'Find the number of remaining intervals after removing all intervals covered by another.',
  language: 'python',
  solution: `class Solution:
    def removeCoveredIntervals(self, intervals: List[List[int]]) -> int:
        intervals.sort(key=lambda x: (x[0], -x[1]))
        count = 0
        max_end = 0
        for start, end in intervals:
            if end > max_end:
                count += 1
                max_end = end
        return count`,
  companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Twitter']
},
{
  id: 'mi-87',
  title: 'Count Days Without Meetings',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/count-days-without-meetings/',
  description: 'Count the number of days an employee is available for work without any meetings.',
  language: 'python',
  solution: `class Solution:
    def countDays(self, days: int, meetings: List[List[int]]) -> int:
        meetings.sort()
        merged = []
        for start, end in meetings:
            if merged and start <= merged[-1][1]:
                merged[-1][1] = max(merged[-1][1], end)
            else:
                merged.append([start, end])
        busy = sum(end - start + 1 for start, end in merged)
        return days - busy`,
  companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
},
{
  id: 'mi-88',
  title: 'Divide Intervals Into Minimum Number of Groups',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/',
  description: 'Find the minimum number of groups to divide intervals such that no two intervals in the same group intersect.',
  language: 'python',
  solution: `class Solution:
    def minGroups(self, intervals: List[List[int]]) -> int:
        import heapq
        intervals.sort()
        heap = []
        for start, end in intervals:
            if heap and heap[0] < start:
                heapq.heapreplace(heap, end)
            else:
                heapq.heappush(heap, end)
        return len(heap)`,
  companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
},
{
  id: 'mi-89',
  title: 'My Calendar I',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/my-calendar-i/',
  description: 'Implement a calendar that books events without causing double booking.',
  language: 'python',
  solution: `class MyCalendar:
    def __init__(self):
        self.calendar = []

    def book(self, start: int, end: int) -> bool:
        for s, e in self.calendar:
            if start < e and end > s:
                return False
        self.calendar.append((start, end))
        return True`,
  companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Airbnb']
},
{
  id: 'mi-90',
  title: 'My Calendar II',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/my-calendar-ii/',
  description: 'Implement a calendar that allows double booking but prevents triple booking.',
  language: 'python',
  solution: `class MyCalendarTwo:
    def __init__(self):
        self.calendar = []
        self.overlaps = []

    def book(self, start: int, end: int) -> bool:
        for s, e in self.overlaps:
            if start < e and end > s:
                return False
        for s, e in self.calendar:
            if start < e and end > s:
                self.overlaps.append((max(start, s), min(end, e)))
        self.calendar.append((start, end))
        return True`,
  companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Airbnb']
},
{
  id: 'mi-91',
  title: 'Summary Ranges',
  difficulty: 'Easy',
  leetcodeUrl: 'https://leetcode.com/problems/summary-ranges/',
  description: 'Given a sorted unique integer array, return the smallest sorted list of ranges that cover all the numbers.',
  language: 'python',
  solution: `class Solution:
    def summaryRanges(self, nums: List[int]) -> List[str]:
        res = []
        i = 0
        while i < len(nums):
            start = nums[i]
            while i + 1 < len(nums) and nums[i+1] == nums[i] + 1:
                i += 1
            if nums[i] == start:
                res.append(str(start))
            else:
                res.append(str(start) + '->' + str(nums[i]))
            i += 1
        return res`,
  companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Uber']
},
{
  id: 'mi-92',
  title: 'Count Integers in Intervals',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/count-integers-in-intervals/',
  description: 'Design a data structure to add intervals and count integers present in at least one interval.',
  language: 'python',
  solution: `class CountIntervals:
    def __init__(self):
        self.intervals = []
        self.count = 0

    def add(self, left: int, right: int) -> None:
        new_intervals = []
        for s, e in self.intervals:
            if e < left or s > right:
                new_intervals.append((s, e))
            else:
                self.count -= e - s + 1
                left = min(left, s)
                right = max(right, e)
        self.count += right - left + 1
        new_intervals.append((left, right))
        self.intervals = new_intervals

    def count(self) -> int:
        return self.count`,
  companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Palantir']
},
{
  id: 'mi-93',
  title: 'Minimum Interval to Include Each Query',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-interval-to-include-each-query/',
  description: 'For each query, find the size of the smallest interval that contains the query.',
  language: 'python',
  solution: `class Solution:
    def minInterval(self, intervals: List[List[int]], queries: List[int]) -> List[int]:
        import heapq
        intervals.sort()
        heap = []
        res = {}
        i = 0
        for q in sorted(queries):
            while i < len(intervals) and intervals[i][0] <= q:
                l, r = intervals[i]
                heapq.heappush(heap, (r - l + 1, r))
                i += 1
            while heap and heap[0][1] < q:
                heapq.heappop(heap)
            res[q] = heap[0][0] if heap else -1
        return [res[q] for q in queries]`,
  companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Adobe']
},
{
  id: 'mi-94',
  title: 'Amount of New Area Painted Each Day',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/amount-of-new-area-painted-each-day/',
  description: 'Find the amount of new area painted each day given painting intervals.',
  language: 'python',
  solution: `class Solution:
    def amountPainted(self, paint: List[List[int]]) -> List[int]:
        painted = {}
        res = []
        for start, end in paint:
            count = 0
            i = start
            while i < end:
                if i in painted:
                    i = painted[i]
                else:
                    painted[i] = end
                    count += 1
                    i += 1
            res.append(count)
        return res`,
  companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Twitter']
},
{
  id: 'mi-95',
  title: 'Describe the Painting',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/describe-the-painting/',
  description: 'Describe the painting by merging all segments with their combined color mixtures.',
  language: 'python',
  solution: `class Solution:
    def splitPainting(self, segments: List[List[int]]) -> List[List[int]]:
        from sortedcontainers import SortedDict
        events = SortedDict()
        for l, r, c in segments:
            events[l] = events.get(l, 0) + c
            events[r] = events.get(r, 0) - c
        res = []
        curr = 0
        prev = -1
        for pos, val in events.items():
            if curr > 0 and prev != -1:
                res.append([prev, pos, curr])
            curr += val
            prev = pos
        return res`,
  companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
},
{
  id: 'mi-96',
  title: 'Falling Squares',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/falling-squares/',
  description: 'Simulate falling squares and return the maximum height after each square falls.',
  language: 'python',
  solution: `class Solution:
    def fallingSquares(self, positions: List[List[int]]) -> List[int]:
        intervals = []
        res = []
        max_height = 0
        for left, size in positions:
            right = left + size
            height = size
            for l, r, h in intervals:
                if left < r and right > l:
                    height = max(height, h + size)
            intervals.append((left, right, height))
            max_height = max(max_height, height)
            res.append(max_height)
        return res`,
  companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
},
{
  id: 'mi-97',
  title: 'Maximum Sum of 3 Non-Overlapping Subarrays',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/maximum-sum-of-3-non-overlapping-subarrays/',
  description: 'Find three non-overlapping subarrays of length k with maximum sum.',
  language: 'python',
  solution: `class Solution:
    def maxSumOfThreeSubarrays(self, nums: List[int], k: int) -> List[int]:
        n = len(nums)
        sums = [sum(nums[:k])]
        for i in range(1, n - k + 1):
            sums.append(sums[-1] + nums[i+k-1] - nums[i-1])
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
        res = [-1, -1, -1]
        best_sum = 0
        for j in range(k, n - 2*k + 1):
            l, r = left[j-k], right[j+k]
            total = sums[l] + sums[j] + sums[r]
            if total > best_sum:
                best_sum = total
                res = [l, j, r]
        return res`,
  companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Palantir']
},
{
  id: 'mi-98',
  title: 'Employee Free Time',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/employee-free-time/',
  description: 'Find the list of finite intervals representing the free time for all employees.',
  language: 'python',
  solution: `class Solution:
    def employeeFreeTime(self, schedule: List[List[List[int]]]) -> List[List[int]]:
        intervals = sorted([i for s in schedule for i in s])
        res = []
        end = intervals[0][1]
        for start, finish in intervals[1:]:
            if start > end:
                res.append([end, start])
            end = max(end, finish)
        return res`,
  companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'LinkedIn']
},
{
  id: 'mi-99',
  title: 'Range Module',
  difficulty: 'Hard',
  leetcodeUrl: 'https://leetcode.com/problems/range-module/',
  description: 'Implement a Range Module that tracks ranges of numbers and supports add, remove, and query operations.',
  language: 'python',
  solution: `class RangeModule:
    def __init__(self):
        self.ranges = []

    def addRange(self, left: int, right: int) -> None:
        new_ranges = []
        inserted = False
        for l, r in self.ranges:
            if r < left:
                new_ranges.append((l, r))
            elif l > right:
                if not inserted:
                    new_ranges.append((left, right))
                    inserted = True
                new_ranges.append((l, r))
            else:
                left = min(left, l)
                right = max(right, r)
        if not inserted:
            new_ranges.append((left, right))
        self.ranges = new_ranges

    def queryRange(self, left: int, right: int) -> bool:
        for l, r in self.ranges:
            if l <= left and right <= r:
                return True
        return False

    def removeRange(self, left: int, right: int) -> None:
        new_ranges = []
        for l, r in self.ranges:
            if r <= left or l >= right:
                new_ranges.append((l, r))
            else:
                if l < left:
                    new_ranges.append((l, left))
                if r > right:
                    new_ranges.append((right, r))
        self.ranges = new_ranges`,
  companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Goldman Sachs']
},
{
  id: 'mi-100',
  title: 'Insert Interval',
  difficulty: 'Medium',
  leetcodeUrl: 'https://leetcode.com/problems/insert-interval/',
  description: 'Insert a new interval into a sorted list of non-overlapping intervals and merge if necessary.',
  language: 'python',
  solution: `class Solution:
    def insert(self, intervals: List[List[int]], newInterval: List[int]) -> List[List[int]]:
        res = []
        i = 0
        n = len(intervals)

        while i < n and intervals[i][1] < newInterval[0]:
            res.append(intervals[i])
            i += 1

        while i < n and intervals[i][0] <= newInterval[1]:
            newInterval[0] = min(newInterval[0], intervals[i][0])
            newInterval[1] = max(newInterval[1], intervals[i][1])
            i += 1

        res.append(newInterval)

        while i < n:
            res.append(intervals[i])
            i += 1

        return res`,
  companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
},

  ]
};
