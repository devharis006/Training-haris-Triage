// class Node{
//     constructor(val){
//         this.val = val
//         this.next = null
//     }
// }

// class LinkedList{
//     constructor(){
//         this.head = null
//         this.size = 0
//     }

//     isEmpty(){
//         return this.size === 0
//     }

//     getSize(){
//         return this.size
//     }
//     prepend(val){
//         const newNode = new Node(val)
//         if(this.isEmpty()){
//             this.head = newNode
//         } else{
//             newNode.next = this.head
//             this.head = newNode
//         }
//         this.size++
//     }
//     print(){
//         if(this.isEmpty()){
//             console.log("list is empty ")
//         }
//         else{
//             let curr = this.head
//             let listval = " "
//             while(curr){
//                 listval += `${curr.val}`
//                 curr = curr.next
//             }
//             console.log(listval)
//         }
//     }
// }

// const list = new LinkedList()
// console.log("List is Empty.", list.isEmpty())
// console.log("List Size ", list.getSize())
// list.print()

// list.prepend(10)
// list.print()
// list.prepend(20)

// list.prepend(30)
// list.prepend(40)
// list.prepend(50)
// list.print()




//  BST



class Node{
    constructor(val){
        this.val = val
        this.left = null
        this.right = null
        
    }
}

class BST{
    constructor(){
        this.root = null
    }
    isEmpty(){
        return this.root === null
    }
    insert(val){
        const newNode = new Node(val)
        if(this.isEmpty()){
            this.root  = newNode
        }
        else{
            this.insertNode(this.root, newNode)
        }
    }
    insertNode(root, newNode){
        if(newNode.val < root.val){
            if(root.left === null){
                root.left = newNode
            } else{
                this.insertNode(root.left, newNode)
            }
        } else{
            if(root.right === null){
                root.right = newNode
            } else{
                this.insertNode(root.right, newNode)
            }
        }

    }

    srch(root, val){
        if(!root){
            return false
        }else{
            if(root.val === val){
                return true
            } else if(val < root.val){
                return this.srch(root.left, val)
            }else{
                return this.srch(root.right, val)
            }
        }
    }
}

const bst = new BST()
console.log("BST is Empty ",bst.isEmpty())

bst.insert(10)
bst.insert(7)
bst.insert(13)

console.log(bst.srch(bst.root,10))
console.log(bst.srch(bst.root,7))
console.log(bst.srch(bst.root,13))
console.log(bst.srch(bst.root,20))