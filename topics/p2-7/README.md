# Trees, binary search trees, traversals

Phase 2 · Week 7: search and trees

## Concept

A binary search tree orders keys around each node. Inorder traversal visits left subtree, node and right subtree, yielding sorted keys under that invariant.

### Traverse a search tree

The structure determines how many comparisons a lookup requires. The traversal determines when a node is processed relative to its children.

1. Build a root 4 with left child 2 and right child 6. Add 3 as the right child of 2.
2. Search for 3 by moving left at 4, right at 2 and stopping at 3.
3. Inorder traversal yields 2,3,4,6. Preorder begins with the root and is useful for describing a hierarchy.

> [!WARNING]
> A binary tree is not automatically a search tree. The ordering condition must hold for every descendant subtree.

## Worked example

Inserting 1,2,3 in order makes a chain with linear lookup. Starting with 2 gives two shallow children.

~~~python
def inorder(tree):
    if tree is not None:
        key, left, right = tree
        yield from inorder(left)
        yield key
        yield from inorder(right)

tree = (2, (1, None, None), (3, None, None))
assert list(inorder(tree)) == [1, 2, 3]
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Draw both shapes and list preorder, inorder and postorder outputs.

## Check your reasoning

For root 2 with children 1 and 3, preorder is 2,1,3 and postorder is 1,3,2. Both trees have inorder 1,2,3 despite different search costs.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Sorting: merge, quick, counting](../p2-6/README.md) · [Next — Heaps, priority queues, tries](../p2-8/README.md)
