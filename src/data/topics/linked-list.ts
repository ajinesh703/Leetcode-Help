import type { Topic } from '../../types';

export const linkedListTopic: Topic = {
    id: 'linked-list',
    name: 'Linked List',
    icon: '🔗',
    description: 'Problems involving singly/doubly linked list operations, pointer manipulation.',
    color: '#6C63FF',
    problems: [
      {
        id: 'll-1',
        title: 'Reverse Linked List',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list/',
        description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
        language: 'python',
        solution: `class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        prev = None
        current = head
        while current:
            next_node = current.next
            current.next = prev
            prev = current
            current = next_node
        return prev`
      },
      {
        id: 'll-2',
        title: 'Merge Two Sorted Lists',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/merge-two-sorted-lists/',
        description: 'Merge two sorted linked lists and return it as a sorted list.',
        language: 'python',
        solution: `class Solution:
    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        current = dummy
        while list1 and list2:
            if list1.val <= list2.val:
                current.next = list1
                list1 = list1.next
            else:
                current.next = list2
                list2 = list2.next
            current = current.next
        current.next = list1 or list2
        return dummy.next`
      },
      {
        id: 'll-3',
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
        return dummy.next`
      },
      {
        id: 'll-4',
        title: 'Reorder List',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/reorder-list/',
        description: 'Reorder the list to be: L0 → Ln → L1 → Ln-1 → L2 → Ln-2 → ...',
        language: 'python',
        solution: `class Solution:
    def reorderList(self, head: Optional[ListNode]) -> None:
        # Find middle
        slow, fast = head, head
        while fast.next and fast.next.next:
            slow = slow.next
            fast = fast.next.next
        
        # Reverse second half
        prev, curr = None, slow.next
        slow.next = None
        while curr:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        
        # Merge two halves
        first, second = head, prev
        while second:
            tmp1, tmp2 = first.next, second.next
            first.next = second
            second.next = tmp1
            first, second = tmp1, tmp2`
      },
        
            {
    id: 'll-6',
    title: 'Linked List Cycle',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle/',
    description: 'Given head, determine if the linked list has a cycle in it.',
    language: 'python',
    solution: `class Solution:
    def hasCycle(self, head: Optional[ListNode]) -> bool:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if slow == fast:
                return True
        return False`
},
{
    id: 'll-7',
    title: 'Intersection of Two Linked Lists',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-linked-lists/',
    description: 'Find the node at which the two lists intersect.',
    language: 'python',
    solution: `class Solution:
    def getIntersectionNode(self, headA: ListNode, headB: ListNode) -> Optional[ListNode]:
        a, b = headA, headB
        while a != b:
            a = a.next if a else headB
            b = b.next if b else headA
        return a`
},
{
    id: 'll-8',
    title: 'Palindrome Linked List',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/palindrome-linked-list/',
    description: 'Given the head of a singly linked list, return true if it is a palindrome.',
    language: 'python',
    solution: `class Solution:
    def isPalindrome(self, head: Optional[ListNode]) -> bool:
        slow = fast = head
        
        # Find middle
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        
        # Reverse second half
        prev = None
        while slow:
            nxt = slow.next
            slow.next = prev
            prev = slow
            slow = nxt
        
        # Compare both halves
        left, right = head, prev
        while right:
            if left.val != right.val:
                return False
            left = left.next
            right = right.next
        
        return True`
},
{
    id: 'll-9',
    title: 'Add Two Numbers',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/add-two-numbers/',
    description: 'Add two numbers represented by linked lists and return the sum as a linked list.',
    language: 'python',
    solution: `class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        curr = dummy
        carry = 0
        
        while l1 or l2 or carry:
            val = carry
            if l1:
                val += l1.val
                l1 = l1.next
            if l2:
                val += l2.val
                l2 = l2.next
            
            carry = val // 10
            curr.next = ListNode(val % 10)
            curr = curr.next
        
        return dummy.next`
},
{
    id: 'll-10',
    title: 'Odd Even Linked List',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/odd-even-linked-list/',
    description: 'Group all odd-indexed nodes together followed by the even-indexed nodes.',
    language: 'python',
    solution: `class Solution:
    def oddEvenList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        if not head:
            return head
        
        odd = head
        even = head.next
        even_head = even
        
        while even and even.next:
            odd.next = even.next
            odd = odd.next
            even.next = odd.next
            even = even.next
        
        odd.next = even_head
        return head`
},
{
    id: 'll-11',
    title: 'Sort List',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/sort-list/',
    description: 'Sort a linked list in O(n log n) time using constant space complexity.',
    language: 'python',
    solution: `class Solution:
    def sortList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        if not head or not head.next:
            return head
        
        # Split list
        slow, fast = head, head.next
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        
        mid = slow.next
        slow.next = None
        
        left = self.sortList(head)
        right = self.sortList(mid)
        
        return self.merge(left, right)
    
    def merge(self, l1, l2):
        dummy = ListNode(0)
        tail = dummy
        
        while l1 and l2:
            if l1.val < l2.val:
                tail.next = l1
                l1 = l1.next
            else:
                tail.next = l2
                l2 = l2.next
            tail = tail.next
        
        tail.next = l1 if l1 else l2
        return dummy.next`
},
{
    id: 'll-12',
    title: 'Add Two Numbers',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/add-two-numbers/',
    description: 'Add two numbers represented by linked lists and return the sum as a linked list.',
    language: 'python',
    solution: `class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        curr = dummy
        carry = 0
        
        while l1 or l2 or carry:
            val = carry
            if l1:
                val += l1.val
                l1 = l1.next
            if l2:
                val += l2.val
                l2 = l2.next
            
            carry = val // 10
            curr.next = ListNode(val % 10)
            curr = curr.next
        
        return dummy.next`
},
{
    id: 'll-13',
    title: 'Odd Even Linked List',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/odd-even-linked-list/',
    description: 'Group all odd-indexed nodes together followed by the even-indexed nodes.',
    language: 'python',
    solution: `class Solution:
    def oddEvenList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        if not head:
            return head
        
        odd = head
        even = head.next
        even_head = even
        
        while even and even.next:
            odd.next = even.next
            odd = odd.next
            even.next = odd.next
            even = even.next
        
        odd.next = even_head
        return head`
},
{
    id: 'll-12',
    title: 'Rotate List',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/rotate-list/',
    description: 'Rotate the list to the right by k places.',
    language: 'python',
    solution: `class Solution:
    def rotateRight(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:
        if not head or not head.next or k == 0:
            return head
        
        # Find length and tail
        length = 1
        tail = head
        while tail.next:
            tail = tail.next
            length += 1
        
        k = k % length
        if k == 0:
            return head
        
        # Make it circular
        tail.next = head
        
        # Find new tail
        steps = length - k
        new_tail = head
        for _ in range(steps - 1):
            new_tail = new_tail.next
        
        new_head = new_tail.next
        new_tail.next = None
        
        return new_head`
},
{
    id: 'll-12',
    title: 'Rotate List',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/rotate-list/',
    description: 'Rotate the list to the right by k places.',
    language: 'python',
    solution: `class Solution:
    def rotateRight(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:
        if not head or not head.next or k == 0:
            return head
        
        # Find length and tail
        length = 1
        tail = head
        while tail.next:
            tail = tail.next
            length += 1
        
        k = k % length
        if k == 0:
            return head
        
        # Make it circular
        tail.next = head
        
        # Find new tail
        steps = length - k
        new_tail = head
        for _ in range(steps - 1):
            new_tail = new_tail.next
        
        new_head = new_tail.next
        new_tail.next = None
        
        return new_head`
},
{
    id: 'll-13',
    title: 'Flatten a Multilevel Doubly Linked List',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/',
    description: 'Flatten a multilevel doubly linked list into a single-level linked list.',
    language: 'python',
    solution: `class Solution:
    def flatten(self, head: 'Optional[Node]') -> 'Optional[Node]':
        if not head:
            return head
        
        def dfs(node):
            curr = node
            last = node
            
            while curr:
                nxt = curr.next
                if curr.child:
                    child_last = dfs(curr.child)
                    
                    curr.next = curr.child
                    curr.child.prev = curr
                    curr.child = None
                    
                    if nxt:
                        child_last.next = nxt
                        nxt.prev = child_last
                    
                    last = child_last
                else:
                    last = curr
                
                curr = nxt
            
            return last
        
        dfs(head)
        return head`
},
{
    id: 'll-14',
    title: 'LRU Cache',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/lru-cache/',
    description: 'Design a data structure that follows the Least Recently Used (LRU) cache constraint.',
    language: 'python',
    solution: `class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = {}
        self.head = ListNode(0)
        self.tail = ListNode(0)
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def _insert(self, node):
        node.prev = self.tail.prev
        node.next = self.tail
        self.tail.prev.next = node
        self.tail.prev = node

    def get(self, key: int) -> int:
        if key in self.cache:
            self._remove(self.cache[key])
            self._insert(self.cache[key])
            return self.cache[key].val
        return -1

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self._remove(self.cache[key])
        self.cache[key] = ListNode(value)
        self.cache[key].key = key
        self._insert(self.cache[key])
        if len(self.cache) > self.capacity:
            lru = self.head.next
            self._remove(lru)
            del self.cache[lru.key]`
},
{
    id: 'll-15',
    title: 'Copy List with Random Pointer',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/copy-list-with-random-pointer/',
    description: 'A linked list where each node has a random pointer. Return a deep copy of the list.',
    language: 'python',
    solution: `class Solution:
    def copyRandomList(self, head: 'Optional[Node]') -> 'Optional[Node]':
        if not head:
            return None
        
        old_to_new = {}
        
        curr = head
        while curr:
            old_to_new[curr] = Node(curr.val)
            curr = curr.next
        
        curr = head
        while curr:
            if curr.next:
                old_to_new[curr].next = old_to_new[curr.next]
            if curr.random:
                old_to_new[curr].random = old_to_new[curr.random]
            curr = curr.next
        
        return old_to_new[head]`
},
{
    id: 'll-16',
    title: 'Find the Duplicate Number',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/find-the-duplicate-number/',
    description: 'Given an array of n+1 integers where each integer is between 1 and n, find the duplicate number using linked list cycle detection.',
    language: 'python',
    solution: `class Solution:
    def findDuplicate(self, nums: List[int]) -> int:
        slow = fast = nums[0]
        
        # Phase 1: detect cycle
        while True:
            slow = nums[slow]
            fast = nums[nums[fast]]
            if slow == fast:
                break
        
        # Phase 2: find entry point
        slow = nums[0]
        while slow != fast:
            slow = nums[slow]
            fast = nums[fast]
        
        return slow`
},
{
    id: 'll-17',
    title: 'Swap Nodes in Pairs',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/swap-nodes-in-pairs/',
    description: 'Given a linked list, swap every two adjacent nodes and return its head.',
    language: 'python',
    solution: `class Solution:
    def swapPairs(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        prev = dummy
        
        while prev.next and prev.next.next:
            first = prev.next
            second = prev.next.next
            
            prev.next = second
            first.next = second.next
            second.next = first
            
            prev = first
        
        return dummy.next`
},
{
    id: 'll-18',
    title: 'Middle of the Linked List',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/middle-of-the-linked-list/',
    description: 'Given the head of a singly linked list, return the middle node. If two middle nodes exist, return the second one.',
    language: 'python',
    solution: `class Solution:
    def middleNode(self, head: Optional[ListNode]) -> Optional[ListNode]:
        slow = fast = head
        
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        
        return slow`
},
{
    id: 'll-19',
    title: 'Remove Duplicates from Sorted List',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/remove-duplicates-from-sorted-list/',
    description: 'Given the head of a sorted linked list, delete all duplicates such that each element appears only once.',
    language: 'python',
    solution: `class Solution:
    def deleteDuplicates(self, head: Optional[ListNode]) -> Optional[ListNode]:
        curr = head
        
        while curr and curr.next:
            if curr.val == curr.next.val:
                curr.next = curr.next.next
            else:
                curr = curr.next
        
        return head`
},
{
    id: 'll-20',
    title: 'Delete Node in a Linked List',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/delete-node-in-a-linked-list/',
    description: 'Delete a node in a linked list given only access to that node (not the head).',
    language: 'python',
    solution: `class Solution:
    def deleteNode(self, node):
        node.val = node.next.val
        node.next = node.next.next`
},
{
    id: 'll-21',
    title: 'Reverse Nodes in k-Group',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/reverse-nodes-in-k-group/',
    description: 'Given the head of a linked list, reverse the nodes of the list k at a time and return the modified list.',
    language: 'python',
    solution: `class Solution:
    def reverseKGroup(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        group_prev = dummy

        while True:
            kth = self.getKth(group_prev, k)
            if not kth:
                break

            group_next = kth.next
            prev, curr = kth.next, group_prev.next

            while curr != group_next:
                nxt = curr.next
                curr.next = prev
                prev = curr
                curr = nxt

            tmp = group_prev.next
            group_prev.next = kth
            group_prev = tmp

        return dummy.next

    def getKth(self, curr, k):
        while curr and k > 0:
            curr = curr.next
            k -= 1
        return curr`
},
{
    id: 'll-21',
    title: 'Reverse Nodes in k-Group',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/reverse-nodes-in-k-group/',
    description: 'Given the head of a linked list, reverse the nodes of the list k at a time and return the modified list.',
    language: 'python',
    solution: `class Solution:
    def reverseKGroup(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        group_prev = dummy
        
        while True:
            kth = self.getKth(group_prev, k)
            if not kth:
                break
            
            group_next = kth.next
            prev, curr = kth.next, group_prev.next
            
            while curr != group_next:
                tmp = curr.next
                curr.next = prev
                prev = curr
                curr = tmp
            
            tmp = group_prev.next
            group_prev.next = kth
            group_prev = tmp
        
        return dummy.next
    
    def getKth(self, curr, k):
        while curr and k > 0:
            curr = curr.next
            k -= 1
        return curr`
},
{
    id: 'll-22',
    title: 'Merge K Sorted Lists',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/merge-k-sorted-lists/',
    description: 'Merge k sorted linked lists and return it as one sorted list.',
    language: 'python',
    solution: `class Solution:
    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:
        if not lists or len(lists) == 0:
            return None
        
        while len(lists) > 1:
            merged = []
            for i in range(0, len(lists), 2):
                l1 = lists[i]
                l2 = lists[i + 1] if i + 1 < len(lists) else None
                merged.append(self.mergeTwoLists(l1, l2))
            lists = merged
        
        return lists[0]
    
    def mergeTwoLists(self, l1, l2):
        dummy = ListNode(0)
        curr = dummy
        
        while l1 and l2:
            if l1.val <= l2.val:
                curr.next = l1
                l1 = l1.next
            else:
                curr.next = l2
                l2 = l2.next
            curr = curr.next
        
        curr.next = l1 if l1 else l2
        return dummy.next`
},
    ]
};
