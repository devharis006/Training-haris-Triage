//   Implementation of Queue

// let Queue = []
// function eq(item){
//     Queue.push(item)
// }

// function dq(){
//     return Queue.shift()
// }

// eq("Mango")
// eq("Banana")
// eq("Apple")
// console.log(Queue)
// dq()
// console.log(Queue)


// Implementation Circular Queue

class Cqueue{
    constructor(capacity){
        this.item = new Array(capacity)
        this.capacity = capacity
        this.currentlen = 0
        this.rear = -1
        this.front = -1
    }

    isfull(){
        return this.currentlen === this.capacity
    }

    isempty(){
        return this.currentlen === 0
    }

    eq(elmnt){
        if(!this.isfull()){
            this.rear = (this.rear+1) % this.capacity
            this.item[this.rear] = elmnt
            this.currentlen +=1
            if(this.front === -1){
                this.front = this.rear
            }
        }
    }
    dq(){
        if(this.isempty()){
            return null
        }
        const item = this.item[this.front]
        this.item[this.front] = null
        this.front = (this.front +1) % this.capacity 
        this.currentlen -=1
        if (this.isempty()){
            this.front = -1
            this.rear = -1
        }
        return item
    }
    peek(){
        if(this.isempty){
            return this.item[this.front]
        }
        return null
    }
    print(){
        if (this.isempty()){
            console.log("Queue is empty")
        } else{
            let i
            let str = " "
            for (i = this.front; i!== this.rear; i=(i+1) % this.capacity){
                str += this.item[i] + " "
            }
            str += this.item[i]
            console.log(str)
        }
    }

}

const Queue = new Cqueue(5)
console.log(Queue.isempty())

Queue.eq(10)
Queue.eq(20)
Queue.eq(30)
Queue.eq(40)
Queue.eq(50)

console.log(Queue.isfull())
Queue.print()
console.log(Queue.dq())
console.log(Queue.dq())
Queue.eq(60)
console.log()
Queue.print()