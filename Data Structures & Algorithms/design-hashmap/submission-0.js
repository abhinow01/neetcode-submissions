class MyHashMap {
    constructor() {
        this.data =[]
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        const pair = this.data.find((pair)=> pair[0]=== key)
        if(pair){
           pair[1] = value;
        }else{
            this.data.push([key,value])
        }
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        const pair = this.data.find((pair)=> pair[0]=== key) 
        return pair ? pair[1] : -1 ;
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key) {
        this.data = this.data.filter(k=> k[0]!==key)
    }
}

/**
 * Your MyHashMap object will be instantiated and called as such:
 * var obj = new MyHashMap()
 * obj.put(key,value)
 * var param_2 = obj.get(key)
 * obj.remove(key)
 */
