import type { Pattern } from '../../types';

export const fastSlowPointerPattern: Pattern = {
    id: 'fast-slow-pointer',
    name: 'Fast & Slow Pointer',
    icon: '🐢🐇',
    description: 'Use two pointers moving at different speeds to detect cycles or find middle elements.',
    color: '#FFD93D',
    problems: [
      {
        id: 'fsp-1',
        title: 'Linked List Cycle',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle/',
        description: 'Given head, the head of a linked list, determine if the linked list has a cycle in it.',
        language: 'python',
        solution: `class Solution:
    def hasCycle(self, head: Optional[ListNode]) -> bool:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if slow == fast:
                return True
        return False`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'fsp-2',
        title: 'Middle of the Linked List',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/middle-of-the-linked-list/',
        description: 'Given the head of a singly linked list, return the middle node. If there are two middle nodes, return the second middle node.',
        language: 'python',
        solution: `class Solution:
    def middleNode(self, head: Optional[ListNode]) -> Optional[ListNode]:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        return slow`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'fsp-3',
        title: 'Linked List Cycle II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle-ii/',
        description: 'Given the head of a linked list, return the node where the cycle begins. If there is no cycle, return null.',
        language: 'python',
        solution: `class Solution:
    def detectCycle(self, head: Optional[ListNode]) -> Optional[ListNode]:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if slow == fast:
                slow = head
                while slow != fast:
                    slow = slow.next
                    fast = fast.next
                return slow
        return None`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'fsp-4',
        title: 'Happy Number',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/happy-number/',
        description: 'Write an algorithm to determine if a number n is happy. A happy number eventually reaches 1 when replaced by the sum of the square of each digit.',
        language: 'python',
        solution: `class Solution:
    def isHappy(self, n: int) -> bool:
        def get_next(num):
            total = 0
            while num > 0:
                num, digit = divmod(num, 10)
                total += digit ** 2
            return total
        
        slow, fast = n, get_next(n)
        while fast != 1 and slow != fast:
            slow = get_next(slow)
            fast = get_next(get_next(fast))
        return fast == 1`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Twitter']
      },
      {
        id: 'fsp-5',
        title: 'Find the Duplicate Number',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-duplicate-number/',
        description: 'Given an array of integers nums containing n + 1 integers where each integer is in the range [1, n], there is only one repeated number. Find that number without modifying the array.',
        language: 'python',
        solution: `class Solution:
    def findDuplicate(self, nums: List[int]) -> int:
        slow, fast = nums[0], nums[nums[0]]
        while slow != fast:
            slow = nums[slow]
            fast = nums[nums[fast]]
        slow = 0
        while slow != fast:
            slow = nums[slow]
            fast = nums[fast]
        return slow`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'fsp-6',
        title: 'Palindrome Linked List',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/palindrome-linked-list/',
        description: 'Given the head of a singly linked list, return true if it is a palindrome or false otherwise.',
        language: 'python',
        solution: `class Solution:
    def isPalindrome(self, head: Optional[ListNode]) -> bool:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next

        prev = None
        while slow:
            slow.next, prev, slow = prev, slow, slow.next

        left, right = head, prev
        while right:
            if left.val != right.val:
                return False
            left, right = left.next, right.next
        return True`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Bloomberg']
      },
      {
        id: 'fsp-7',
        title: 'Reorder List',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/reorder-list/',
        description: 'Given the head of a singly linked list L0 → L1 → … → Ln, reorder it to: L0 → Ln → L1 → Ln-1 → L2 → Ln-2 → …',
        language: 'python',
        solution: `class Solution:
    def reorderList(self, head: Optional[ListNode]) -> None:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next

        second = slow.next
        slow.next = None
        prev = None
        while second:
            second.next, prev, second = prev, second, second.next

        first = head
        while prev:
            first.next, prev.next, first, prev = prev, first.next, first.next, prev.next`,
            companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'fsp-8',
        title: 'Sort List',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/sort-list/',
        description: 'Given the head of a linked list, return the list after sorting it in ascending order in O(n log n) time and O(1) space.',
        language: 'python',
        solution: `class Solution:
    def sortList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        if not head or not head.next:
            return head

        slow, fast = head, head.next
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next

        mid = slow.next
        slow.next = None

        left = self.sortList(head)
        right = self.sortList(mid)

        dummy = ListNode(0)
        cur = dummy
        while left and right:
            if left.val <= right.val:
                cur.next, left = left, left.next
            else:
                cur.next, right = right, right.next
            cur = cur.next
        cur.next = left or right
        return dummy.next`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'fsp-9',
        title: 'Remove Nth Node From End of List',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/',
        description: 'Given the head of a linked list, remove the nth node from the end of the list and return its head.',
        language: 'python',
        solution: `class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        slow = fast = dummy

        for _ in range(n + 1):
            fast = fast.next

        while fast:
            slow = slow.next
            fast = fast.next

        slow.next = slow.next.next
        return dummy.next`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'fsp-10',
        title: 'Circular Array Loop',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/circular-array-loop/',
        description: 'You are given a circular array nums of positive and negative integers. Return true if there is a cycle with a length greater than 1 following the movement rules.',
        language: 'python',
        solution: `class Solution:
    def circularArrayLoop(self, nums: List[int]) -> bool:
        n = len(nums)

        def next_idx(i):
            return (i + nums[i]) % n

        for i in range(n):
            slow, fast = i, i
            while nums[slow] * nums[next_idx(fast)] > 0 and \
                  nums[slow] * nums[next_idx(next_idx(fast))] > 0:
                slow = next_idx(slow)
                fast = next_idx(next_idx(fast))
                if slow == fast:
                    if slow == next_idx(slow):
                        break
                    return True
        return False`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Palantir']
      },
      {
        id: 'fsp-11',
        title: 'Intersection of Two Linked Lists',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-linked-lists/',
        description: 'Given the heads of two singly linked lists headA and headB, return the node at which the two lists intersect. If the two linked lists have no intersection at all, return null.',
        language: 'python',
        solution: `class Solution:
    def getIntersectionNode(self, headA: ListNode, headB: ListNode) -> Optional[ListNode]:
        a, b = headA, headB
        while a != b:
            a = a.next if a else headB
            b = b.next if b else headA
        return a`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'fsp-12',
        title: 'Linked List Components',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/linked-list-components/',
        description: 'Given the head of a linked list and an array nums, return the number of connected components in the list where each component contains nodes whose values exist in nums.',
        language: 'python',
        solution: `class Solution:
    def numComponents(self, head: Optional[ListNode], nums: List[int]) -> int:
        num_set = set(nums)
        slow = fast = head
        count = 0

        while fast:
            while fast and fast.val in num_set:
                fast = fast.next
            if slow != fast:
                count += 1
            slow = fast
            while fast and fast.val not in num_set:
                fast = fast.next
            slow = fast
        return count`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'fsp-13',
        title: 'Delete the Middle Node of a Linked List',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/',
        description: 'Given the head of a linked list, delete the middle node and return the head. The middle node is the ⌊n / 2⌋th node (0-indexed).',
        language: 'python',
        solution: `class Solution:
    def deleteMiddle(self, head: Optional[ListNode]) -> Optional[ListNode]:
        if not head or not head.next:
            return None

        slow, fast = head, head.next.next
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next

        slow.next = slow.next.next
        return head`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'fsp-14',
        title: 'Maximum Twin Sum of a Linked List',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-twin-sum-of-a-linked-list/',
        description: 'In a linked list of even length, the twin of node i is node (n-1-i). Return the maximum twin sum of the linked list.',
        language: 'python',
        solution: `class Solution:
    def pairSum(self, head: Optional[ListNode]) -> int:
        slow, fast = head, head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next

        prev = None
        while slow:
            slow.next, prev, slow = prev, slow, slow.next

        max_sum = 0
        left, right = head, prev
        while right:
            max_sum = max(max_sum, left.val + right.val)
            left, right = left.next, right.next
        return max_sum`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'fsp-15',
        title: 'Rotate List',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/rotate-list/',
        description: 'Given the head of a linked list, rotate the list to the right by k places.',
        language: 'python',
        solution: `class Solution:
    def rotateRight(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:
        if not head or not head.next or k == 0:
            return head

        length, fast = 1, head
        while fast.next:
            fast = fast.next
            length += 1

        k = k % length
        if k == 0:
            return head

        slow = head
        for _ in range(length - k - 1):
            slow = slow.next

        fast.next = head
        head = slow.next
        slow.next = None
        return head`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'fsp-16',
        title: 'Length of Longest Cycle in a Graph',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/length-of-longest-cycle-in-a-graph/',
        description: 'You are given a directed graph with n nodes. Find the length of the longest cycle in the graph. If no cycle exists, return -1.',
        language: 'python',
        solution: `class Solution:
    def longestCycle(self, edges: List[int]) -> int:
        visited = [False] * len(edges)
        ans = -1

        for i in range(len(edges)):
            if visited[i]:
                continue
            slow, fast = i, i
            while fast != -1 and edges[fast] != -1:
                slow = edges[slow]
                fast = edges[edges[fast]] if edges[fast] != -1 else -1
                visited[slow] = True
                if fast != -1:
                    visited[fast] = True
                if slow == fast:
                    length, node = 1, edges[slow]
                    while node != slow:
                        length += 1
                        node = edges[node]
                    ans = max(ans, length)
                    break
        return ans`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'fsp-17',
        title: 'Linked List Random Node',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/linked-list-random-node/',
        description: 'Given a singly linked list, return a random node value. Each node must have equal probability of being chosen using reservoir sampling.',
        language: 'python',
        solution: `class Solution:
    def __init__(self, head: Optional[ListNode]):
        self.head = head

    def getRandom(self) -> int:
        slow, fast = self.head, self.head
        result, idx = slow.val, 1

        while fast.next:
            fast = fast.next
            idx += 1
            if random.randint(1, idx) == 1:
                slow = slow.next
                result = slow.val
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'fsp-18',
        title: 'Swap Nodes in Pairs',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/swap-nodes-in-pairs/',
        description: 'Given a linked list, swap every two adjacent nodes and return its head. You must solve the problem without modifying the values in the nodes.',
        language: 'python',
        solution: `class Solution:
    def swapPairs(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        slow, fast = dummy, head

        while fast and fast.next:
            next_pair = fast.next.next

            slow.next = fast.next
            fast.next.next = fast
            fast.next = next_pair

            slow = fast
            fast = next_pair
        return dummy.next`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'fsp-19',
        title: 'Reverse Nodes in k-Group',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-nodes-in-k-group/',
        description: 'Given the head of a linked list, reverse the nodes of the list k at a time and return the modified list. If nodes are not a multiple of k, leave the remaining nodes as is.',
        language: 'python',
        solution: `class Solution:
    def reverseKGroup(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        group_prev = dummy

        while True:
            fast = group_prev
            for _ in range(k):
                fast = fast.next
                if not fast:
                    return dummy.next

            slow = group_prev.next
            prev = group_prev
            for _ in range(k):
                slow.next, prev, slow = prev, slow, slow.next

            group_prev.next.next = slow
            group_prev.next, group_prev = prev, group_prev.next`,
            companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Uber']
      },
      {
        id: 'fsp-20',
        title: 'Split Linked List in Parts',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/split-linked-list-in-parts/',
        description: 'Given the head of a linked list and an integer k, split the list into k consecutive parts. Part lengths should differ by at most 1 and earlier parts should be longer.',
        language: 'python',
        solution: `class Solution:
    def splitListToParts(self, head: Optional[ListNode], k: int) -> List[Optional[ListNode]]:
        length, fast = 0, head
        while fast:
            length += 1
            fast = fast.next

        part_size, extra = divmod(length, k)
        result = []
        slow = head

        for i in range(k):
            result.append(slow)
            size = part_size + (1 if i < extra else 0)
            for _ in range(size - 1):
                if slow:
                    slow = slow.next
            if slow:
                slow.next, slow = None, slow.next
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'fsp-21',
        title: 'Odd Even Linked List',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/odd-even-linked-list/',
        description: 'Given the head of a singly linked list, group all odd-indexed nodes together followed by even-indexed nodes and return the reordered list.',
        language: 'python',
        solution: `class Solution:
    def oddEvenList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        if not head:
            return head

        slow, fast = head, head.next
        even_head = fast

        while fast and fast.next:
            slow.next = fast.next
            slow = slow.next
            fast.next = slow.next
            fast = fast.next

        slow.next = even_head
        return head`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'fsp-22',
        title: 'Find K-th Node From End',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/kth-node-from-end-of-list-lcci/',
        description: 'Implement an algorithm to find the kth to last element of a singly linked list. Return the value of that node.',
        language: 'python',
        solution: `class Solution:
    def kthToLast(self, head: ListNode, k: int) -> int:
        slow, fast = head, head

        for _ in range(k):
            fast = fast.next

        while fast:
            slow = slow.next
            fast = fast.next
        return slow.val`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Twitter']
      },
      {
        id: 'fsp-23',
        title: 'Flatten a Multilevel Doubly Linked List',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/',
        description: 'Given a doubly linked list where nodes may have a child pointer to another doubly linked list, flatten the list so all nodes appear in a single-level doubly linked list.',
        language: 'python',
        solution: `class Solution:
    def flatten(self, head: Optional[Node]) -> Optional[Node]:
        slow = head
        while slow:
            if slow.child:
                fast = slow.child

                while fast.next:
                    fast = fast.next

                fast.next = slow.next
                if slow.next:
                    slow.next.prev = fast

                slow.next = slow.child
                slow.child.prev = slow
                slow.child = None

            slow = slow.next
        return head`,
        companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'LinkedIn']
      },
      {
        id: 'fsp-24',
        title: 'Convert Binary Number in a Linked List to Integer',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/',
        description: 'Given head which is a reference node to a singly linked list representing a binary number, return the decimal value of the number in the linked list.',
        language: 'python',
        solution: `class Solution:
    def getDecimalValue(self, head: ListNode) -> int:
        slow, fast = head, head

        length = 0
        while fast:
            fast = fast.next
            length += 1

        result = 0
        for i in range(length - 1, -1, -1):
            result += slow.val * (2 ** i)
            slow = slow.next
        return result`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Samsung']
      },
      {
        id: 'fsp-25',
        title: 'Reverse Linked List II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list-ii/',
        description: 'Given the head of a singly linked list and two integers left and right, reverse the nodes of the list from position left to position right, and return the reversed list.',
        language: 'python',
        solution: `class Solution:
    def reverseBetween(self, head: Optional[ListNode], left: int, right: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        slow = dummy

        for _ in range(left - 1):
            slow = slow.next

        fast = slow.next
        for _ in range(right - left):
            fast.next, slow.next, fast = slow.next, fast.next, fast.next
            slow.next.next = fast

        return dummy.next`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Adobe']
      },
      {
        id: 'fsp-26',
        title: 'Reverse Linked List',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list/',
        description: 'Given the head of a singly linked list, reverse the list and return the reversed list.',
        language: 'python',
        solution: `class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        slow, prev = head, None
        while slow:
            slow.next, prev, slow = prev, slow, slow.next
        return prev`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg']
      },
      {
        id: 'fsp-27',
        title: 'Add Two Numbers',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/add-two-numbers/',
        description: 'Given two non-empty linked lists representing two non-negative integers stored in reverse order, add the two numbers and return the sum as a linked list.',
        language: 'python',
        solution: `class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        slow, carry = dummy, 0
        while l1 or l2 or carry:
            val = carry
            if l1:
                val += l1.val
                l1 = l1.next
            if l2:
                val += l2.val
                l2 = l2.next
            carry, val = divmod(val, 10)
            slow.next = ListNode(val)
            slow = slow.next
        return dummy.next`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'fsp-28',
        title: 'Add Two Numbers II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/add-two-numbers-ii/',
        description: 'Given two non-empty linked lists representing non-negative integers stored in forward order, add the two numbers and return the sum as a linked list.',
        language: 'python',
        solution: `class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        s1, s2 = [], []
        while l1:
            s1.append(l1.val)
            l1 = l1.next
        while l2:
            s2.append(l2.val)
            l2 = l2.next
        carry = 0
        head = None
        while s1 or s2 or carry:
            val = carry
            if s1: val += s1.pop()
            if s2: val += s2.pop()
            carry, val = divmod(val, 10)
            node = ListNode(val)
            node.next = head
            head = node
        return head`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Uber']
      },
      {
        id: 'fsp-29',
        title: 'Copy List with Random Pointer',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/copy-list-with-random-pointer/',
        description: 'Given a linked list where each node has a next and random pointer, construct a deep copy of the list.',
        language: 'python',
        solution: `class Solution:
    def copyRandomList(self, head: Optional[Node]) -> Optional[Node]:
        if not head:
            return None
        old_to_new = {}
        slow = head
        while slow:
            old_to_new[slow] = Node(slow.val)
            slow = slow.next
        slow = head
        while slow:
            if slow.next:
                old_to_new[slow].next = old_to_new[slow.next]
            if slow.random:
                old_to_new[slow].random = old_to_new[slow.random]
            slow = slow.next
        return old_to_new[head]`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Twitter']
      },
      {
        id: 'fsp-30',
        title: 'LRU Cache',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/lru-cache/',
        description: 'Design a data structure that follows the Least Recently Used cache constraint with O(1) get and put operations.',
        language: 'python',
        solution: `class LRUCache:
    def __init__(self, capacity: int):
        from collections import OrderedDict
        self.cache = OrderedDict()
        self.cap = capacity

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.cap:
            self.cache.popitem(last=False)`,
            companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Palantir']
      },
      {
        id: 'fsp-31',
        title: 'Merge Two Sorted Lists',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/merge-two-sorted-lists/',
        description: 'Given the heads of two sorted linked lists, merge them into one sorted linked list and return its head.',
        language: 'python',
        solution: `class Solution:
    def mergeTwoLists(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        slow = dummy
        while l1 and l2:
            if l1.val <= l2.val:
                slow.next, l1 = l1, l1.next
            else:
                slow.next, l2 = l2, l2.next
            slow = slow.next
        slow.next = l1 or l2
        return dummy.next`,
        companies: ['Amazon', 'Google', 'Facebook', 'Apple', 'Adobe']
      },
      {
        id: 'fsp-32',
        title: 'Merge K Sorted Lists',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/merge-k-sorted-lists/',
        description: 'Given an array of k linked lists, each sorted in ascending order, merge all the linked lists into one sorted linked list and return its head.',
        language: 'python',
        solution: `class Solution:
    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:
        import heapq
        dummy = ListNode(0)
        slow = dummy
        heap = []
        for i, node in enumerate(lists):
            if node:
                heapq.heappush(heap, (node.val, i, node))
        while heap:
            val, i, node = heapq.heappop(heap)
            slow.next = node
            slow = slow.next
            if node.next:
                heapq.heappush(heap, (node.next.val, i, node.next))
        return dummy.next`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'fsp-33',
        title: 'Reverse Nodes in Even Length Groups',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-nodes-in-even-length-groups/',
        description: 'Given the head of a linked list, reverse the nodes in each group of even length and return the modified list.',
        language: 'python',
        solution: `class Solution:
    def reverseEvenLengthGroups(self, head: Optional[ListNode]) -> Optional[ListNode]:
        slow = head
        group = 2
        while slow.next:
            fast = slow
            count = 0
            while fast.next and count < group:
                fast = fast.next
                count += 1
            if count % 2 == 0:
                cur = slow.next
                prev = None
                for _ in range(count):
                    cur.next, prev, cur = prev, cur, cur.next
                slow.next.next = cur
                slow.next = prev
            slow = fast
            group += 1
        return head`,
        companies: ['Google', 'Amazon', 'Facebook', 'Bloomberg', 'Airbnb']
      },
      {
        id: 'fsp-34',
        title: 'Design Linked List',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/design-linked-list/',
        description: 'Design your implementation of a linked list with get, addAtHead, addAtTail, addAtIndex, and deleteAtIndex operations.',
        language: 'python',
        solution: `class MyLinkedList:
    def __init__(self):
        self.dummy = ListNode(0)
        self.size = 0

    def get(self, index: int) -> int:
        if index >= self.size:
            return -1
        slow = self.dummy.next
        for _ in range(index):
            slow = slow.next
        return slow.val

    def addAtHead(self, val: int) -> None:
        node = ListNode(val, self.dummy.next)
        self.dummy.next = node
        self.size += 1

    def addAtTail(self, val: int) -> None:
        slow = self.dummy
        while slow.next:
            slow = slow.next
        slow.next = ListNode(val)
        self.size += 1

    def addAtIndex(self, index: int, val: int) -> None:
        if index > self.size:
            return
        slow = self.dummy
        for _ in range(index):
            slow = slow.next
        slow.next = ListNode(val, slow.next)
        self.size += 1

    def deleteAtIndex(self, index: int) -> None:
        if index >= self.size:
            return
        slow = self.dummy
        for _ in range(index):
            slow = slow.next
        slow.next = slow.next.next
        self.size -= 1`,
        companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Apple']
      },
      {
        id: 'fsp-35',
        title: 'Partition List',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/partition-list/',
        description: 'Given the head of a linked list and a value x, partition it such that all nodes less than x come before nodes greater than or equal to x while preserving the original relative order.',
        language: 'python',
        solution: `class Solution:
    def partition(self, head: Optional[ListNode], x: int) -> Optional[ListNode]:
        less_dummy = ListNode(0)
        greater_dummy = ListNode(0)
        slow, fast = less_dummy, greater_dummy
        curr = head
        while curr:
            if curr.val < x:
                slow.next = curr
                slow = slow.next
            else:
                fast.next = curr
                fast = fast.next
            curr = curr.next
        fast.next = None
        slow.next = greater_dummy.next
        return less_dummy.next`,
        companies: ['Amazon', 'Google', 'Facebook', 'Bloomberg', 'Adobe']
      },
    ]
};
