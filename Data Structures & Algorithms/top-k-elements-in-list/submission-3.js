class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map = new Map()
        for(const num of nums){
            map.set(num , (map.get(num) || 0) + 1)
        }
        let bucket = Array.from(
            {
            length : nums.length + 1    
        } , 
        ()=>[]
        );

        for(const [num , freq] of map.entries()){
            bucket[freq].push(num)
        }
        let result = [];
        for(let i=bucket.length -1 ; i>=1;i--){
            for(const num of bucket[i]){
                result.push(num)
                if(result.length === k){
                    return result
                }
            }
        }
        
    }
}
