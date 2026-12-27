# Trees, binary search trees, traversals

Phase 2 · Week 7: search and trees

## Concept

A binary search tree orders keys around each node. Inorder traversal visits left subtree, node and right subtree, yielding sorted keys under that invariant.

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

## Try it

Draw both shapes and list preorder, inorder and postorder outputs.

## Check your reasoning

For root 2 with children 1 and 3, preorder is 2,1,3 and postorder is 1,3,2. Both trees have inorder 1,2,3 despite different search costs.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Sorting: merge, quick, counting](../p2-6/README.md) · [Next — Heaps, priority queues, tries](../p2-8/README.md)
