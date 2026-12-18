/**
 * LeetCode 21 - Merge Two Sorted Lists (Easy)
 *
 * Problem:
 * Merge two sorted linked lists into one sorted list and return its head.
 *
 * Example: 1->2->4 and 1->3->4  ->  1->1->2->3->4->4
 *
 * Approach: Use a dummy head node and always attach the smaller front node.
 *
 * Time Complexity:  O(n + m)
 * Space Complexity: O(1)
 */
class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

/**
 * @param {ListNode | null} a
 * @param {ListNode | null} b
 * @returns {ListNode | null}
 */
function mergeTwoLists(a, b) {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (a && b) {
    if (a.val <= b.val) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }
    tail = tail.next;
  }
  tail.next = a || b;
  return dummy.next;
}

if (require.main === module) {
  const build = (arr) => arr.reduceRight((next, v) => new ListNode(v, next), null);
  const toArray = (node) => {
    const out = [];
    for (; node; node = node.next) out.push(node.val);
    return out;
  };

  console.log(toArray(mergeTwoLists(build([1, 2, 4]), build([1, 3, 4])))); // [1,1,2,3,4,4]
}

module.exports = { ListNode, mergeTwoLists };
